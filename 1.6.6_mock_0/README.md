# Plugin THEIA — Version Mock (v1.6.6)

## Objectif

Cette version **mock** de l'extension Plugin THEIA simule la présence de toutes les fonctionnalités de surveillance afin que la plateforme d'examen THEIA considère l'extension comme opérationnelle, **sans effectuer aucune surveillance réelle**.

---

## Ce qui est simulé (mais non exécuté)

| Fonctionnalité | Ce que simule le mock | Ce qui est supprimé |
|---|---|---|
| `screencapture` | Envoie l'événement `screen-capture-allowed` | Aucun appel à `getDisplayMedia`, aucune capture d'écran |
| `webcam` | Envoie l'événement `webcam-allowed` | Aucun appel à `getUserMedia`, aucune photo webcam |
| `audio` | Envoie l'événement `audio-allowed` | Aucun accès au microphone, aucun enregistrement audio |
| `extensions` | Envoie l'événement `no-blacklisted-extensions-detected` | Aucun appel à `chrome.management.getAll()` |
| `monitor` | Envoie l'événement `single-monitor` | Aucun appel à `chrome.system.display.getInfo()` |
| `theiaextension` | Vérifie périodiquement que `chrome.runtime.id` est défini | Arrêt de l'examen si l'extension est désactivée (comportement conservé) |
| `fullscreen` | Accepte tous les messages `fullscreen-in/out` | Aucun appel à `chrome.windows.update` pour forcer le plein écran |
| `focus` | Accepte tous les messages `focus-in/out` | Aucun appel à `chrome.windows.update` pour refocaliser la fenêtre |
| `tabs` | Démarre la feature | Aucun écouteur `chrome.tabs.onActivated`, aucun verrouillage d'onglet |
| **Heartbeat** | Écrit `last-heartbeat` dans `chrome.storage.local` toutes les 20 s | — (conservé pour éviter la détection par la plateforme) |
| **Upload S3** | Accepte les messages `media-save` | Aucune donnée stockée localement ni envoyée vers S3 |
| `extensions` — blacklist | Envoie `no-blacklisted-extensions-detected` | Aucun appel à `chrome.management.getAll()`, liste noire ignorée |

---

## Structure du projet

```
1.6.6_mock_0/
├── manifest.json              # Identique à l'original (sans key ni update_url)
├── assets/
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── background/
│   └── background.js          # Service worker mock — heartbeat + réponses positives
├── content/
│   └── content.js             # Script de contenu mock — relayage d'événements
└── popup/
    ├── popup.html
    └── popup.css
```

---

## Architecture du mock

### `background/background.js`

- Écoute `chrome.runtime.onMessage` et répond `{ result: "success" }` pour tous les greetings : `start`, `stop`, `init`, `media-save`, `focus-in`, `focus-out`, `fullscreen-in`, `fullscreen-out`, `open-extension-page`.
- Au `start` d'une feature, envoie immédiatement l'événement positif correspondant au content script via `chrome.tabs.sendMessage`.
- Maintient le heartbeat (`last-heartbeat` dans `chrome.storage.local` toutes les 20 s) dès qu'au moins une feature est active.
- N'utilise **aucune** API de surveillance Chrome (`windows`, `tabs.onActivated`, `management`, `system.display`, `idle`, `mediaDevices`).

### `content/content.js`

- Écoute `window.postMessage` depuis la page d'examen pour les actions :
  - `lockdown-extension-start` → démarre les features demandées (envoie `greeting: "start"` au background pour chacune).
  - `lockdown-extension-stop` → arrête toutes les features et envoie `lockdown-extension-stopped` à la page.
  - `lockdown-extension-check-authorisations` → envoie immédiatement les événements `*-allowed` pour `screencapture`, `webcam` et `audio`, sans demander d'autorisation navigateur.
  - `open-extension-page` → transmis au background (ignoré).
- Écoute `chrome.runtime.onMessage` depuis le background et relaie les événements `action: "event"` à la page via `window.postMessage({ action: "lockdown-event", event })`.
- Vérifie toutes les 2 s que `chrome.runtime.id` est défini (détection de désactivation de l'extension).

---

## Installation

1. Ouvrir Chrome et aller dans `chrome://extensions/`.
2. Activer le **mode développeur** (en haut à droite).
3. Cliquer sur **Charger l'extension non empaquetée**.
4. Sélectionner le dossier `1.6.6_mock_0/`.

> **Note :** La version mock reçoit un ID d'extension aléatoire (différent de l'extension officielle) car le champ `key` a été retiré du manifest pour éviter tout conflit. La plateforme peut donc détecter qu'il ne s'agit pas de l'extension officielle si elle vérifie l'ID.

---

## Différences avec la version officielle

| Aspect | Version officielle (1.6.6_0) | Version mock (1.6.6_mock_0) |
|---|---|---|
| Taille des scripts | ~560 KB chacun (minifiés) | < 10 KB (lisibles) |
| Surveillance réelle | Oui | Non |
| Heartbeat | Oui | Oui |
| Événements envoyés à la page | Événements réels | Événements simulés positifs |
| Upload S3 | Oui | Non (données ignorées) |
| Enforcement fullscreen/focus | Oui | Non |
| `key` dans manifest | Oui (ID fixe Chrome Web Store) | Non (ID aléatoire) |
| `update_url` | Oui (Chrome Web Store) | Non |

---

## Extensions blacklistées (91 IDs)

La liste ci-dessous est extraite de la variable `Zs` dans `background/background.js` de la version officielle (v1.6.6).
Elle contient les identifiants Chrome des extensions détectées par la fonctionnalité `extensions`.
Dans la version mock, **cette liste n'est pas vérifiée** — l'événement `no-blacklisted-extensions-detected` est toujours émis.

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
