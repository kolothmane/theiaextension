# Plugin THEIA — Extension Chrome (v1.6.6)

## Description

Le **Plugin THEIA** est une extension Chrome (Manifest V3) utilisée dans le cadre d'épreuves numériques organisées par des établissements d'enseignement sur la plateforme **THEIA** (`*.theia.fr`). Son rôle est de surveiller l'environnement de l'examiné pendant un examen en ligne afin de détecter et signaler tout comportement susceptible de constituer une tentative de triche.

---

## Structure du projet

```
1.6.6_0/
├── manifest.json              # Déclaration de l'extension (permissions, scripts, icônes)
├── assets/
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── background/
│   └── background.js          # Service worker (arrière-plan) — logique principale de surveillance
├── content/
│   └── content.js             # Script de contenu injecté dans les pages d'examen
└── popup/
    ├── popup.html             # Interface popup de l'extension
    └── popup.css              # Style du popup
```

---

## Manifest (manifest.json)

| Clé | Valeur |
|-----|--------|
| Manifest version | 3 (MV3) |
| Version extension | 1.6.6 |
| Popup par défaut | `popup/popup.html` |
| Service worker | `background/background.js` (module) |
| Pages ciblées | `https://*.theia.fr/playtest/*` (sauf `/godlike/*`) |
| Déclenchement du script de contenu | `document_start` |

### Permissions demandées

| Permission | Usage |
|-----------|-------|
| `activeTab` | Accès à l'onglet actif |
| `scripting` | Injection de scripts |
| `tabs` | Gestion des onglets (détection de changement d'onglet) |
| `windows` | Gestion des fenêtres (plein écran) |
| `management` | Listage des extensions installées |
| `system.display` | Détection du nombre d'écrans connectés |
| `idle` | Détection du verrouillage/réveil de la machine |
| `storage` | Stockage local (heartbeat, état de session) |
| `host_permissions` | `https://*.theia.fr/*` |

---

## Popup (popup.html / popup.css)

La popup est une interface **informative uniquement** : elle affiche le logo THEIA, le nom « Plugin THEIA » et un court texte expliquant que l'extension peut être nécessaire pour réaliser des épreuves numériques sur la plateforme THEIA. Elle ne propose aucune interaction supplémentaire à l'utilisateur.

---

## Architecture générale

L'extension repose sur un système de **fonctionnalités modulaires** (features) qui peuvent être démarrées, arrêtées et vérifiées indépendamment. Chaque fonctionnalité possède deux variantes :

- **`background`** : exécutée dans le service worker, accès aux API Chrome privilegiées.
- **`content`** : exécutée dans le contexte de la page web d'examen.

La communication entre les deux variantes se fait via `chrome.runtime.sendMessage` / `chrome.tabs.sendMessage`.

### Cycle de vie d'une fonctionnalité

```
THEIA page  →  content.js  →  chrome.runtime.sendMessage({ greeting: "start", feature: "..." })
                                          ↓
                                  background.js (service worker)
                                  - enregistre la feature dans une Map
                                  - appelle feature.start(tab)
                                  - démarre le heartbeat si première feature
```

Les messages acceptés par le background sont :

| `greeting` | Action |
|-----------|--------|
| `start` | Démarre une fonctionnalité |
| `stop` | Arrête une fonctionnalité |
| `init` | Initialise une fonctionnalité (média uniquement) |

---

## Fonctionnalités de surveillance

### 1. `fullscreen` — Maintien du plein écran

**Background :**
- Force la fenêtre d'examen en mode plein écran via `chrome.windows.update({ state: "fullscreen" })`.
- Surveille les sorties de plein écran via `chrome.windows.onBoundsChanged` et un intervalle de 1,5 s.
- Utilise `chrome.idle` pour détecter le réveil après verrouillage d'écran et réappliquer le plein écran.

**Content :**
- Compare les dimensions du viewport aux dimensions de l'écran toutes les 1,5 s pour détecter un « faux plein écran ».
- Détecte et quitte automatiquement le plein écran natif du navigateur si activé.
- Envoie `fullscreen-out` / `fullscreen-in` au background en cas de changement.

---

### 2. `focus` — Surveillance du focus de la fenêtre

**Background :**
- Vérifie toutes les 500 ms que la fenêtre d'examen est bien la fenêtre active.
- Si la fenêtre perd le focus, tente de la refocaliser via `chrome.windows.update({ focused: true })`.
- Notifie la page du changement de focus après un délai de grâce d'1 s.

**Content :**
- Écoute les événements `mouseenter`, `mouseleave` et `visibilitychange` du `document.body`.
- Envoie `focus-in` / `focus-out` au background après un délai anti-rebond de 300 ms.

---

### 3. `tabs` — Blocage du changement d'onglet

**Background :**
- Écoute `chrome.tabs.onActivated`.
- Si un autre onglet est activé pendant l'examen, force la réactivation de l'onglet d'examen via `chrome.tabs.update({ active: true })`.
- Signale l'événement à la page.

---

### 4. `screencapture` — Capture d'écran périodique

**Content :**
- Demande l'accès au partage d'écran via `navigator.mediaDevices.getDisplayMedia`.
- S'assure que la surface partagée est bien le moniteur complet (`displaySurface: "monitor"`) et non un onglet.
- Effectue une capture d'écran initiale puis toutes les **5 minutes** (300 000 ms).
- Sur événement déclencheur : effectue **8 captures** espacées de 2 s chacune.
- Sur événement de fin : effectue **2 captures** supplémentaires.
- Envoie les captures au background via `chrome.runtime.sendMessage({ greeting: "media-save", feature: "screenshot", data: { ... } })`.

**Background :**
- Reçoit les captures et les enregistre dans IndexedDB (Dexie) pour upload ultérieur vers S3.

---

### 5. `webcam` — Capture via webcam

**Content :**
- Accède à la caméra via `navigator.mediaDevices.getUserMedia`.
- Effectue des captures périodiques de l'image webcam.
- Envoie les captures au background de la même manière que `screencapture`.

---

### 6. `audio` — Enregistrement audio ambiant

**Content :**
- Accède au microphone via `navigator.mediaDevices.getUserMedia`.
- Utilise `MediaRecorder` pour enregistrer l'audio ambiant.
- Surveille le niveau sonore via `AnalyserNode` (Web Audio API).
- Envoie les segments audio encodés en base64 au background via `chrome.runtime.sendMessage({ greeting: "media-save", feature: "audio", ... })`.

---

### 7. `extensions` — Détection d'extensions blacklistées

**Background :**
- Au démarrage et à chaque changement (`chrome.management.onEnabled/onDisabled`), liste toutes les extensions installées via `chrome.management.getAll()`.
- Compare chaque extension active à une liste noire interne (`Zs`) codée en dur dans le script.
- Notifie la page de la présence d'extensions blacklistées ou de leur absence.
- Ouvre la page `chrome://extensions/?id=<id>` sur demande de la page.

**Content :**
- Écoute les messages `postMessage` de la page pour relayer les demandes d'ouverture de la page des extensions.

**Liste des extensions blacklistées (91 IDs) :**

La variable `Zs` dans `background/background.js` contient les 91 identifiants Chrome d'extensions considérées comme incompatibles avec le déroulement d'un examen :

| # | ID Chrome |
|---|-----------|
| 1 | `ofpnmcalabcbjgholdjcjblkibolbppb` |
| 2 | `camppjleccjaphfdbohjdohecfnoikec` |
| 3 | `difoiogjjojoaoomphldepapgpbgkhkb` |
| 4 | `mhnlakgilnojmhinhkckjpncpbhabphi` |
| 5 | `jgjaeacdkonaoafenlfkkkmbaopkbilf` |
| 6 | `enidomlnjnmlajkpchdomplegmajegek` |
| 7 | `jjdnakkfjnnbbckhifcfchagnpofjffo` |
| 8 | `aalimjdlnoblcaijckblpolfdchlncfl` |
| 9 | `jjmmmjpffkhgglibjemorbcjclkenplp` |
| 10 | `fnmihdojmnkclgjpcoonokmkhjpjechg` |
| 11 | `npphdmcakmfhllhblkealgkeefamebih` |
| 12 | `cakobppopkpmmglabcdcklncbckjpkcl` |
| 13 | `becfinhbfclcgokjlobojlnldbfillpf` |
| 14 | `bmhcbmnbenmcecpmpepghooflbehcack` |
| 15 | `dfbnddndcmilnhdfmmaolepiaefacnpo` |
| 16 | `jcmcneaafjdnbcjgfjjagjhfjfaafknn` |
| 17 | `kgagmflnaddppdilfjaametfimimkgjn` |
| 18 | `hlgbcneanomplepojfcnclggenpcoldo` |
| 19 | `bnaffjbjpgiagpondjlnneblepbdchol` |
| 20 | `ddlbpiadoechcolndfeaonajmngmhblj` |
| 21 | `kbfnbcaeplbcioakkpcpgfkobkghlhen` |
| 22 | `iidnbdjijdkbmajdffnidomddglmieko` |
| 23 | `nllcnknpjnininklegdoijpljgdjkijc` |
| 24 | `fllgimdpbnjibpkhecncljdlhfjlkcln` |
| 25 | `ljfoeinjpaedjfecbmggjgodbgkmjkjk` |
| 26 | `cdjifpfganmhoojfclednjdnnpooaojb` |
| 27 | `kadjdnfgjmboohjflabbgppdponlcjhl` |
| 28 | `blillmbchncajnhkjfdnincfndboieik` |
| 29 | `meeflhfgplgljdpncgdldcdhcopkcbgb` |
| 30 | `pfndaklgcligfheioiligjplclmonecj` |
| 31 | `mbniclmhobmnbnlknjgklejfclhfpfgp` |
| 32 | `llimhhconnjiflfimocjggfjdlmlhblm` |
| 33 | `fnpjjmcljgecbdkdepobajebnbnlaolh` |
| 34 | `jbcjicadnkdbialddmdpcjanfnkokdme` |
| 35 | `dmhokmejddnmdidhlfkmfopdmjndjnkk` |
| 36 | `hpgjeojnkmmbhghmokgblagoaeclhfcd` |
| 37 | `fjhklplbjgmecclcoedbjgbifijmniog` |
| 38 | `jdnkcmhmkghbbljgkejnkfjnelkdlkci` |
| 39 | `gmplifeipgjgcogjopbdkdlhjdmbgbcn` |
| 40 | `eepbipegebghkbeegogiiihfmddcfgde` |
| 41 | `jjagfggccjklmmojofjfmhpbiheddjmo` |
| 42 | `kpeojjffclpclpmllfknjblbhnpkagaa` |
| 43 | `iibninhmiggehlcdolcilmhacighjamp` |
| 44 | `hfjbmagddngcpeloejdejnfgbamkjaeg` |
| 45 | `hecbhjnimlpejfeocfjcconpiepianom` |
| 46 | `klbibkeccnjlkjkiokjodocebajanakg` |
| 47 | `igkmdkkhpfoohbkjbipdimajfbdfiboi` |
| 48 | `meimoidfecamngeoanhnpdjjdcefoldn` |
| 49 | `jffhmoicahekimgjcfkbkcbfhfolacbl` |
| 50 | `gkocbhdoiplicmigbhhbionhbbfncjnc` |
| 51 | `nnhgnopghnkckfgagkbimfgclmhgbjbo` |
| 52 | `gknngnpdmjcoheeaebeaebgofibbcdfp` |
| 53 | `clbijjdccfagomkofjbggpfejnhnfixb` |
| 54 | `ldioefohkjniadmagbklfpnoefbgimgb` |
| 55 | `omhjbdbkgjheajbidepdlmhfpigjboea` |
| 56 | `aehpbjchceidjahglbbfcogbgiglaadj` |
| 57 | `ggkklpjalcgnjobjkgookplgbhcodhka` |
| 58 | `ionnbcbbbopbjcnlaimhbjhnlnkdpkhp` |
| 59 | `edbeiialhnjhgdbolobhmeohhenmccjj` |
| 60 | `plpoigfhfcaggjgdifoihnhbadkhjpko` |
| 61 | `plfhjiffllimibjdgbalegifmfckkmco` |
| 62 | `ldgogjlogbecagpdpfomiiebiaeilgpd` |
| 63 | `fcoeoabgfenejglbffodgkkbkcdhcgfn` |
| 64 | `bcfgmfmiokdnibodkkmjoenfceahiegj` |
| 65 | `kbhaffhbhcfmogkkbfanilniagcefnhi` |
| 66 | `lcddneccdkikacmghjagdfbkpefpdnjb` |
| 67 | `pkpcekmmpgpaiedfchfdmcimogogbeje` |
| 68 | `hafhkoalnlpoifpidohfjlmeemfifndi` |
| 69 | `eanggfilgoajaocelnaflolkadkeghjp` |
| 70 | `njggknpmkjapgklcfhaiigafiiebpchm` |
| 71 | `kifiejfehenpclioppfgjeginkeiaheb` |
| 72 | `ilgkcoockdhdpkikaakkjacblhpmdmeo` |
| 73 | `bchkdkhfodkkpohjhabdgfhpgjkkgfhg` |
| 74 | `pcidjibdjjfeigllnfkacaniapjkcejc` |
| 75 | `hajphibbdloomfdkeoejchiikjggnaif` |
| 76 | `kfnboibnjcpldbmeielppdepcpliogeb` |
| 77 | `kmdgaoalcjcefbgaiookdaigjeepoldf` |
| 78 | `aapbdbdomjkkjkaonfhkkikfgjllcleb` |
| 79 | `onhiacboedfinnofagfgoaanfedhmfab` |
| 80 | `noaijdpnepcgjemiklgfkcfbkokogabh` |
| 81 | `cofdbpoegempjloogbagkncekinflcnj` |
| 82 | `liecbddmkiiihnedobmlmillhodjkdmb` |
| 83 | `nlipoenfbbikpbjkfpfillcgkoblgpmj` |
| 84 | `bpconcjcammlapcogcnnelfmaeghhagj` |
| 85 | `mbniclmhobmnbdlbpiphghaielnnpgdp` |
| 86 | `lmbopdiikkamfphhgcckcjhojnokgfeo` |
| 87 | `pmpbkcpplelpcphbapailejddbcebnmb` |
| 88 | `npnbdojkgkbcdfdjlfdmplppdphlhhcf` |
| 89 | `dmgkiikdlhmpikkhpiplldicbnicmboc` |
| 90 | `oggldcoocphbgnghglmapepjnfhahkmj` |
| 91 | `cobobjakclihkikihgiipckdhjolcepb` |

---

### 8. `monitor` — Détection multi-écrans

**Background :**
- Compte les moniteurs connectés via `chrome.system.display.getInfo()`.
- Surveille les changements via `chrome.system.display.onDisplayChanged`.
- Notifie la page si plus d'un moniteur est détecté.

---

### 9. `theiaextension` — Vérification de la disponibilité de l'extension

**Content :**
- Vérifie toutes les 2 s que l'extension est toujours active (`chrome.runtime?.id`).
- Si l'extension est désactivée, arrête toutes les fonctionnalités et notifie la page.

---

## Stockage des médias et upload S3

### Base de données locale (IndexedDB / Dexie)

Les médias capturés (screenshots, webcam, audio) sont stockés localement dans une base IndexedDB avant upload, avec les tables :

| Table | Contenu |
|-------|---------|
| `screenshot` | Captures d'écran (base64 JPEG) |
| `webcam` | Captures webcam (base64 JPEG) |
| `audio` | Segments audio (base64 MP4) |

Chaque entrée contient : `id`, `examId`, `name`, `dataUrl`, `timestamp`, `retryCount`.

### Queue d'upload S3

- Le background gère une **file d'attente** (`S3UploadQueueService`) qui traite périodiquement les médias en attente.
- Chaque upload nécessite une **politique d'upload S3** récupérée via l'API THEIA (`/s3/upload-policy`).
- En cas d'échec, le fichier est rejoué jusqu'à **10 tentatives**. Au-delà, il est supprimé.
- Un **timestamp de début de session** est uploadé au démarrage.
- Les médias d'anciens examens sont nettoyés (upload puis suppression) au démarrage d'un nouvel examen.

---

## Heartbeat

- Un heartbeat est enregistré dans `chrome.storage.local` (`last-heartbeat`) toutes les **20 secondes** pendant qu'au moins une fonctionnalité est active.
- Permet à la plateforme THEIA de détecter si l'extension a été désactivée.

---

## Suivi d'erreurs (Sentry)

- L'extension intègre **Sentry** pour le suivi des erreurs en production.
- DSN configuré sur BetterStack (`s1732017.eu-fsn-3.betterstackdata.com`).
- Activé via la configuration de session reçue de la plateforme THEIA (`sessionContext.enableSentry`).
- Les contextes `background` et `content` ont chacun leur instance Sentry avec des tags différenciés.

---

## Journalisation (loglevel)

- Utilise la bibliothèque **loglevel** avec le plugin **loglevel-plugin-prefix** pour formater les logs.
- Format : `[HH:MM:SS][LEVEL][source]`.
- En production, niveau par défaut : `WARN`. En développement : `DEBUG`.
- Le background transmet ses logs à la page de contenu active via `chrome.tabs.sendMessage`.

---

## Flux de communication complet

```
Page THEIA (JS)
    │
    ├─ postMessage → content.js (extensions feature)
    │
    └─ injectée via chrome.scripting
           │
           ├─ chrome.runtime.sendMessage({ greeting: "start", feature: "..." })
           │         ↓
           │   background.js
           │   ├─ Démarre la feature background
           │   ├─ Gère la queue S3
           │   ├─ Lance le heartbeat
           │   └─ chrome.tabs.sendMessage({ action: "...", event: {...} })
           │         ↓
           └─ Reçoit les actions → traitement côté contenu
```

---

## Versions et environnement

| Paramètre | Valeur |
|-----------|--------|
| Version | 1.6.6 |
| Environnement | production |
| Manifest | V3 |
| Navigateur cible | Chrome |
| Suivi d'erreurs | Activé (`ENABLE_ERROR_TRACKING: true`) |
