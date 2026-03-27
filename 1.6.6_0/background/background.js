(() => {
  var e = {
      65: function (e, t, n) {
        var r, i;
        !(function () {
          "use strict";
          ((r = function () {
            var e = function () {},
              t = "undefined",
              n =
                typeof window !== t &&
                typeof window.navigator !== t &&
                /Trident\/|MSIE /.test(window.navigator.userAgent),
              r = ["trace", "debug", "info", "warn", "error"],
              i = {},
              o = null;
            function s(e, t) {
              var n = e[t];
              if ("function" == typeof n.bind) return n.bind(e);
              try {
                return Function.prototype.bind.call(n, e);
              } catch (t) {
                return function () {
                  return Function.prototype.apply.apply(n, [e, arguments]);
                };
              }
            }
            function a() {
              (console.log &&
                (console.log.apply
                  ? console.log.apply(console, arguments)
                  : Function.prototype.apply.apply(console.log, [
                      console,
                      arguments,
                    ])),
                console.trace && console.trace());
            }
            function c() {
              for (var n = this.getLevel(), i = 0; i < r.length; i++) {
                var o = r[i];
                this[o] = i < n ? e : this.methodFactory(o, n, this.name);
              }
              if (
                ((this.log = this.debug),
                typeof console === t && n < this.levels.SILENT)
              )
                return "No console available for logging";
            }
            function u(e) {
              return function () {
                typeof console !== t &&
                  (c.call(this), this[e].apply(this, arguments));
              };
            }
            function l(r, i, o) {
              return (
                (function (r) {
                  return (
                    "debug" === r && (r = "log"),
                    typeof console !== t &&
                      ("trace" === r && n
                        ? a
                        : void 0 !== console[r]
                          ? s(console, r)
                          : void 0 !== console.log
                            ? s(console, "log")
                            : e)
                  );
                })(r) || u.apply(this, arguments)
              );
            }
            function d(e, n) {
              var s,
                a,
                u,
                d = this,
                h = "loglevel";
              function f() {
                var e;
                if (typeof window !== t && h) {
                  try {
                    e = window.localStorage[h];
                  } catch (e) {}
                  if (typeof e === t)
                    try {
                      var n = window.document.cookie,
                        r = encodeURIComponent(h),
                        i = n.indexOf(r + "=");
                      -1 !== i &&
                        (e = /^([^;]+)/.exec(n.slice(i + r.length + 1))[1]);
                    } catch (e) {}
                  return (void 0 === d.levels[e] && (e = void 0), e);
                }
              }
              function p(e) {
                var t = e;
                if (
                  ("string" == typeof t &&
                    void 0 !== d.levels[t.toUpperCase()] &&
                    (t = d.levels[t.toUpperCase()]),
                  "number" == typeof t && t >= 0 && t <= d.levels.SILENT)
                )
                  return t;
                throw new TypeError(
                  "log.setLevel() called with invalid level: " + e,
                );
              }
              ("string" == typeof e
                ? (h += ":" + e)
                : "symbol" == typeof e && (h = void 0),
                (d.name = e),
                (d.levels = {
                  TRACE: 0,
                  DEBUG: 1,
                  INFO: 2,
                  WARN: 3,
                  ERROR: 4,
                  SILENT: 5,
                }),
                (d.methodFactory = n || l),
                (d.getLevel = function () {
                  return null != u ? u : null != a ? a : s;
                }),
                (d.setLevel = function (e, n) {
                  return (
                    (u = p(e)),
                    !1 !== n &&
                      (function (e) {
                        var n = (r[e] || "silent").toUpperCase();
                        if (typeof window !== t && h) {
                          try {
                            return void (window.localStorage[h] = n);
                          } catch (e) {}
                          try {
                            window.document.cookie =
                              encodeURIComponent(h) + "=" + n + ";";
                          } catch (e) {}
                        }
                      })(u),
                    c.call(d)
                  );
                }),
                (d.setDefaultLevel = function (e) {
                  ((a = p(e)), f() || d.setLevel(e, !1));
                }),
                (d.resetLevel = function () {
                  ((u = null),
                    (function () {
                      if (typeof window !== t && h) {
                        try {
                          window.localStorage.removeItem(h);
                        } catch (e) {}
                        try {
                          window.document.cookie =
                            encodeURIComponent(h) +
                            "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
                        } catch (e) {}
                      }
                    })(),
                    c.call(d));
                }),
                (d.enableAll = function (e) {
                  d.setLevel(d.levels.TRACE, e);
                }),
                (d.disableAll = function (e) {
                  d.setLevel(d.levels.SILENT, e);
                }),
                (d.rebuild = function () {
                  if ((o !== d && (s = p(o.getLevel())), c.call(d), o === d))
                    for (var e in i) i[e].rebuild();
                }),
                (s = p(o ? o.getLevel() : "WARN")));
              var m = f();
              (null != m && (u = p(m)), c.call(d));
            }
            (o = new d()).getLogger = function (e) {
              if (("symbol" != typeof e && "string" != typeof e) || "" === e)
                throw new TypeError(
                  "You must supply a name when creating a logger.",
                );
              var t = i[e];
              return (t || (t = i[e] = new d(e, o.methodFactory)), t);
            };
            var h = typeof window !== t ? window.log : void 0;
            return (
              (o.noConflict = function () {
                return (
                  typeof window !== t && window.log === o && (window.log = h),
                  o
                );
              }),
              (o.getLoggers = function () {
                return i;
              }),
              (o.default = o),
              o
            );
          }),
            void 0 === (i = r.call(t, n, t, e)) || (e.exports = i));
        })();
      },
      251: function (e, t, n) {
        var r, i;
        ((r = function (e) {
          "use strict";
          var t,
            n,
            r = {
              template: "[%t] %l:",
              levelFormatter: function (e) {
                return e.toUpperCase();
              },
              nameFormatter: function (e) {
                return e || "root";
              },
              timestampFormatter: function (e) {
                return e
                  .toTimeString()
                  .replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1");
              },
              format: void 0,
            },
            i = {},
            o = {
              reg: function (e) {
                if (!e || !e.getLogger)
                  throw new TypeError("Argument is not a root logger");
                t = e;
              },
              apply: function (e, n) {
                if (!e || !e.setLevel)
                  throw new TypeError("Argument is not a logger");
                var o = e.methodFactory,
                  s = e.name || "",
                  a = i[s] || i[""] || r;
                return (
                  i[s] ||
                    (e.methodFactory = function (e, t, n) {
                      var r = o(e, t, n),
                        a = i[n] || i[""],
                        c = -1 !== a.template.indexOf("%t"),
                        u = -1 !== a.template.indexOf("%l"),
                        l = -1 !== a.template.indexOf("%n");
                      return function () {
                        for (
                          var t = "", o = arguments.length, d = Array(o), h = 0;
                          h < o;
                          h++
                        )
                          d[h] = arguments[h];
                        if (s || !i[n]) {
                          var f = a.timestampFormatter(new Date()),
                            p = a.levelFormatter(e),
                            m = a.nameFormatter(n);
                          (a.format
                            ? (t += a.format(p, m, f))
                            : ((t += a.template),
                              c && (t = t.replace(/%t/, f)),
                              u && (t = t.replace(/%l/, p)),
                              l && (t = t.replace(/%n/, m))),
                            d.length && "string" == typeof d[0]
                              ? (d[0] = t + " " + d[0])
                              : d.unshift(t));
                        }
                        r.apply(void 0, d);
                      };
                    }),
                  (n = n || {}).template && (n.format = void 0),
                  (i[s] = (function (e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                      for (t in arguments[n])
                        Object.prototype.hasOwnProperty.call(arguments[n], t) &&
                          (e[t] = arguments[n][t]);
                    return e;
                  })({}, a, n)),
                  e.setLevel(e.getLevel()),
                  t ||
                    e.warn(
                      "It is necessary to call the function reg() of loglevel-plugin-prefix before calling apply. From the next release, it will throw an error. See more: https://github.com/kutuluk/loglevel-plugin-prefix/blob/master/README.md",
                    ),
                  e
                );
              },
            };
          return (
            e &&
              ((n = e.prefix),
              (o.noConflict = function () {
                return (e.prefix === o && (e.prefix = n), o);
              })),
            o
          );
        }),
          void 0 === (i = r.call(t, n, t, e)) || (e.exports = i));
      },
      744: function (e, t, n) {
        e.exports = (function () {
          "use strict";
          var e = function (t, n) {
              return (e =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (e, t) {
                    e.__proto__ = t;
                  }) ||
                function (e, t) {
                  for (var n in t)
                    Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                })(t, n);
            },
            t = function () {
              return (t =
                Object.assign ||
                function (e) {
                  for (var t, n = 1, r = arguments.length; n < r; n++)
                    for (var i in (t = arguments[n]))
                      Object.prototype.hasOwnProperty.call(t, i) &&
                        (e[i] = t[i]);
                  return e;
                }).apply(this, arguments);
            };
          function r(e, t, n) {
            if (n || 2 === arguments.length)
              for (var r, i = 0, o = t.length; i < o; i++)
                (!r && i in t) ||
                  ((r = r || Array.prototype.slice.call(t, 0, i))[i] = t[i]);
            return e.concat(r || Array.prototype.slice.call(t));
          }
          var i =
              "undefined" != typeof globalThis
                ? globalThis
                : "undefined" != typeof self
                  ? self
                  : "undefined" != typeof window
                    ? window
                    : n.g,
            o = Object.keys,
            s = Array.isArray;
          function a(e, t) {
            return (
              "object" != typeof t ||
                o(t).forEach(function (n) {
                  e[n] = t[n];
                }),
              e
            );
          }
          "undefined" == typeof Promise || i.Promise || (i.Promise = Promise);
          var c = Object.getPrototypeOf,
            u = {}.hasOwnProperty;
          function l(e, t) {
            return u.call(e, t);
          }
          function d(e, t) {
            ("function" == typeof t && (t = t(c(e))),
              ("undefined" == typeof Reflect ? o : Reflect.ownKeys)(t).forEach(
                function (n) {
                  f(e, n, t[n]);
                },
              ));
          }
          var h = Object.defineProperty;
          function f(e, t, n, r) {
            h(
              e,
              t,
              a(
                n && l(n, "get") && "function" == typeof n.get
                  ? { get: n.get, set: n.set, configurable: !0 }
                  : { value: n, configurable: !0, writable: !0 },
                r,
              ),
            );
          }
          function p(e) {
            return {
              from: function (t) {
                return (
                  (e.prototype = Object.create(t.prototype)),
                  f(e.prototype, "constructor", e),
                  { extend: d.bind(null, e.prototype) }
                );
              },
            };
          }
          var m = Object.getOwnPropertyDescriptor,
            g = [].slice;
          function y(e, t, n) {
            return g.call(e, t, n);
          }
          function v(e, t) {
            return t(e);
          }
          function b(e) {
            if (!e) throw new Error("Assertion Failed");
          }
          function w(e) {
            i.setImmediate ? setImmediate(e) : setTimeout(e, 0);
          }
          function _(e, t) {
            if ("string" == typeof t && l(e, t)) return e[t];
            if (!t) return e;
            if ("string" != typeof t) {
              for (var n = [], r = 0, i = t.length; r < i; ++r) {
                var o = _(e, t[r]);
                n.push(o);
              }
              return n;
            }
            var s = t.indexOf(".");
            if (-1 !== s) {
              var a = e[t.substr(0, s)];
              return null == a ? void 0 : _(a, t.substr(s + 1));
            }
          }
          function k(e, t, n) {
            if (
              e &&
              void 0 !== t &&
              (!("isFrozen" in Object) || !Object.isFrozen(e))
            )
              if ("string" != typeof t && "length" in t) {
                b("string" != typeof n && "length" in n);
                for (var r = 0, i = t.length; r < i; ++r) k(e, t[r], n[r]);
              } else {
                var o,
                  a,
                  c = t.indexOf(".");
                -1 !== c
                  ? ((o = t.substr(0, c)),
                    "" === (a = t.substr(c + 1))
                      ? void 0 === n
                        ? s(e) && !isNaN(parseInt(o))
                          ? e.splice(o, 1)
                          : delete e[o]
                        : (e[o] = n)
                      : k((c = (c = e[o]) && l(e, o) ? c : (e[o] = {})), a, n))
                  : void 0 === n
                    ? s(e) && !isNaN(parseInt(t))
                      ? e.splice(t, 1)
                      : delete e[t]
                    : (e[t] = n);
              }
          }
          function x(e) {
            var t,
              n = {};
            for (t in e) l(e, t) && (n[t] = e[t]);
            return n;
          }
          var E = [].concat;
          function S(e) {
            return E.apply([], e);
          }
          var j =
              "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey"
                .split(",")
                .concat(
                  S(
                    [8, 16, 32, 64].map(function (e) {
                      return ["Int", "Uint", "Float"].map(function (t) {
                        return t + e + "Array";
                      });
                    }),
                  ),
                )
                .filter(function (e) {
                  return i[e];
                }),
            T = new Set(
              j.map(function (e) {
                return i[e];
              }),
            ),
            C = null;
          function O(e) {
            return (
              (C = new WeakMap()),
              (e = (function e(t) {
                if (!t || "object" != typeof t) return t;
                var n = C.get(t);
                if (n) return n;
                if (s(t)) {
                  ((n = []), C.set(t, n));
                  for (var r = 0, i = t.length; r < i; ++r) n.push(e(t[r]));
                } else if (T.has(t.constructor)) n = t;
                else {
                  var o,
                    a = c(t);
                  for (o in ((n =
                    a === Object.prototype ? {} : Object.create(a)),
                  C.set(t, n),
                  t))
                    l(t, o) && (n[o] = e(t[o]));
                }
                return n;
              })(e)),
              (C = null),
              e
            );
          }
          var I = {}.toString;
          function P(e) {
            return I.call(e).slice(8, -1);
          }
          var A = "undefined" != typeof Symbol ? Symbol.iterator : "@@iterator",
            M =
              "symbol" == typeof A
                ? function (e) {
                    var t;
                    return null != e && (t = e[A]) && t.apply(e);
                  }
                : function () {
                    return null;
                  };
          function R(e, t) {
            return (0 <= (t = e.indexOf(t)) && e.splice(t, 1), 0 <= t);
          }
          var D = {};
          function F(e) {
            var t, n, r, i;
            if (1 === arguments.length) {
              if (s(e)) return e.slice();
              if (this === D && "string" == typeof e) return [e];
              if ((i = M(e))) {
                for (n = []; !(r = i.next()).done; ) n.push(r.value);
                return n;
              }
              if (null == e) return [e];
              if ("number" != typeof (t = e.length)) return [e];
              for (n = new Array(t); t--; ) n[t] = e[t];
              return n;
            }
            for (t = arguments.length, n = new Array(t); t--; )
              n[t] = arguments[t];
            return n;
          }
          var N =
              "undefined" != typeof Symbol
                ? function (e) {
                    return "AsyncFunction" === e[Symbol.toStringTag];
                  }
                : function () {
                    return !1;
                  },
            $ = [
              "Modify",
              "Bulk",
              "OpenFailed",
              "VersionChange",
              "Schema",
              "Upgrade",
              "InvalidTable",
              "MissingAPI",
              "NoSuchDatabase",
              "InvalidArgument",
              "SubTransaction",
              "Unsupported",
              "Internal",
              "DatabaseClosed",
              "PrematureCommit",
              "ForeignAwait",
            ].concat(
              (ae = [
                "Unknown",
                "Constraint",
                "Data",
                "TransactionInactive",
                "ReadOnly",
                "Version",
                "NotFound",
                "InvalidState",
                "InvalidAccess",
                "Abort",
                "Timeout",
                "QuotaExceeded",
                "Syntax",
                "DataClone",
              ]),
            ),
            L = {
              VersionChanged:
                "Database version changed by other database connection",
              DatabaseClosed: "Database has been closed",
              Abort: "Transaction aborted",
              TransactionInactive:
                "Transaction has already completed or failed",
              MissingAPI:
                "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb",
            };
          function q(e, t) {
            ((this.name = e), (this.message = t));
          }
          function B(e, t) {
            return (
              e +
              ". Errors: " +
              Object.keys(t)
                .map(function (e) {
                  return t[e].toString();
                })
                .filter(function (e, t, n) {
                  return n.indexOf(e) === t;
                })
                .join("\n")
            );
          }
          function K(e, t, n, r) {
            ((this.failures = t),
              (this.failedKeys = r),
              (this.successCount = n),
              (this.message = B(e, t)));
          }
          function U(e, t) {
            ((this.name = "BulkError"),
              (this.failures = Object.keys(t).map(function (e) {
                return t[e];
              })),
              (this.failuresByPos = t),
              (this.message = B(e, this.failures)));
          }
          (p(q)
            .from(Error)
            .extend({
              toString: function () {
                return this.name + ": " + this.message;
              },
            }),
            p(K).from(q),
            p(U).from(q));
          var z = $.reduce(function (e, t) {
              return ((e[t] = t + "Error"), e);
            }, {}),
            V = q,
            W = $.reduce(function (e, t) {
              var n = t + "Error";
              function r(e, r) {
                ((this.name = n),
                  e
                    ? "string" == typeof e
                      ? ((this.message = ""
                          .concat(e)
                          .concat(r ? "\n " + r : "")),
                        (this.inner = r || null))
                      : "object" == typeof e &&
                        ((this.message = ""
                          .concat(e.name, " ")
                          .concat(e.message)),
                        (this.inner = e))
                    : ((this.message = L[t] || n), (this.inner = null)));
              }
              return (p(r).from(V), (e[t] = r), e);
            }, {});
          ((W.Syntax = SyntaxError),
            (W.Type = TypeError),
            (W.Range = RangeError));
          var H = ae.reduce(function (e, t) {
              return ((e[t + "Error"] = W[t]), e);
            }, {}),
            G = $.reduce(function (e, t) {
              return (
                -1 === ["Syntax", "Type", "Range"].indexOf(t) &&
                  (e[t + "Error"] = W[t]),
                e
              );
            }, {});
          function Y() {}
          function X(e) {
            return e;
          }
          function Q(e, t) {
            return null == e || e === X
              ? t
              : function (n) {
                  return t(e(n));
                };
          }
          function J(e, t) {
            return function () {
              (e.apply(this, arguments), t.apply(this, arguments));
            };
          }
          function Z(e, t) {
            return e === Y
              ? t
              : function () {
                  var n = e.apply(this, arguments);
                  void 0 !== n && (arguments[0] = n);
                  var r = this.onsuccess,
                    i = this.onerror;
                  ((this.onsuccess = null), (this.onerror = null));
                  var o = t.apply(this, arguments);
                  return (
                    r &&
                      (this.onsuccess = this.onsuccess
                        ? J(r, this.onsuccess)
                        : r),
                    i && (this.onerror = this.onerror ? J(i, this.onerror) : i),
                    void 0 !== o ? o : n
                  );
                };
          }
          function ee(e, t) {
            return e === Y
              ? t
              : function () {
                  e.apply(this, arguments);
                  var n = this.onsuccess,
                    r = this.onerror;
                  ((this.onsuccess = this.onerror = null),
                    t.apply(this, arguments),
                    n &&
                      (this.onsuccess = this.onsuccess
                        ? J(n, this.onsuccess)
                        : n),
                    r &&
                      (this.onerror = this.onerror ? J(r, this.onerror) : r));
                };
          }
          function te(e, t) {
            return e === Y
              ? t
              : function (n) {
                  var r = e.apply(this, arguments);
                  a(n, r);
                  var i = this.onsuccess,
                    o = this.onerror;
                  return (
                    (this.onsuccess = null),
                    (this.onerror = null),
                    (n = t.apply(this, arguments)),
                    i &&
                      (this.onsuccess = this.onsuccess
                        ? J(i, this.onsuccess)
                        : i),
                    o && (this.onerror = this.onerror ? J(o, this.onerror) : o),
                    void 0 === r ? (void 0 === n ? void 0 : n) : a(r, n)
                  );
                };
          }
          function ne(e, t) {
            return e === Y
              ? t
              : function () {
                  return (
                    !1 !== t.apply(this, arguments) && e.apply(this, arguments)
                  );
                };
          }
          function re(e, t) {
            return e === Y
              ? t
              : function () {
                  var n = e.apply(this, arguments);
                  if (n && "function" == typeof n.then) {
                    for (
                      var r = this, i = arguments.length, o = new Array(i);
                      i--;
                    )
                      o[i] = arguments[i];
                    return n.then(function () {
                      return t.apply(r, o);
                    });
                  }
                  return t.apply(this, arguments);
                };
          }
          ((G.ModifyError = K), (G.DexieError = q), (G.BulkError = U));
          var ie =
            "undefined" != typeof location &&
            /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
          function oe(e) {
            ie = e;
          }
          var se = {},
            ae =
              ((j =
                "undefined" == typeof Promise
                  ? []
                  : (function () {
                      var e = Promise.resolve();
                      if ("undefined" == typeof crypto || !crypto.subtle)
                        return [e, c(e), e];
                      var t = crypto.subtle.digest(
                        "SHA-512",
                        new Uint8Array([0]),
                      );
                      return [t, c(t), e];
                    })()),
              j[0]),
            ce =
              (($ = j[1]), (j = j[2]), ($ = $ && $.then), ae && ae.constructor),
            ue = !!j,
            le = function (e, t) {
              (ve.push([e, t]), he && (queueMicrotask(Ce), (he = !1)));
            },
            de = !0,
            he = !0,
            fe = [],
            pe = [],
            me = X,
            ge = {
              id: "global",
              global: !0,
              ref: 0,
              unhandleds: [],
              onunhandled: Y,
              pgp: !1,
              env: {},
              finalize: Y,
            },
            ye = ge,
            ve = [],
            be = 0,
            we = [];
          function _e(e) {
            if ("object" != typeof this)
              throw new TypeError("Promises must be constructed via new");
            ((this._listeners = []), (this._lib = !1));
            var t = (this._PSD = ye);
            if ("function" != typeof e) {
              if (e !== se) throw new TypeError("Not a function");
              return (
                (this._state = arguments[1]),
                (this._value = arguments[2]),
                void (!1 === this._state && Ee(this, this._value))
              );
            }
            ((this._state = null),
              (this._value = null),
              ++t.ref,
              (function e(t, n) {
                try {
                  n(
                    function (n) {
                      if (null === t._state) {
                        if (n === t)
                          throw new TypeError(
                            "A promise cannot be resolved with itself.",
                          );
                        var r = t._lib && Oe();
                        (n && "function" == typeof n.then
                          ? e(t, function (e, t) {
                              n instanceof _e ? n._then(e, t) : n.then(e, t);
                            })
                          : ((t._state = !0), (t._value = n), Se(t)),
                          r && Ie());
                      }
                    },
                    Ee.bind(null, t),
                  );
                } catch (n) {
                  Ee(t, n);
                }
              })(this, e));
          }
          var ke = {
            get: function () {
              var e = ye,
                t = $e;
              function n(n, r) {
                var i = this,
                  o = !e.global && (e !== ye || t !== $e),
                  s = o && !Ke(),
                  a = new _e(function (t, a) {
                    je(i, new xe(Ge(n, e, o, s), Ge(r, e, o, s), t, a, e));
                  });
                return (
                  this._consoleTask && (a._consoleTask = this._consoleTask),
                  a
                );
              }
              return ((n.prototype = se), n);
            },
            set: function (e) {
              f(
                this,
                "then",
                e && e.prototype === se
                  ? ke
                  : {
                      get: function () {
                        return e;
                      },
                      set: ke.set,
                    },
              );
            },
          };
          function xe(e, t, n, r, i) {
            ((this.onFulfilled = "function" == typeof e ? e : null),
              (this.onRejected = "function" == typeof t ? t : null),
              (this.resolve = n),
              (this.reject = r),
              (this.psd = i));
          }
          function Ee(e, t) {
            var n, r;
            (pe.push(t),
              null === e._state &&
                ((n = e._lib && Oe()),
                (t = me(t)),
                (e._state = !1),
                (e._value = t),
                (r = e),
                fe.some(function (e) {
                  return e._value === r._value;
                }) || fe.push(r),
                Se(e),
                n && Ie()));
          }
          function Se(e) {
            var t = e._listeners;
            e._listeners = [];
            for (var n = 0, r = t.length; n < r; ++n) je(e, t[n]);
            var i = e._PSD;
            (--i.ref || i.finalize(),
              0 === be &&
                (++be,
                le(function () {
                  0 == --be && Pe();
                }, [])));
          }
          function je(e, t) {
            if (null !== e._state) {
              var n = e._state ? t.onFulfilled : t.onRejected;
              if (null === n)
                return (e._state ? t.resolve : t.reject)(e._value);
              (++t.psd.ref, ++be, le(Te, [n, e, t]));
            } else e._listeners.push(t);
          }
          function Te(e, t, n) {
            try {
              var r,
                i = t._value;
              (!t._state && pe.length && (pe = []),
                (r =
                  ie && t._consoleTask
                    ? t._consoleTask.run(function () {
                        return e(i);
                      })
                    : e(i)),
                t._state ||
                  -1 !== pe.indexOf(i) ||
                  (function (e) {
                    for (var t = fe.length; t; )
                      if (fe[--t]._value === e._value) return fe.splice(t, 1);
                  })(t),
                n.resolve(r));
            } catch (e) {
              n.reject(e);
            } finally {
              (0 == --be && Pe(), --n.psd.ref || n.psd.finalize());
            }
          }
          function Ce() {
            He(ge, function () {
              Oe() && Ie();
            });
          }
          function Oe() {
            var e = de;
            return ((he = de = !1), e);
          }
          function Ie() {
            var e, t, n;
            do {
              for (; 0 < ve.length; )
                for (e = ve, ve = [], n = e.length, t = 0; t < n; ++t) {
                  var r = e[t];
                  r[0].apply(null, r[1]);
                }
            } while (0 < ve.length);
            he = de = !0;
          }
          function Pe() {
            var e = fe;
            ((fe = []),
              e.forEach(function (e) {
                e._PSD.onunhandled.call(null, e._value, e);
              }));
            for (var t = we.slice(0), n = t.length; n; ) t[--n]();
          }
          function Ae(e) {
            return new _e(se, !1, e);
          }
          function Me(e, t) {
            var n = ye;
            return function () {
              var r = Oe(),
                i = ye;
              try {
                return (Ve(n, !0), e.apply(this, arguments));
              } catch (r) {
                t && t(r);
              } finally {
                (Ve(i, !1), r && Ie());
              }
            };
          }
          (d(_e.prototype, {
            then: ke,
            _then: function (e, t) {
              je(this, new xe(null, null, e, t, ye));
            },
            catch: function (e) {
              if (1 === arguments.length) return this.then(null, e);
              var t = e,
                n = arguments[1];
              return "function" == typeof t
                ? this.then(null, function (e) {
                    return (e instanceof t ? n : Ae)(e);
                  })
                : this.then(null, function (e) {
                    return (e && e.name === t ? n : Ae)(e);
                  });
            },
            finally: function (e) {
              return this.then(
                function (t) {
                  return _e.resolve(e()).then(function () {
                    return t;
                  });
                },
                function (t) {
                  return _e.resolve(e()).then(function () {
                    return Ae(t);
                  });
                },
              );
            },
            timeout: function (e, t) {
              var n = this;
              return e < 1 / 0
                ? new _e(function (r, i) {
                    var o = setTimeout(function () {
                      return i(new W.Timeout(t));
                    }, e);
                    n.then(r, i).finally(clearTimeout.bind(null, o));
                  })
                : this;
            },
          }),
            "undefined" != typeof Symbol &&
              Symbol.toStringTag &&
              f(_e.prototype, Symbol.toStringTag, "Dexie.Promise"),
            (ge.env = We()),
            d(_e, {
              all: function () {
                var e = F.apply(null, arguments).map(Ue);
                return new _e(function (t, n) {
                  0 === e.length && t([]);
                  var r = e.length;
                  e.forEach(function (i, o) {
                    return _e.resolve(i).then(function (n) {
                      ((e[o] = n), --r || t(e));
                    }, n);
                  });
                });
              },
              resolve: function (e) {
                return e instanceof _e
                  ? e
                  : e && "function" == typeof e.then
                    ? new _e(function (t, n) {
                        e.then(t, n);
                      })
                    : new _e(se, !0, e);
              },
              reject: Ae,
              race: function () {
                var e = F.apply(null, arguments).map(Ue);
                return new _e(function (t, n) {
                  e.map(function (e) {
                    return _e.resolve(e).then(t, n);
                  });
                });
              },
              PSD: {
                get: function () {
                  return ye;
                },
                set: function (e) {
                  return (ye = e);
                },
              },
              totalEchoes: {
                get: function () {
                  return $e;
                },
              },
              newPSD: qe,
              usePSD: He,
              scheduler: {
                get: function () {
                  return le;
                },
                set: function (e) {
                  le = e;
                },
              },
              rejectionMapper: {
                get: function () {
                  return me;
                },
                set: function (e) {
                  me = e;
                },
              },
              follow: function (e, t) {
                return new _e(function (n, r) {
                  return qe(
                    function (t, n) {
                      var r = ye;
                      ((r.unhandleds = []),
                        (r.onunhandled = n),
                        (r.finalize = J(function () {
                          var e,
                            r = this;
                          ((e = function () {
                            0 === r.unhandleds.length
                              ? t()
                              : n(r.unhandleds[0]);
                          }),
                            we.push(function t() {
                              (e(), we.splice(we.indexOf(t), 1));
                            }),
                            ++be,
                            le(function () {
                              0 == --be && Pe();
                            }, []));
                        }, r.finalize)),
                        e());
                    },
                    t,
                    n,
                    r,
                  );
                });
              },
            }),
            ce &&
              (ce.allSettled &&
                f(_e, "allSettled", function () {
                  var e = F.apply(null, arguments).map(Ue);
                  return new _e(function (t) {
                    0 === e.length && t([]);
                    var n = e.length,
                      r = new Array(n);
                    e.forEach(function (e, i) {
                      return _e
                        .resolve(e)
                        .then(
                          function (e) {
                            return (r[i] = { status: "fulfilled", value: e });
                          },
                          function (e) {
                            return (r[i] = { status: "rejected", reason: e });
                          },
                        )
                        .then(function () {
                          return --n || t(r);
                        });
                    });
                  });
                }),
              ce.any &&
                "undefined" != typeof AggregateError &&
                f(_e, "any", function () {
                  var e = F.apply(null, arguments).map(Ue);
                  return new _e(function (t, n) {
                    0 === e.length && n(new AggregateError([]));
                    var r = e.length,
                      i = new Array(r);
                    e.forEach(function (e, o) {
                      return _e.resolve(e).then(
                        function (e) {
                          return t(e);
                        },
                        function (e) {
                          ((i[o] = e), --r || n(new AggregateError(i)));
                        },
                      );
                    });
                  });
                }),
              ce.withResolvers && (_e.withResolvers = ce.withResolvers)));
          var Re = { awaits: 0, echoes: 0, id: 0 },
            De = 0,
            Fe = [],
            Ne = 0,
            $e = 0,
            Le = 0;
          function qe(e, t, n, r) {
            var i = ye,
              o = Object.create(i);
            return (
              (o.parent = i),
              (o.ref = 0),
              (o.global = !1),
              (o.id = ++Le),
              ge.env,
              (o.env = ue
                ? {
                    Promise: _e,
                    PromiseProp: { value: _e, configurable: !0, writable: !0 },
                    all: _e.all,
                    race: _e.race,
                    allSettled: _e.allSettled,
                    any: _e.any,
                    resolve: _e.resolve,
                    reject: _e.reject,
                  }
                : {}),
              t && a(o, t),
              ++i.ref,
              (o.finalize = function () {
                --this.parent.ref || this.parent.finalize();
              }),
              (r = He(o, e, n, r)),
              0 === o.ref && o.finalize(),
              r
            );
          }
          function Be() {
            return (
              Re.id || (Re.id = ++De),
              ++Re.awaits,
              (Re.echoes += 100),
              Re.id
            );
          }
          function Ke() {
            return (
              !!Re.awaits &&
              (0 == --Re.awaits && (Re.id = 0),
              (Re.echoes = 100 * Re.awaits),
              !0)
            );
          }
          function Ue(e) {
            return Re.echoes && e && e.constructor === ce
              ? (Be(),
                e.then(
                  function (e) {
                    return (Ke(), e);
                  },
                  function (e) {
                    return (Ke(), Xe(e));
                  },
                ))
              : e;
          }
          function ze() {
            var e = Fe[Fe.length - 1];
            (Fe.pop(), Ve(e, !1));
          }
          function Ve(e, t) {
            var n,
              r = ye;
            ((t
              ? !Re.echoes || (Ne++ && e === ye)
              : !Ne || (--Ne && e === ye)) ||
              queueMicrotask(
                t
                  ? function (e) {
                      (++$e,
                        (Re.echoes && 0 != --Re.echoes) ||
                          (Re.echoes = Re.awaits = Re.id = 0),
                        Fe.push(ye),
                        Ve(e, !0));
                    }.bind(null, e)
                  : ze,
              ),
              e !== ye &&
                ((ye = e),
                r === ge && (ge.env = We()),
                ue &&
                  ((n = ge.env.Promise),
                  (t = e.env),
                  (r.global || e.global) &&
                    (Object.defineProperty(i, "Promise", t.PromiseProp),
                    (n.all = t.all),
                    (n.race = t.race),
                    (n.resolve = t.resolve),
                    (n.reject = t.reject),
                    t.allSettled && (n.allSettled = t.allSettled),
                    t.any && (n.any = t.any)))));
          }
          function We() {
            var e = i.Promise;
            return ue
              ? {
                  Promise: e,
                  PromiseProp: Object.getOwnPropertyDescriptor(i, "Promise"),
                  all: e.all,
                  race: e.race,
                  allSettled: e.allSettled,
                  any: e.any,
                  resolve: e.resolve,
                  reject: e.reject,
                }
              : {};
          }
          function He(e, t, n, r, i) {
            var o = ye;
            try {
              return (Ve(e, !0), t(n, r, i));
            } finally {
              Ve(o, !1);
            }
          }
          function Ge(e, t, n, r) {
            return "function" != typeof e
              ? e
              : function () {
                  var i = ye;
                  (n && Be(), Ve(t, !0));
                  try {
                    return e.apply(this, arguments);
                  } finally {
                    (Ve(i, !1), r && queueMicrotask(Ke));
                  }
                };
          }
          function Ye(e) {
            Promise === ce && 0 === Re.echoes
              ? 0 === Ne
                ? e()
                : enqueueNativeMicroTask(e)
              : setTimeout(e, 0);
          }
          -1 === ("" + $).indexOf("[native code]") && (Be = Ke = Y);
          var Xe = _e.reject,
            Qe = String.fromCharCode(65535),
            Je =
              "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",
            Ze = "String expected.",
            et = [],
            tt = "__dbnames",
            nt = "readonly",
            rt = "readwrite";
          function it(e, t) {
            return e
              ? t
                ? function () {
                    return e.apply(this, arguments) && t.apply(this, arguments);
                  }
                : e
              : t;
          }
          var ot = {
            type: 3,
            lower: -1 / 0,
            lowerOpen: !1,
            upper: [[]],
            upperOpen: !1,
          };
          function st(e) {
            return "string" != typeof e || /\./.test(e)
              ? function (e) {
                  return e;
                }
              : function (t) {
                  return (void 0 === t[e] && e in t && delete (t = O(t))[e], t);
                };
          }
          function at() {
            throw W.Type(
              "Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.",
            );
          }
          function ct(e, t) {
            try {
              var n = ut(e),
                r = ut(t);
              if (n !== r)
                return "Array" === n
                  ? 1
                  : "Array" === r
                    ? -1
                    : "binary" === n
                      ? 1
                      : "binary" === r
                        ? -1
                        : "string" === n
                          ? 1
                          : "string" === r
                            ? -1
                            : "Date" === n
                              ? 1
                              : "Date" !== r
                                ? NaN
                                : -1;
              switch (n) {
                case "number":
                case "Date":
                case "string":
                  return t < e ? 1 : e < t ? -1 : 0;
                case "binary":
                  return (function (e, t) {
                    for (
                      var n = e.length, r = t.length, i = n < r ? n : r, o = 0;
                      o < i;
                      ++o
                    )
                      if (e[o] !== t[o]) return e[o] < t[o] ? -1 : 1;
                    return n === r ? 0 : n < r ? -1 : 1;
                  })(lt(e), lt(t));
                case "Array":
                  return (function (e, t) {
                    for (
                      var n = e.length, r = t.length, i = n < r ? n : r, o = 0;
                      o < i;
                      ++o
                    ) {
                      var s = ct(e[o], t[o]);
                      if (0 !== s) return s;
                    }
                    return n === r ? 0 : n < r ? -1 : 1;
                  })(e, t);
              }
            } catch (e) {}
            return NaN;
          }
          function ut(e) {
            var t = typeof e;
            return "object" != t
              ? t
              : ArrayBuffer.isView(e) || "ArrayBuffer" === (e = P(e))
                ? "binary"
                : e;
          }
          function lt(e) {
            return e instanceof Uint8Array
              ? e
              : ArrayBuffer.isView(e)
                ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
                : new Uint8Array(e);
          }
          function dt(e, t, n) {
            var r = e.schema.yProps;
            return r
              ? (t &&
                  0 < n.numFailures &&
                  (t = t.filter(function (e, t) {
                    return !n.failures[t];
                  })),
                Promise.all(
                  r.map(function (n) {
                    return (
                      (n = n.updatesTable),
                      t
                        ? e.db.table(n).where("k").anyOf(t).delete()
                        : e.db.table(n).clear()
                    );
                  }),
                ).then(function () {
                  return n;
                }))
              : n;
          }
          var ht =
            ((ft.prototype.execute = function (e) {
              var t = this["@@propmod"];
              if (void 0 !== t.add) {
                var n = t.add;
                if (s(n)) return r(r([], s(e) ? e : [], !0), n, !0).sort();
                if ("number" == typeof n) return (Number(e) || 0) + n;
                if ("bigint" == typeof n)
                  try {
                    return BigInt(e) + n;
                  } catch (e) {
                    return BigInt(0) + n;
                  }
                throw new TypeError("Invalid term ".concat(n));
              }
              if (void 0 !== t.remove) {
                var i = t.remove;
                if (s(i))
                  return s(e)
                    ? e
                        .filter(function (e) {
                          return !i.includes(e);
                        })
                        .sort()
                    : [];
                if ("number" == typeof i) return Number(e) - i;
                if ("bigint" == typeof i)
                  try {
                    return BigInt(e) - i;
                  } catch (e) {
                    return BigInt(0) - i;
                  }
                throw new TypeError("Invalid subtrahend ".concat(i));
              }
              return (n =
                null === (n = t.replacePrefix) || void 0 === n
                  ? void 0
                  : n[0]) &&
                "string" == typeof e &&
                e.startsWith(n)
                ? t.replacePrefix[1] + e.substring(n.length)
                : e;
            }),
            ft);
          function ft(e) {
            this["@@propmod"] = e;
          }
          function pt(e, t) {
            for (var n = o(t), r = n.length, i = !1, s = 0; s < r; ++s) {
              var a = n[s],
                c = t[a],
                u = _(e, a);
              c instanceof ht
                ? (k(e, a, c.execute(u)), (i = !0))
                : u !== c && (k(e, a, c), (i = !0));
            }
            return i;
          }
          var mt =
            ((gt.prototype._trans = function (e, t, n) {
              var r = this._tx || ye.trans,
                i = this.name,
                o =
                  ie &&
                  "undefined" != typeof console &&
                  console.createTask &&
                  console.createTask(
                    "Dexie: "
                      .concat("readonly" === e ? "read" : "write", " ")
                      .concat(this.name),
                  );
              function s(e, n, r) {
                if (!r.schema[i])
                  throw new W.NotFound(
                    "Table " + i + " not part of transaction",
                  );
                return t(r.idbtrans, r);
              }
              var a = Oe();
              try {
                var c =
                  r && r.db._novip === this.db._novip
                    ? r === ye.trans
                      ? r._promise(e, s, n)
                      : qe(
                          function () {
                            return r._promise(e, s, n);
                          },
                          { trans: r, transless: ye.transless || ye },
                        )
                    : (function e(t, n, r, i) {
                        if (
                          t.idbdb &&
                          (t._state.openComplete || ye.letThrough || t._vip)
                        ) {
                          var o = t._createTransaction(n, r, t._dbSchema);
                          try {
                            (o.create(), (t._state.PR1398_maxLoop = 3));
                          } catch (o) {
                            return o.name === z.InvalidState &&
                              t.isOpen() &&
                              0 < --t._state.PR1398_maxLoop
                              ? (console.warn("Dexie: Need to reopen db"),
                                t.close({ disableAutoOpen: !1 }),
                                t.open().then(function () {
                                  return e(t, n, r, i);
                                }))
                              : Xe(o);
                          }
                          return o
                            ._promise(n, function (e, t) {
                              return qe(function () {
                                return ((ye.trans = o), i(e, t, o));
                              });
                            })
                            .then(function (e) {
                              if ("readwrite" === n)
                                try {
                                  o.idbtrans.commit();
                                } catch (e) {}
                              return "readonly" === n
                                ? e
                                : o._completion.then(function () {
                                    return e;
                                  });
                            });
                        }
                        if (t._state.openComplete)
                          return Xe(new W.DatabaseClosed(t._state.dbOpenError));
                        if (!t._state.isBeingOpened) {
                          if (!t._state.autoOpen)
                            return Xe(new W.DatabaseClosed());
                          t.open().catch(Y);
                        }
                        return t._state.dbReadyPromise.then(function () {
                          return e(t, n, r, i);
                        });
                      })(this.db, e, [this.name], s);
                return (
                  o &&
                    ((c._consoleTask = o),
                    (c = c.catch(function (e) {
                      return (console.trace(e), Xe(e));
                    }))),
                  c
                );
              } finally {
                a && Ie();
              }
            }),
            (gt.prototype.get = function (e, t) {
              var n = this;
              return e && e.constructor === Object
                ? this.where(e).first(t)
                : null == e
                  ? Xe(new W.Type("Invalid argument to Table.get()"))
                  : this._trans("readonly", function (t) {
                      return n.core
                        .get({ trans: t, key: e })
                        .then(function (e) {
                          return n.hook.reading.fire(e);
                        });
                    }).then(t);
            }),
            (gt.prototype.where = function (e) {
              if ("string" == typeof e) return new this.db.WhereClause(this, e);
              if (s(e))
                return new this.db.WhereClause(
                  this,
                  "[".concat(e.join("+"), "]"),
                );
              var t = o(e);
              if (1 === t.length) return this.where(t[0]).equals(e[t[0]]);
              var n = this.schema.indexes
                .concat(this.schema.primKey)
                .filter(function (e) {
                  if (
                    e.compound &&
                    t.every(function (t) {
                      return 0 <= e.keyPath.indexOf(t);
                    })
                  ) {
                    for (var n = 0; n < t.length; ++n)
                      if (-1 === t.indexOf(e.keyPath[n])) return !1;
                    return !0;
                  }
                  return !1;
                })
                .sort(function (e, t) {
                  return e.keyPath.length - t.keyPath.length;
                })[0];
              if (n && this.db._maxKey !== Qe) {
                var r = n.keyPath.slice(0, t.length);
                return this.where(r).equals(
                  r.map(function (t) {
                    return e[t];
                  }),
                );
              }
              !n &&
                ie &&
                console.warn(
                  "The query "
                    .concat(JSON.stringify(e), " on ")
                    .concat(this.name, " would benefit from a ") +
                    "compound index [".concat(t.join("+"), "]"),
                );
              var i = this.schema.idxByName;
              function a(e, t) {
                return 0 === ct(e, t);
              }
              var c = t.reduce(
                function (t, n) {
                  var r = t[0],
                    o = t[1],
                    c = ((t = i[n]), e[n]);
                  return [
                    r || t,
                    r || !t
                      ? it(
                          o,
                          t && t.multi
                            ? function (e) {
                                return (
                                  (e = _(e, n)),
                                  s(e) &&
                                    e.some(function (e) {
                                      return a(c, e);
                                    })
                                );
                              }
                            : function (e) {
                                return a(c, _(e, n));
                              },
                        )
                      : o,
                  ];
                },
                [null, null],
              );
              return (
                (r = c[0]),
                (c = c[1]),
                r
                  ? this.where(r.name).equals(e[r.keyPath]).filter(c)
                  : n
                    ? this.filter(c)
                    : this.where(t).equals("")
              );
            }),
            (gt.prototype.filter = function (e) {
              return this.toCollection().and(e);
            }),
            (gt.prototype.count = function (e) {
              return this.toCollection().count(e);
            }),
            (gt.prototype.offset = function (e) {
              return this.toCollection().offset(e);
            }),
            (gt.prototype.limit = function (e) {
              return this.toCollection().limit(e);
            }),
            (gt.prototype.each = function (e) {
              return this.toCollection().each(e);
            }),
            (gt.prototype.toArray = function (e) {
              return this.toCollection().toArray(e);
            }),
            (gt.prototype.toCollection = function () {
              return new this.db.Collection(new this.db.WhereClause(this));
            }),
            (gt.prototype.orderBy = function (e) {
              return new this.db.Collection(
                new this.db.WhereClause(
                  this,
                  s(e) ? "[".concat(e.join("+"), "]") : e,
                ),
              );
            }),
            (gt.prototype.reverse = function () {
              return this.toCollection().reverse();
            }),
            (gt.prototype.mapToClass = function (t) {
              var n,
                r = this.db,
                i = this.name;
              function o() {
                return (null !== n && n.apply(this, arguments)) || this;
              }
              (this.schema.mappedClass = t).prototype instanceof at &&
                ((function (t, n) {
                  if ("function" != typeof n && null !== n)
                    throw new TypeError(
                      "Class extends value " +
                        String(n) +
                        " is not a constructor or null",
                    );
                  function r() {
                    this.constructor = t;
                  }
                  (e(t, n),
                    (t.prototype =
                      null === n
                        ? Object.create(n)
                        : ((r.prototype = n.prototype), new r())));
                })(o, (n = t)),
                Object.defineProperty(o.prototype, "db", {
                  get: function () {
                    return r;
                  },
                  enumerable: !1,
                  configurable: !0,
                }),
                (o.prototype.table = function () {
                  return i;
                }),
                (t = o));
              for (var s = new Set(), a = t.prototype; a; a = c(a))
                Object.getOwnPropertyNames(a).forEach(function (e) {
                  return s.add(e);
                });
              function u(e) {
                if (!e) return e;
                var n,
                  r = Object.create(t.prototype);
                for (n in e)
                  if (!s.has(n))
                    try {
                      r[n] = e[n];
                    } catch (e) {}
                return r;
              }
              return (
                this.schema.readHook &&
                  this.hook.reading.unsubscribe(this.schema.readHook),
                (this.schema.readHook = u),
                this.hook("reading", u),
                t
              );
            }),
            (gt.prototype.defineClass = function () {
              return this.mapToClass(function (e) {
                a(this, e);
              });
            }),
            (gt.prototype.add = function (e, t) {
              var n = this,
                r = this.schema.primKey,
                i = r.auto,
                o = r.keyPath,
                s = e;
              return (
                o && i && (s = st(o)(e)),
                this._trans("readwrite", function (e) {
                  return n.core.mutate({
                    trans: e,
                    type: "add",
                    keys: null != t ? [t] : null,
                    values: [s],
                  });
                })
                  .then(function (e) {
                    return e.numFailures
                      ? _e.reject(e.failures[0])
                      : e.lastResult;
                  })
                  .then(function (t) {
                    if (o)
                      try {
                        k(e, o, t);
                      } catch (t) {}
                    return t;
                  })
              );
            }),
            (gt.prototype.upsert = function (e, t) {
              var n = this,
                r = this.schema.primKey.keyPath;
              return this._trans("readwrite", function (i) {
                return n.core.get({ trans: i, key: e }).then(function (o) {
                  var s = null != o ? o : {};
                  return (
                    pt(s, t),
                    r && k(s, r, e),
                    n.core
                      .mutate({
                        trans: i,
                        type: "put",
                        values: [s],
                        keys: [e],
                        upsert: !0,
                        updates: { keys: [e], changeSpecs: [t] },
                      })
                      .then(function (e) {
                        return e.numFailures ? _e.reject(e.failures[0]) : !!o;
                      })
                  );
                });
              });
            }),
            (gt.prototype.update = function (e, t) {
              return "object" != typeof e || s(e)
                ? this.where(":id").equals(e).modify(t)
                : void 0 === (e = _(e, this.schema.primKey.keyPath))
                  ? Xe(
                      new W.InvalidArgument(
                        "Given object does not contain its primary key",
                      ),
                    )
                  : this.where(":id").equals(e).modify(t);
            }),
            (gt.prototype.put = function (e, t) {
              var n = this,
                r = this.schema.primKey,
                i = r.auto,
                o = r.keyPath,
                s = e;
              return (
                o && i && (s = st(o)(e)),
                this._trans("readwrite", function (e) {
                  return n.core.mutate({
                    trans: e,
                    type: "put",
                    values: [s],
                    keys: null != t ? [t] : null,
                  });
                })
                  .then(function (e) {
                    return e.numFailures
                      ? _e.reject(e.failures[0])
                      : e.lastResult;
                  })
                  .then(function (t) {
                    if (o)
                      try {
                        k(e, o, t);
                      } catch (t) {}
                    return t;
                  })
              );
            }),
            (gt.prototype.delete = function (e) {
              var t = this;
              return this._trans("readwrite", function (n) {
                return t.core
                  .mutate({ trans: n, type: "delete", keys: [e] })
                  .then(function (n) {
                    return dt(t, [e], n);
                  })
                  .then(function (e) {
                    return e.numFailures ? _e.reject(e.failures[0]) : void 0;
                  });
              });
            }),
            (gt.prototype.clear = function () {
              var e = this;
              return this._trans("readwrite", function (t) {
                return e.core
                  .mutate({ trans: t, type: "deleteRange", range: ot })
                  .then(function (t) {
                    return dt(e, null, t);
                  });
              }).then(function (e) {
                return e.numFailures ? _e.reject(e.failures[0]) : void 0;
              });
            }),
            (gt.prototype.bulkGet = function (e) {
              var t = this;
              return this._trans("readonly", function (n) {
                return t.core.getMany({ keys: e, trans: n }).then(function (e) {
                  return e.map(function (e) {
                    return t.hook.reading.fire(e);
                  });
                });
              });
            }),
            (gt.prototype.bulkAdd = function (e, t, n) {
              var r = this,
                i = Array.isArray(t) ? t : void 0,
                o = (n = n || (i ? void 0 : t)) ? n.allKeys : void 0;
              return this._trans("readwrite", function (t) {
                var n = (a = r.schema.primKey).auto;
                if ((a = a.keyPath) && i)
                  throw new W.InvalidArgument(
                    "bulkAdd(): keys argument invalid on tables with inbound keys",
                  );
                if (i && i.length !== e.length)
                  throw new W.InvalidArgument(
                    "Arguments objects and keys must have the same length",
                  );
                var s = e.length,
                  a = a && n ? e.map(st(a)) : e;
                return r.core
                  .mutate({
                    trans: t,
                    type: "add",
                    keys: i,
                    values: a,
                    wantResults: o,
                  })
                  .then(function (e) {
                    var t = e.numFailures,
                      n = e.results,
                      i = e.lastResult;
                    if (((e = e.failures), 0 === t)) return o ? n : i;
                    throw new U(
                      ""
                        .concat(r.name, ".bulkAdd(): ")
                        .concat(t, " of ")
                        .concat(s, " operations failed"),
                      e,
                    );
                  });
              });
            }),
            (gt.prototype.bulkPut = function (e, t, n) {
              var r = this,
                i = Array.isArray(t) ? t : void 0,
                o = (n = n || (i ? void 0 : t)) ? n.allKeys : void 0;
              return this._trans("readwrite", function (t) {
                var n = (a = r.schema.primKey).auto;
                if ((a = a.keyPath) && i)
                  throw new W.InvalidArgument(
                    "bulkPut(): keys argument invalid on tables with inbound keys",
                  );
                if (i && i.length !== e.length)
                  throw new W.InvalidArgument(
                    "Arguments objects and keys must have the same length",
                  );
                var s = e.length,
                  a = a && n ? e.map(st(a)) : e;
                return r.core
                  .mutate({
                    trans: t,
                    type: "put",
                    keys: i,
                    values: a,
                    wantResults: o,
                  })
                  .then(function (e) {
                    var t = e.numFailures,
                      n = e.results,
                      i = e.lastResult;
                    if (((e = e.failures), 0 === t)) return o ? n : i;
                    throw new U(
                      ""
                        .concat(r.name, ".bulkPut(): ")
                        .concat(t, " of ")
                        .concat(s, " operations failed"),
                      e,
                    );
                  });
              });
            }),
            (gt.prototype.bulkUpdate = function (e) {
              var t = this,
                n = this.core,
                r = e.map(function (e) {
                  return e.key;
                }),
                i = e.map(function (e) {
                  return e.changes;
                }),
                o = [];
              return this._trans("readwrite", function (s) {
                return n
                  .getMany({ trans: s, keys: r, cache: "clone" })
                  .then(function (a) {
                    var c = [],
                      u = [];
                    e.forEach(function (e, n) {
                      var r = e.key,
                        i = e.changes,
                        s = a[n];
                      if (s) {
                        for (var l = 0, d = Object.keys(i); l < d.length; l++) {
                          var h = d[l],
                            f = i[h];
                          if (h === t.schema.primKey.keyPath) {
                            if (0 !== ct(f, r))
                              throw new W.Constraint(
                                "Cannot update primary key in bulkUpdate()",
                              );
                          } else k(s, h, f);
                        }
                        (o.push(n), c.push(r), u.push(s));
                      }
                    });
                    var l = c.length;
                    return n
                      .mutate({
                        trans: s,
                        type: "put",
                        keys: c,
                        values: u,
                        updates: { keys: r, changeSpecs: i },
                      })
                      .then(function (e) {
                        var n = e.numFailures,
                          r = e.failures;
                        if (0 === n) return l;
                        for (var i = 0, s = Object.keys(r); i < s.length; i++) {
                          var a,
                            c = s[i],
                            u = o[Number(c)];
                          null != u && ((a = r[c]), delete r[c], (r[u] = a));
                        }
                        throw new U(
                          ""
                            .concat(t.name, ".bulkUpdate(): ")
                            .concat(n, " of ")
                            .concat(l, " operations failed"),
                          r,
                        );
                      });
                  });
              });
            }),
            (gt.prototype.bulkDelete = function (e) {
              var t = this,
                n = e.length;
              return this._trans("readwrite", function (n) {
                return t.core
                  .mutate({ trans: n, type: "delete", keys: e })
                  .then(function (n) {
                    return dt(t, e, n);
                  });
              }).then(function (e) {
                var r = e.numFailures,
                  i = e.lastResult;
                if (((e = e.failures), 0 === r)) return i;
                throw new U(
                  ""
                    .concat(t.name, ".bulkDelete(): ")
                    .concat(r, " of ")
                    .concat(n, " operations failed"),
                  e,
                );
              });
            }),
            gt);
          function gt() {}
          function yt(e) {
            function t(t, r) {
              if (r) {
                for (var i = arguments.length, o = new Array(i - 1); --i; )
                  o[i - 1] = arguments[i];
                return (n[t].subscribe.apply(null, o), e);
              }
              if ("string" == typeof t) return n[t];
            }
            var n = {};
            t.addEventType = a;
            for (var r = 1, i = arguments.length; r < i; ++r) a(arguments[r]);
            return t;
            function a(e, r, i) {
              if ("object" != typeof e) {
                var c;
                r = r || ne;
                var u = {
                  subscribers: [],
                  fire: (i = i || Y),
                  subscribe: function (e) {
                    -1 === u.subscribers.indexOf(e) &&
                      (u.subscribers.push(e), (u.fire = r(u.fire, e)));
                  },
                  unsubscribe: function (e) {
                    ((u.subscribers = u.subscribers.filter(function (t) {
                      return t !== e;
                    })),
                      (u.fire = u.subscribers.reduce(r, i)));
                  },
                };
                return (n[e] = t[e] = u);
              }
              o((c = e)).forEach(function (e) {
                var t = c[e];
                if (s(t)) a(e, c[e][0], c[e][1]);
                else {
                  if ("asap" !== t)
                    throw new W.InvalidArgument("Invalid event config");
                  var n = a(e, X, function () {
                    for (var e = arguments.length, t = new Array(e); e--; )
                      t[e] = arguments[e];
                    n.subscribers.forEach(function (e) {
                      w(function () {
                        e.apply(null, t);
                      });
                    });
                  });
                }
              });
            }
          }
          function vt(e, t) {
            return (p(t).from({ prototype: e }), t);
          }
          function bt(e, t) {
            return (
              !(e.filter || e.algorithm || e.or) &&
              (t ? e.justLimit : !e.replayFilter)
            );
          }
          function wt(e, t) {
            e.filter = it(e.filter, t);
          }
          function _t(e, t, n) {
            var r = e.replayFilter;
            ((e.replayFilter = r
              ? function () {
                  return it(r(), t());
                }
              : t),
              (e.justLimit = n && !r));
          }
          function kt(e, t) {
            if (e.isPrimKey) return t.primaryKey;
            var n = t.getIndexByKeyPath(e.index);
            if (!n)
              throw new W.Schema(
                "KeyPath " +
                  e.index +
                  " on object store " +
                  t.name +
                  " is not indexed",
              );
            return n;
          }
          function xt(e, t, n) {
            var r = kt(e, t.schema);
            return t.openCursor({
              trans: n,
              values: !e.keysOnly,
              reverse: "prev" === e.dir,
              unique: !!e.unique,
              query: { index: r, range: e.range },
            });
          }
          function Et(e, t, n, r) {
            var i = e.replayFilter ? it(e.filter, e.replayFilter()) : e.filter;
            if (e.or) {
              var o = {},
                s = function (e, n, r) {
                  var s, a;
                  (i &&
                    !i(
                      n,
                      r,
                      function (e) {
                        return n.stop(e);
                      },
                      function (e) {
                        return n.fail(e);
                      },
                    )) ||
                    ("[object ArrayBuffer]" == (a = "" + (s = n.primaryKey)) &&
                      (a = "" + new Uint8Array(s)),
                    l(o, a) || ((o[a] = !0), t(e, n, r)));
                };
              return Promise.all([
                e.or._iterate(s, n),
                St(xt(e, r, n), e.algorithm, s, !e.keysOnly && e.valueMapper),
              ]);
            }
            return St(
              xt(e, r, n),
              it(e.algorithm, i),
              t,
              !e.keysOnly && e.valueMapper,
            );
          }
          function St(e, t, n, r) {
            var i = Me(
              r
                ? function (e, t, i) {
                    return n(r(e), t, i);
                  }
                : n,
            );
            return e.then(function (e) {
              if (e)
                return e.start(function () {
                  var n = function () {
                    return e.continue();
                  };
                  ((t &&
                    !t(
                      e,
                      function (e) {
                        return (n = e);
                      },
                      function (t) {
                        (e.stop(t), (n = Y));
                      },
                      function (t) {
                        (e.fail(t), (n = Y));
                      },
                    )) ||
                    i(e.value, e, function (e) {
                      return (n = e);
                    }),
                    n());
                });
            });
          }
          var jt =
            ((Tt.prototype._read = function (e, t) {
              var n = this._ctx;
              return n.error
                ? n.table._trans(null, Xe.bind(null, n.error))
                : n.table._trans("readonly", e).then(t);
            }),
            (Tt.prototype._write = function (e) {
              var t = this._ctx;
              return t.error
                ? t.table._trans(null, Xe.bind(null, t.error))
                : t.table._trans("readwrite", e, "locked");
            }),
            (Tt.prototype._addAlgorithm = function (e) {
              var t = this._ctx;
              t.algorithm = it(t.algorithm, e);
            }),
            (Tt.prototype._iterate = function (e, t) {
              return Et(this._ctx, e, t, this._ctx.table.core);
            }),
            (Tt.prototype.clone = function (e) {
              var t = Object.create(this.constructor.prototype),
                n = Object.create(this._ctx);
              return (e && a(n, e), (t._ctx = n), t);
            }),
            (Tt.prototype.raw = function () {
              return ((this._ctx.valueMapper = null), this);
            }),
            (Tt.prototype.each = function (e) {
              var t = this._ctx;
              return this._read(function (n) {
                return Et(t, e, n, t.table.core);
              });
            }),
            (Tt.prototype.count = function (e) {
              var t = this;
              return this._read(function (e) {
                var n = t._ctx,
                  r = n.table.core;
                if (bt(n, !0))
                  return r
                    .count({
                      trans: e,
                      query: { index: kt(n, r.schema), range: n.range },
                    })
                    .then(function (e) {
                      return Math.min(e, n.limit);
                    });
                var i = 0;
                return Et(
                  n,
                  function () {
                    return (++i, !1);
                  },
                  e,
                  r,
                ).then(function () {
                  return i;
                });
              }).then(e);
            }),
            (Tt.prototype.sortBy = function (e, t) {
              var n = e.split(".").reverse(),
                r = n[0],
                i = n.length - 1;
              function o(e, t) {
                return t ? o(e[n[t]], t - 1) : e[r];
              }
              var s = "next" === this._ctx.dir ? 1 : -1;
              function a(e, t) {
                return ct(o(e, i), o(t, i)) * s;
              }
              return this.toArray(function (e) {
                return e.sort(a);
              }).then(t);
            }),
            (Tt.prototype.toArray = function (e) {
              var t = this;
              return this._read(function (e) {
                var n = t._ctx;
                if ("next" === n.dir && bt(n, !0) && 0 < n.limit) {
                  var r = n.valueMapper,
                    i = kt(n, n.table.core.schema);
                  return n.table.core
                    .query({
                      trans: e,
                      limit: n.limit,
                      values: !0,
                      query: { index: i, range: n.range },
                    })
                    .then(function (e) {
                      return ((e = e.result), r ? e.map(r) : e);
                    });
                }
                var o = [];
                return Et(
                  n,
                  function (e) {
                    return o.push(e);
                  },
                  e,
                  n.table.core,
                ).then(function () {
                  return o;
                });
              }, e);
            }),
            (Tt.prototype.offset = function (e) {
              var t = this._ctx;
              return (
                e <= 0 ||
                  ((t.offset += e),
                  bt(t)
                    ? _t(t, function () {
                        var t = e;
                        return function (e, n) {
                          return (
                            0 === t ||
                            (1 === t
                              ? --t
                              : n(function () {
                                  (e.advance(t), (t = 0));
                                }),
                            !1)
                          );
                        };
                      })
                    : _t(t, function () {
                        var t = e;
                        return function () {
                          return --t < 0;
                        };
                      })),
                this
              );
            }),
            (Tt.prototype.limit = function (e) {
              return (
                (this._ctx.limit = Math.min(this._ctx.limit, e)),
                _t(
                  this._ctx,
                  function () {
                    var t = e;
                    return function (e, n, r) {
                      return (--t <= 0 && n(r), 0 <= t);
                    };
                  },
                  !0,
                ),
                this
              );
            }),
            (Tt.prototype.until = function (e, t) {
              return (
                wt(this._ctx, function (n, r, i) {
                  return !e(n.value) || (r(i), t);
                }),
                this
              );
            }),
            (Tt.prototype.first = function (e) {
              return this.limit(1)
                .toArray(function (e) {
                  return e[0];
                })
                .then(e);
            }),
            (Tt.prototype.last = function (e) {
              return this.reverse().first(e);
            }),
            (Tt.prototype.filter = function (e) {
              var t;
              return (
                wt(this._ctx, function (t) {
                  return e(t.value);
                }),
                ((t = this._ctx).isMatch = it(t.isMatch, e)),
                this
              );
            }),
            (Tt.prototype.and = function (e) {
              return this.filter(e);
            }),
            (Tt.prototype.or = function (e) {
              return new this.db.WhereClause(this._ctx.table, e, this);
            }),
            (Tt.prototype.reverse = function () {
              return (
                (this._ctx.dir = "prev" === this._ctx.dir ? "next" : "prev"),
                this._ondirectionchange &&
                  this._ondirectionchange(this._ctx.dir),
                this
              );
            }),
            (Tt.prototype.desc = function () {
              return this.reverse();
            }),
            (Tt.prototype.eachKey = function (e) {
              var t = this._ctx;
              return (
                (t.keysOnly = !t.isMatch),
                this.each(function (t, n) {
                  e(n.key, n);
                })
              );
            }),
            (Tt.prototype.eachUniqueKey = function (e) {
              return ((this._ctx.unique = "unique"), this.eachKey(e));
            }),
            (Tt.prototype.eachPrimaryKey = function (e) {
              var t = this._ctx;
              return (
                (t.keysOnly = !t.isMatch),
                this.each(function (t, n) {
                  e(n.primaryKey, n);
                })
              );
            }),
            (Tt.prototype.keys = function (e) {
              var t = this._ctx;
              t.keysOnly = !t.isMatch;
              var n = [];
              return this.each(function (e, t) {
                n.push(t.key);
              })
                .then(function () {
                  return n;
                })
                .then(e);
            }),
            (Tt.prototype.primaryKeys = function (e) {
              var t = this._ctx;
              if ("next" === t.dir && bt(t, !0) && 0 < t.limit)
                return this._read(function (e) {
                  var n = kt(t, t.table.core.schema);
                  return t.table.core.query({
                    trans: e,
                    values: !1,
                    limit: t.limit,
                    query: { index: n, range: t.range },
                  });
                })
                  .then(function (e) {
                    return e.result;
                  })
                  .then(e);
              t.keysOnly = !t.isMatch;
              var n = [];
              return this.each(function (e, t) {
                n.push(t.primaryKey);
              })
                .then(function () {
                  return n;
                })
                .then(e);
            }),
            (Tt.prototype.uniqueKeys = function (e) {
              return ((this._ctx.unique = "unique"), this.keys(e));
            }),
            (Tt.prototype.firstKey = function (e) {
              return this.limit(1)
                .keys(function (e) {
                  return e[0];
                })
                .then(e);
            }),
            (Tt.prototype.lastKey = function (e) {
              return this.reverse().firstKey(e);
            }),
            (Tt.prototype.distinct = function () {
              var e;
              if (
                !(e =
                  (e = this._ctx).index && e.table.schema.idxByName[e.index]) ||
                !e.multi
              )
                return this;
              var t = {};
              return (
                wt(this._ctx, function (e) {
                  var n = e.primaryKey.toString();
                  return ((e = l(t, n)), (t[n] = !0), !e);
                }),
                this
              );
            }),
            (Tt.prototype.modify = function (e) {
              var t = this,
                n = this._ctx;
              return this._write(function (r) {
                var i,
                  s =
                    "function" == typeof e
                      ? e
                      : function (t) {
                          return pt(t, e);
                        },
                  a = n.table.core,
                  c = (i = a.schema.primaryKey).outbound,
                  u = i.extractKey,
                  l = 200;
                function d(e, t) {
                  var n = t.failures;
                  ((t = t.numFailures), (f += e - t));
                  for (var r = 0, i = o(n); r < i.length; r++) {
                    var s = i[r];
                    h.push(n[s]);
                  }
                }
                (i = t.db._options.modifyChunkSize) &&
                  (l = "object" == typeof i ? i[a.name] || i["*"] || 200 : i);
                var h = [],
                  f = 0,
                  p = [],
                  m = e === Ct;
                return t
                  .clone()
                  .primaryKeys()
                  .then(function (t) {
                    var i = bt(n) &&
                      n.limit === 1 / 0 &&
                      ("function" != typeof e || m) && {
                        index: n.index,
                        range: n.range,
                      };
                    return (function o(h) {
                      var f = Math.min(l, t.length - h),
                        p = t.slice(h, h + f);
                      return (
                        m
                          ? Promise.resolve([])
                          : a.getMany({ trans: r, keys: p, cache: "immutable" })
                      ).then(function (g) {
                        var y = [],
                          v = [],
                          b = c ? [] : null,
                          w = m ? p : [];
                        if (!m)
                          for (var _ = 0; _ < f; ++_) {
                            var k = g[_],
                              x = { value: O(k), primKey: t[h + _] };
                            !1 !== s.call(x, x.value, x) &&
                              (null == x.value
                                ? w.push(t[h + _])
                                : c || 0 === ct(u(k), u(x.value))
                                  ? (v.push(x.value), c && b.push(t[h + _]))
                                  : (w.push(t[h + _]), y.push(x.value)));
                          }
                        return Promise.resolve(
                          0 < y.length &&
                            a
                              .mutate({ trans: r, type: "add", values: y })
                              .then(function (e) {
                                for (var t in e.failures)
                                  w.splice(parseInt(t), 1);
                                d(y.length, e);
                              }),
                        )
                          .then(function () {
                            return (
                              (0 < v.length || (i && "object" == typeof e)) &&
                              a
                                .mutate({
                                  trans: r,
                                  type: "put",
                                  keys: b,
                                  values: v,
                                  criteria: i,
                                  changeSpec: "function" != typeof e && e,
                                  isAdditionalChunk: 0 < h,
                                })
                                .then(function (e) {
                                  return d(v.length, e);
                                })
                            );
                          })
                          .then(function () {
                            return (
                              (0 < w.length || (i && m)) &&
                              a
                                .mutate({
                                  trans: r,
                                  type: "delete",
                                  keys: w,
                                  criteria: i,
                                  isAdditionalChunk: 0 < h,
                                })
                                .then(function (e) {
                                  return dt(n.table, w, e);
                                })
                                .then(function (e) {
                                  return d(w.length, e);
                                })
                            );
                          })
                          .then(function () {
                            return t.length > h + f && o(h + l);
                          });
                      });
                    })(0).then(function () {
                      if (0 < h.length)
                        throw new K(
                          "Error modifying one or more objects",
                          h,
                          f,
                          p,
                        );
                      return t.length;
                    });
                  });
              });
            }),
            (Tt.prototype.delete = function () {
              var e = this._ctx,
                t = e.range;
              return !bt(e) ||
                e.table.schema.yProps ||
                (!e.isPrimKey && 3 !== t.type)
                ? this.modify(Ct)
                : this._write(function (n) {
                    var r = e.table.core.schema.primaryKey,
                      i = t;
                    return e.table.core
                      .count({ trans: n, query: { index: r, range: i } })
                      .then(function (t) {
                        return e.table.core
                          .mutate({ trans: n, type: "deleteRange", range: i })
                          .then(function (e) {
                            var n = e.failures;
                            if ((e = e.numFailures))
                              throw new K(
                                "Could not delete some values",
                                Object.keys(n).map(function (e) {
                                  return n[e];
                                }),
                                t - e,
                              );
                            return t - e;
                          });
                      });
                  });
            }),
            Tt);
          function Tt() {}
          var Ct = function (e, t) {
            return (t.value = null);
          };
          function Ot(e, t) {
            return e < t ? -1 : e === t ? 0 : 1;
          }
          function It(e, t) {
            return t < e ? -1 : e === t ? 0 : 1;
          }
          function Pt(e, t, n) {
            return (
              ((e = e instanceof Ft ? new e.Collection(e) : e)._ctx.error =
                new (n || TypeError)(t)),
              e
            );
          }
          function At(e) {
            return new e.Collection(e, function () {
              return Dt("");
            }).limit(0);
          }
          function Mt(e, t, n, r) {
            var i,
              o,
              s,
              a,
              c,
              u,
              l,
              d = n.length;
            if (
              !n.every(function (e) {
                return "string" == typeof e;
              })
            )
              return Pt(e, Ze);
            function h(e) {
              ((i =
                "next" === e
                  ? function (e) {
                      return e.toUpperCase();
                    }
                  : function (e) {
                      return e.toLowerCase();
                    }),
                (o =
                  "next" === e
                    ? function (e) {
                        return e.toLowerCase();
                      }
                    : function (e) {
                        return e.toUpperCase();
                      }),
                (s = "next" === e ? Ot : It));
              var t = n
                .map(function (e) {
                  return { lower: o(e), upper: i(e) };
                })
                .sort(function (e, t) {
                  return s(e.lower, t.lower);
                });
              ((a = t.map(function (e) {
                return e.upper;
              })),
                (c = t.map(function (e) {
                  return e.lower;
                })),
                (l = "next" === (u = e) ? "" : r));
            }
            (h("next"),
              ((e = new e.Collection(e, function () {
                return Rt(a[0], c[d - 1] + r);
              }))._ondirectionchange = function (e) {
                h(e);
              }));
            var f = 0;
            return (
              e._addAlgorithm(function (e, n, r) {
                var i = e.key;
                if ("string" != typeof i) return !1;
                var h = o(i);
                if (t(h, c, f)) return !0;
                for (var p = null, m = f; m < d; ++m) {
                  var g = (function (e, t, n, r, i, o) {
                    for (
                      var s = Math.min(e.length, r.length), a = -1, c = 0;
                      c < s;
                      ++c
                    ) {
                      var u = t[c];
                      if (u !== r[c])
                        return i(e[c], n[c]) < 0
                          ? e.substr(0, c) + n[c] + n.substr(c + 1)
                          : i(e[c], r[c]) < 0
                            ? e.substr(0, c) + r[c] + n.substr(c + 1)
                            : 0 <= a
                              ? e.substr(0, a) + t[a] + n.substr(a + 1)
                              : null;
                      i(e[c], u) < 0 && (a = c);
                    }
                    return s < r.length && "next" === o
                      ? e + n.substr(e.length)
                      : s < e.length && "prev" === o
                        ? e.substr(0, n.length)
                        : a < 0
                          ? null
                          : e.substr(0, a) + r[a] + n.substr(a + 1);
                  })(i, h, a[m], c[m], s, u);
                  null === g && null === p
                    ? (f = m + 1)
                    : (null === p || 0 < s(p, g)) && (p = g);
                }
                return (
                  n(
                    null !== p
                      ? function () {
                          e.continue(p + l);
                        }
                      : r,
                  ),
                  !1
                );
              }),
              e
            );
          }
          function Rt(e, t, n, r) {
            return { type: 2, lower: e, upper: t, lowerOpen: n, upperOpen: r };
          }
          function Dt(e) {
            return { type: 1, lower: e, upper: e };
          }
          var Ft =
            (Object.defineProperty(Nt.prototype, "Collection", {
              get: function () {
                return this._ctx.table.db.Collection;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (Nt.prototype.between = function (e, t, n, r) {
              ((n = !1 !== n), (r = !0 === r));
              try {
                return 0 < this._cmp(e, t) ||
                  (0 === this._cmp(e, t) && (n || r) && (!n || !r))
                  ? At(this)
                  : new this.Collection(this, function () {
                      return Rt(e, t, !n, !r);
                    });
              } catch (e) {
                return Pt(this, Je);
              }
            }),
            (Nt.prototype.equals = function (e) {
              return null == e
                ? Pt(this, Je)
                : new this.Collection(this, function () {
                    return Dt(e);
                  });
            }),
            (Nt.prototype.above = function (e) {
              return null == e
                ? Pt(this, Je)
                : new this.Collection(this, function () {
                    return Rt(e, void 0, !0);
                  });
            }),
            (Nt.prototype.aboveOrEqual = function (e) {
              return null == e
                ? Pt(this, Je)
                : new this.Collection(this, function () {
                    return Rt(e, void 0, !1);
                  });
            }),
            (Nt.prototype.below = function (e) {
              return null == e
                ? Pt(this, Je)
                : new this.Collection(this, function () {
                    return Rt(void 0, e, !1, !0);
                  });
            }),
            (Nt.prototype.belowOrEqual = function (e) {
              return null == e
                ? Pt(this, Je)
                : new this.Collection(this, function () {
                    return Rt(void 0, e);
                  });
            }),
            (Nt.prototype.startsWith = function (e) {
              return "string" != typeof e
                ? Pt(this, Ze)
                : this.between(e, e + Qe, !0, !0);
            }),
            (Nt.prototype.startsWithIgnoreCase = function (e) {
              return "" === e
                ? this.startsWith(e)
                : Mt(
                    this,
                    function (e, t) {
                      return 0 === e.indexOf(t[0]);
                    },
                    [e],
                    Qe,
                  );
            }),
            (Nt.prototype.equalsIgnoreCase = function (e) {
              return Mt(
                this,
                function (e, t) {
                  return e === t[0];
                },
                [e],
                "",
              );
            }),
            (Nt.prototype.anyOfIgnoreCase = function () {
              var e = F.apply(D, arguments);
              return 0 === e.length
                ? At(this)
                : Mt(
                    this,
                    function (e, t) {
                      return -1 !== t.indexOf(e);
                    },
                    e,
                    "",
                  );
            }),
            (Nt.prototype.startsWithAnyOfIgnoreCase = function () {
              var e = F.apply(D, arguments);
              return 0 === e.length
                ? At(this)
                : Mt(
                    this,
                    function (e, t) {
                      return t.some(function (t) {
                        return 0 === e.indexOf(t);
                      });
                    },
                    e,
                    Qe,
                  );
            }),
            (Nt.prototype.anyOf = function () {
              var e = this,
                t = F.apply(D, arguments),
                n = this._cmp;
              try {
                t.sort(n);
              } catch (r) {
                return Pt(this, Je);
              }
              if (0 === t.length) return At(this);
              var r = new this.Collection(this, function () {
                return Rt(t[0], t[t.length - 1]);
              });
              r._ondirectionchange = function (r) {
                ((n = "next" === r ? e._ascending : e._descending), t.sort(n));
              };
              var i = 0;
              return (
                r._addAlgorithm(function (e, r, o) {
                  for (var s = e.key; 0 < n(s, t[i]); )
                    if (++i === t.length) return (r(o), !1);
                  return (
                    0 === n(s, t[i]) ||
                    (r(function () {
                      e.continue(t[i]);
                    }),
                    !1)
                  );
                }),
                r
              );
            }),
            (Nt.prototype.notEqual = function (e) {
              return this.inAnyRange(
                [
                  [-1 / 0, e],
                  [e, this.db._maxKey],
                ],
                { includeLowers: !1, includeUppers: !1 },
              );
            }),
            (Nt.prototype.noneOf = function () {
              var e = F.apply(D, arguments);
              if (0 === e.length) return new this.Collection(this);
              try {
                e.sort(this._ascending);
              } catch (e) {
                return Pt(this, Je);
              }
              var t = e.reduce(function (e, t) {
                return e ? e.concat([[e[e.length - 1][1], t]]) : [[-1 / 0, t]];
              }, null);
              return (
                t.push([e[e.length - 1], this.db._maxKey]),
                this.inAnyRange(t, { includeLowers: !1, includeUppers: !1 })
              );
            }),
            (Nt.prototype.inAnyRange = function (e, t) {
              var n = this,
                r = this._cmp,
                i = this._ascending,
                o = this._descending,
                s = this._min,
                a = this._max;
              if (0 === e.length) return At(this);
              if (
                !e.every(function (e) {
                  return (
                    void 0 !== e[0] && void 0 !== e[1] && i(e[0], e[1]) <= 0
                  );
                })
              )
                return Pt(
                  this,
                  "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",
                  W.InvalidArgument,
                );
              var c,
                u = !t || !1 !== t.includeLowers,
                l = t && !0 === t.includeUppers,
                d = i;
              function h(e, t) {
                return d(e[0], t[0]);
              }
              try {
                (c = e.reduce(function (e, t) {
                  for (var n = 0, i = e.length; n < i; ++n) {
                    var o = e[n];
                    if (r(t[0], o[1]) < 0 && 0 < r(t[1], o[0])) {
                      ((o[0] = s(o[0], t[0])), (o[1] = a(o[1], t[1])));
                      break;
                    }
                  }
                  return (n === i && e.push(t), e);
                }, [])).sort(h);
              } catch (e) {
                return Pt(this, Je);
              }
              var f = 0,
                p = l
                  ? function (e) {
                      return 0 < i(e, c[f][1]);
                    }
                  : function (e) {
                      return 0 <= i(e, c[f][1]);
                    },
                m = u
                  ? function (e) {
                      return 0 < o(e, c[f][0]);
                    }
                  : function (e) {
                      return 0 <= o(e, c[f][0]);
                    },
                g = p;
              return (
                ((e = new this.Collection(this, function () {
                  return Rt(c[0][0], c[c.length - 1][1], !u, !l);
                }))._ondirectionchange = function (e) {
                  ((d = "next" === e ? ((g = p), i) : ((g = m), o)), c.sort(h));
                }),
                e._addAlgorithm(function (e, t, r) {
                  for (var o, s = e.key; g(s); )
                    if (++f === c.length) return (t(r), !1);
                  return (
                    (!p((o = s)) && !m(o)) ||
                    (0 === n._cmp(s, c[f][1]) ||
                      0 === n._cmp(s, c[f][0]) ||
                      t(function () {
                        d === i ? e.continue(c[f][0]) : e.continue(c[f][1]);
                      }),
                    !1)
                  );
                }),
                e
              );
            }),
            (Nt.prototype.startsWithAnyOf = function () {
              var e = F.apply(D, arguments);
              return e.every(function (e) {
                return "string" == typeof e;
              })
                ? 0 === e.length
                  ? At(this)
                  : this.inAnyRange(
                      e.map(function (e) {
                        return [e, e + Qe];
                      }),
                    )
                : Pt(this, "startsWithAnyOf() only works with strings");
            }),
            Nt);
          function Nt() {}
          function $t(e) {
            return Me(function (t) {
              return (Lt(t), e(t.target.error), !1);
            });
          }
          function Lt(e) {
            (e.stopPropagation && e.stopPropagation(),
              e.preventDefault && e.preventDefault());
          }
          var qt = "storagemutated",
            Bt = "x-storagemutated-1",
            Kt = yt(null, qt),
            Ut =
              ((zt.prototype._lock = function () {
                return (
                  b(!ye.global),
                  ++this._reculock,
                  1 !== this._reculock || ye.global || (ye.lockOwnerFor = this),
                  this
                );
              }),
              (zt.prototype._unlock = function () {
                if ((b(!ye.global), 0 == --this._reculock))
                  for (
                    ye.global || (ye.lockOwnerFor = null);
                    0 < this._blockedFuncs.length && !this._locked();
                  ) {
                    var e = this._blockedFuncs.shift();
                    try {
                      He(e[1], e[0]);
                    } catch (e) {}
                  }
                return this;
              }),
              (zt.prototype._locked = function () {
                return this._reculock && ye.lockOwnerFor !== this;
              }),
              (zt.prototype.create = function (e) {
                var t = this;
                if (!this.mode) return this;
                var n = this.db.idbdb,
                  r = this.db._state.dbOpenError;
                if ((b(!this.idbtrans), !e && !n))
                  switch (r && r.name) {
                    case "DatabaseClosedError":
                      throw new W.DatabaseClosed(r);
                    case "MissingAPIError":
                      throw new W.MissingAPI(r.message, r);
                    default:
                      throw new W.OpenFailed(r);
                  }
                if (!this.active) throw new W.TransactionInactive();
                return (
                  b(null === this._completion._state),
                  ((e = this.idbtrans =
                    e ||
                    (this.db.core || n).transaction(
                      this.storeNames,
                      this.mode,
                      { durability: this.chromeTransactionDurability },
                    )).onerror = Me(function (n) {
                    (Lt(n), t._reject(e.error));
                  })),
                  (e.onabort = Me(function (n) {
                    (Lt(n),
                      t.active && t._reject(new W.Abort(e.error)),
                      (t.active = !1),
                      t.on("abort").fire(n));
                  })),
                  (e.oncomplete = Me(function () {
                    ((t.active = !1),
                      t._resolve(),
                      "mutatedParts" in e &&
                        Kt.storagemutated.fire(e.mutatedParts));
                  })),
                  this
                );
              }),
              (zt.prototype._promise = function (e, t, n) {
                var r = this;
                if ("readwrite" === e && "readwrite" !== this.mode)
                  return Xe(new W.ReadOnly("Transaction is readonly"));
                if (!this.active) return Xe(new W.TransactionInactive());
                if (this._locked())
                  return new _e(function (i, o) {
                    r._blockedFuncs.push([
                      function () {
                        r._promise(e, t, n).then(i, o);
                      },
                      ye,
                    ]);
                  });
                if (n)
                  return qe(function () {
                    var e = new _e(function (e, n) {
                      r._lock();
                      var i = t(e, n, r);
                      i && i.then && i.then(e, n);
                    });
                    return (
                      e.finally(function () {
                        return r._unlock();
                      }),
                      (e._lib = !0),
                      e
                    );
                  });
                var i = new _e(function (e, n) {
                  var i = t(e, n, r);
                  i && i.then && i.then(e, n);
                });
                return ((i._lib = !0), i);
              }),
              (zt.prototype._root = function () {
                return this.parent ? this.parent._root() : this;
              }),
              (zt.prototype.waitFor = function (e) {
                var t,
                  n = this._root(),
                  r = _e.resolve(e);
                n._waitingFor
                  ? (n._waitingFor = n._waitingFor.then(function () {
                      return r;
                    }))
                  : ((n._waitingFor = r),
                    (n._waitingQueue = []),
                    (t = n.idbtrans.objectStore(n.storeNames[0])),
                    (function e() {
                      for (++n._spinCount; n._waitingQueue.length; )
                        n._waitingQueue.shift()();
                      n._waitingFor && (t.get(-1 / 0).onsuccess = e);
                    })());
                var i = n._waitingFor;
                return new _e(function (e, t) {
                  r.then(
                    function (t) {
                      return n._waitingQueue.push(Me(e.bind(null, t)));
                    },
                    function (e) {
                      return n._waitingQueue.push(Me(t.bind(null, e)));
                    },
                  ).finally(function () {
                    n._waitingFor === i && (n._waitingFor = null);
                  });
                });
              }),
              (zt.prototype.abort = function () {
                this.active &&
                  ((this.active = !1),
                  this.idbtrans && this.idbtrans.abort(),
                  this._reject(new W.Abort()));
              }),
              (zt.prototype.table = function (e) {
                var t = this._memoizedTables || (this._memoizedTables = {});
                if (l(t, e)) return t[e];
                var n = this.schema[e];
                if (!n)
                  throw new W.NotFound(
                    "Table " + e + " not part of transaction",
                  );
                return (
                  ((n = new this.db.Table(e, n, this)).core =
                    this.db.core.table(e)),
                  (t[e] = n)
                );
              }),
              zt);
          function zt() {}
          function Vt(e, t, n, r, i, o, s, a) {
            return {
              name: e,
              keyPath: t,
              unique: n,
              multi: r,
              auto: i,
              compound: o,
              src:
                (n && !s ? "&" : "") + (r ? "*" : "") + (i ? "++" : "") + Wt(t),
              type: a,
            };
          }
          function Wt(e) {
            return "string" == typeof e
              ? e
              : e
                ? "[" + [].join.call(e, "+") + "]"
                : "";
          }
          function Ht(e, t, n) {
            return {
              name: e,
              primKey: t,
              indexes: n,
              mappedClass: null,
              idxByName:
                ((r = function (e) {
                  return [e.name, e];
                }),
                n.reduce(function (e, t, n) {
                  return ((n = r(t)) && (e[n[0]] = n[1]), e);
                }, {})),
            };
            var r;
          }
          var Gt = function (e) {
            try {
              return (
                e.only([[]]),
                (Gt = function () {
                  return [[]];
                }),
                [[]]
              );
            } catch (e) {
              return (
                (Gt = function () {
                  return Qe;
                }),
                Qe
              );
            }
          };
          function Yt(e) {
            return null == e
              ? function () {}
              : "string" == typeof e
                ? 1 === (t = e).split(".").length
                  ? function (e) {
                      return e[t];
                    }
                  : function (e) {
                      return _(e, t);
                    }
                : function (t) {
                    return _(t, e);
                  };
            var t;
          }
          function Xt(e) {
            return [].slice.call(e);
          }
          var Qt = 0;
          function Jt(e) {
            return null == e
              ? ":id"
              : "string" == typeof e
                ? e
                : "[".concat(e.join("+"), "]");
          }
          function Zt(e, t, n) {
            function r(e) {
              if (3 === e.type) return null;
              if (4 === e.type)
                throw new Error("Cannot convert never type to IDBKeyRange");
              var n = e.lower,
                r = e.upper,
                i = e.lowerOpen;
              return (
                (e = e.upperOpen),
                void 0 === n
                  ? void 0 === r
                    ? null
                    : t.upperBound(r, !!e)
                  : void 0 === r
                    ? t.lowerBound(n, !!i)
                    : t.bound(n, r, !!i, !!e)
              );
            }
            var i,
              o,
              a,
              c =
                ((o = n),
                (a = Xt((i = e).objectStoreNames)),
                {
                  schema: {
                    name: i.name,
                    tables: a
                      .map(function (e) {
                        return o.objectStore(e);
                      })
                      .map(function (e) {
                        var t = e.keyPath,
                          n = e.autoIncrement,
                          r = s(t),
                          i = {};
                        return (
                          (n = {
                            name: e.name,
                            primaryKey: {
                              name: null,
                              isPrimaryKey: !0,
                              outbound: null == t,
                              compound: r,
                              keyPath: t,
                              autoIncrement: n,
                              unique: !0,
                              extractKey: Yt(t),
                            },
                            indexes: Xt(e.indexNames)
                              .map(function (t) {
                                return e.index(t);
                              })
                              .map(function (e) {
                                var t = e.name,
                                  n = e.unique,
                                  r = e.multiEntry;
                                return (
                                  (e = e.keyPath),
                                  (r = {
                                    name: t,
                                    compound: s(e),
                                    keyPath: e,
                                    unique: n,
                                    multiEntry: r,
                                    extractKey: Yt(e),
                                  }),
                                  (i[Jt(e)] = r)
                                );
                              }),
                            getIndexByKeyPath: function (e) {
                              return i[Jt(e)];
                            },
                          }),
                          (i[":id"] = n.primaryKey),
                          null != t && (i[Jt(t)] = n.primaryKey),
                          n
                        );
                      }),
                  },
                  hasGetAll:
                    0 < a.length &&
                    "getAll" in o.objectStore(a[0]) &&
                    !(
                      "undefined" != typeof navigator &&
                      /Safari/.test(navigator.userAgent) &&
                      !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
                      [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] <
                        604
                    ),
                }),
              u = ((n = c.schema), c.hasGetAll),
              l =
                ((c = n.tables.map(function (e) {
                  var t,
                    n = e.name;
                  return {
                    name: n,
                    schema: e,
                    mutate: function (e) {
                      var t = e.trans,
                        i = e.type,
                        o = e.keys,
                        s = e.values,
                        a = e.range;
                      return new Promise(function (e, c) {
                        e = Me(e);
                        var u = t.objectStore(n),
                          l = null == u.keyPath,
                          d = "put" === i || "add" === i;
                        if (!d && "delete" !== i && "deleteRange" !== i)
                          throw new Error("Invalid operation type: " + i);
                        var h,
                          f = (o || s || { length: 1 }).length;
                        if (o && s && o.length !== s.length)
                          throw new Error(
                            "Given keys array must have same length as given values array.",
                          );
                        if (0 === f)
                          return e({
                            numFailures: 0,
                            failures: {},
                            results: [],
                            lastResult: void 0,
                          });
                        function p(e) {
                          (++y, Lt(e));
                        }
                        var m = [],
                          g = [],
                          y = 0;
                        if ("deleteRange" === i) {
                          if (4 === a.type)
                            return e({
                              numFailures: y,
                              failures: g,
                              results: [],
                              lastResult: void 0,
                            });
                          3 === a.type
                            ? m.push((h = u.clear()))
                            : m.push((h = u.delete(r(a))));
                        } else {
                          var v = (l = d
                              ? l
                                ? [s, o]
                                : [s, null]
                              : [o, null])[0],
                            b = l[1];
                          if (d)
                            for (var w = 0; w < f; ++w)
                              (m.push(
                                (h =
                                  b && void 0 !== b[w]
                                    ? u[i](v[w], b[w])
                                    : u[i](v[w])),
                              ),
                                (h.onerror = p));
                          else
                            for (w = 0; w < f; ++w)
                              (m.push((h = u[i](v[w]))), (h.onerror = p));
                        }
                        function _(t) {
                          ((t = t.target.result),
                            m.forEach(function (e, t) {
                              return null != e.error && (g[t] = e.error);
                            }),
                            e({
                              numFailures: y,
                              failures: g,
                              results:
                                "delete" === i
                                  ? o
                                  : m.map(function (e) {
                                      return e.result;
                                    }),
                              lastResult: t,
                            }));
                        }
                        ((h.onerror = function (e) {
                          (p(e), _(e));
                        }),
                          (h.onsuccess = _));
                      });
                    },
                    getMany: function (e) {
                      var t = e.trans,
                        r = e.keys;
                      return new Promise(function (e, i) {
                        e = Me(e);
                        for (
                          var o,
                            s = t.objectStore(n),
                            a = r.length,
                            c = new Array(a),
                            u = 0,
                            l = 0,
                            d = function (t) {
                              ((t = t.target),
                                (c[t._pos] = t.result),
                                ++l === u && e(c));
                            },
                            h = $t(i),
                            f = 0;
                          f < a;
                          ++f
                        )
                          null != r[f] &&
                            (((o = s.get(r[f]))._pos = f),
                            (o.onsuccess = d),
                            (o.onerror = h),
                            ++u);
                        0 === u && e(c);
                      });
                    },
                    get: function (e) {
                      var t = e.trans,
                        r = e.key;
                      return new Promise(function (e, i) {
                        e = Me(e);
                        var o = t.objectStore(n).get(r);
                        ((o.onsuccess = function (t) {
                          return e(t.target.result);
                        }),
                          (o.onerror = $t(i)));
                      });
                    },
                    query:
                      ((t = u),
                      function (e) {
                        return new Promise(function (i, o) {
                          i = Me(i);
                          var s,
                            a,
                            c,
                            u = e.trans,
                            l = e.values,
                            d = e.limit,
                            h = e.query,
                            f = d === 1 / 0 ? void 0 : d,
                            p = h.index;
                          if (
                            ((h = h.range),
                            (u = u.objectStore(n)),
                            (p = p.isPrimaryKey ? u : u.index(p.name)),
                            (h = r(h)),
                            0 === d)
                          )
                            return i({ result: [] });
                          t
                            ? (((f = l
                                ? p.getAll(h, f)
                                : p.getAllKeys(h, f)).onsuccess = function (e) {
                                return i({ result: e.target.result });
                              }),
                              (f.onerror = $t(o)))
                            : ((s = 0),
                              (a =
                                !l && "openKeyCursor" in p
                                  ? p.openKeyCursor(h)
                                  : p.openCursor(h)),
                              (c = []),
                              (a.onsuccess = function (e) {
                                var t = a.result;
                                return t
                                  ? (c.push(l ? t.value : t.primaryKey),
                                    ++s === d
                                      ? i({ result: c })
                                      : void t.continue())
                                  : i({ result: c });
                              }),
                              (a.onerror = $t(o)));
                        });
                      }),
                    openCursor: function (e) {
                      var t = e.trans,
                        i = e.values,
                        o = e.query,
                        s = e.reverse,
                        a = e.unique;
                      return new Promise(function (e, c) {
                        e = Me(e);
                        var u = o.index,
                          l = o.range,
                          d = t.objectStore(n),
                          h =
                            ((d = u.isPrimaryKey ? d : d.index(u.name)),
                            (u = s
                              ? a
                                ? "prevunique"
                                : "prev"
                              : a
                                ? "nextunique"
                                : "next"),
                            !i && "openKeyCursor" in d
                              ? d.openKeyCursor(r(l), u)
                              : d.openCursor(r(l), u));
                        ((h.onerror = $t(c)),
                          (h.onsuccess = Me(function (n) {
                            var r,
                              i,
                              o,
                              s,
                              a = h.result;
                            a
                              ? ((a.___id = ++Qt),
                                (a.done = !1),
                                (r = a.continue.bind(a)),
                                (i = (i = a.continuePrimaryKey) && i.bind(a)),
                                (o = a.advance.bind(a)),
                                (s = function () {
                                  throw new Error("Cursor not stopped");
                                }),
                                (a.trans = t),
                                (a.stop =
                                  a.continue =
                                  a.continuePrimaryKey =
                                  a.advance =
                                    function () {
                                      throw new Error("Cursor not started");
                                    }),
                                (a.fail = Me(c)),
                                (a.next = function () {
                                  var e = this,
                                    t = 1;
                                  return this.start(function () {
                                    return t-- ? e.continue() : e.stop();
                                  }).then(function () {
                                    return e;
                                  });
                                }),
                                (a.start = function (e) {
                                  function t() {
                                    if (h.result)
                                      try {
                                        e();
                                      } catch (e) {
                                        a.fail(e);
                                      }
                                    else
                                      ((a.done = !0),
                                        (a.start = function () {
                                          throw new Error(
                                            "Cursor behind last entry",
                                          );
                                        }),
                                        a.stop());
                                  }
                                  var n = new Promise(function (e, t) {
                                    ((e = Me(e)),
                                      (h.onerror = $t(t)),
                                      (a.fail = t),
                                      (a.stop = function (t) {
                                        ((a.stop =
                                          a.continue =
                                          a.continuePrimaryKey =
                                          a.advance =
                                            s),
                                          e(t));
                                      }));
                                  });
                                  return (
                                    (h.onsuccess = Me(function (e) {
                                      ((h.onsuccess = t), t());
                                    })),
                                    (a.continue = r),
                                    (a.continuePrimaryKey = i),
                                    (a.advance = o),
                                    t(),
                                    n
                                  );
                                }),
                                e(a))
                              : e(null);
                          }, c)));
                      });
                    },
                    count: function (e) {
                      var t = e.query,
                        i = e.trans,
                        o = t.index,
                        s = t.range;
                      return new Promise(function (e, t) {
                        var a = i.objectStore(n),
                          c = o.isPrimaryKey ? a : a.index(o.name);
                        (((c = (a = r(s)) ? c.count(a) : c.count()).onsuccess =
                          Me(function (t) {
                            return e(t.target.result);
                          })),
                          (c.onerror = $t(t)));
                      });
                    },
                  };
                })),
                {});
            return (
              c.forEach(function (e) {
                return (l[e.name] = e);
              }),
              {
                stack: "dbcore",
                transaction: e.transaction.bind(e),
                table: function (e) {
                  if (!l[e])
                    throw new Error("Table '".concat(e, "' not found"));
                  return l[e];
                },
                MIN_KEY: -1 / 0,
                MAX_KEY: Gt(t),
                schema: n,
              }
            );
          }
          function en(e, n) {
            var r = n.db;
            ((n = (function (e, n, r, i) {
              var o = r.IDBKeyRange;
              return (
                r.indexedDB,
                {
                  dbcore:
                    ((i = Zt(n, o, i)),
                    e.dbcore.reduce(function (e, n) {
                      return ((n = n.create), t(t({}, e), n(e)));
                    }, i)),
                }
              );
            })(e._middlewares, r, e._deps, n)),
              (e.core = n.dbcore),
              e.tables.forEach(function (t) {
                var n = t.name;
                e.core.schema.tables.some(function (e) {
                  return e.name === n;
                }) &&
                  ((t.core = e.core.table(n)),
                  e[n] instanceof e.Table && (e[n].core = t.core));
              }));
          }
          function tn(e, t, n, r) {
            n.forEach(function (n) {
              var i = r[n];
              t.forEach(function (t) {
                var r = (function e(t, n) {
                  return m(t, n) || ((t = c(t)) && e(t, n));
                })(t, n);
                (!r || ("value" in r && void 0 === r.value)) &&
                  (t === e.Transaction.prototype || t instanceof e.Transaction
                    ? f(t, n, {
                        get: function () {
                          return this.table(n);
                        },
                        set: function (e) {
                          h(this, n, {
                            value: e,
                            writable: !0,
                            configurable: !0,
                            enumerable: !0,
                          });
                        },
                      })
                    : (t[n] = new e.Table(n, i)));
              });
            });
          }
          function nn(e, t) {
            t.forEach(function (t) {
              for (var n in t) t[n] instanceof e.Table && delete t[n];
            });
          }
          function rn(e, t) {
            return e._cfg.version - t._cfg.version;
          }
          function on(e, t) {
            var n,
              r = { del: [], add: [], change: [] };
            for (n in e) t[n] || r.del.push(n);
            for (n in t) {
              var i = e[n],
                o = t[n];
              if (i) {
                var s = {
                  name: n,
                  def: o,
                  recreate: !1,
                  del: [],
                  add: [],
                  change: [],
                };
                if (
                  "" + (i.primKey.keyPath || "") !=
                    "" + (o.primKey.keyPath || "") ||
                  i.primKey.auto !== o.primKey.auto
                )
                  ((s.recreate = !0), r.change.push(s));
                else {
                  var a = i.idxByName,
                    c = o.idxByName,
                    u = void 0;
                  for (u in a) c[u] || s.del.push(u);
                  for (u in c) {
                    var l = a[u],
                      d = c[u];
                    l ? l.src !== d.src && s.change.push(d) : s.add.push(d);
                  }
                  (0 < s.del.length ||
                    0 < s.add.length ||
                    0 < s.change.length) &&
                    r.change.push(s);
                }
              } else r.add.push([n, o]);
            }
            return r;
          }
          function sn(e, t, n, r) {
            var i = e.db.createObjectStore(
              t,
              n.keyPath
                ? { keyPath: n.keyPath, autoIncrement: n.auto }
                : { autoIncrement: n.auto },
            );
            return (
              r.forEach(function (e) {
                return cn(i, e);
              }),
              i
            );
          }
          function an(e, t) {
            o(e).forEach(function (n) {
              t.db.objectStoreNames.contains(n) ||
                (ie && console.debug("Dexie: Creating missing table", n),
                sn(t, n, e[n].primKey, e[n].indexes));
            });
          }
          function cn(e, t) {
            e.createIndex(t.name, t.keyPath, {
              unique: t.unique,
              multiEntry: t.multi,
            });
          }
          function un(e, t, n) {
            var r = {};
            return (
              y(t.objectStoreNames, 0).forEach(function (e) {
                for (
                  var t = n.objectStore(e),
                    i = Vt(
                      Wt((a = t.keyPath)),
                      a || "",
                      !0,
                      !1,
                      !!t.autoIncrement,
                      a && "string" != typeof a,
                      !0,
                    ),
                    o = [],
                    s = 0;
                  s < t.indexNames.length;
                  ++s
                ) {
                  var a = (c = t.index(t.indexNames[s])).keyPath,
                    c = Vt(
                      c.name,
                      a,
                      !!c.unique,
                      !!c.multiEntry,
                      !1,
                      a && "string" != typeof a,
                      !1,
                    );
                  o.push(c);
                }
                r[e] = Ht(e, i, o);
              }),
              r
            );
          }
          function ln(e, t, n) {
            for (var r = n.db.objectStoreNames, o = 0; o < r.length; ++o) {
              var s = r[o],
                a = n.objectStore(s);
              e._hasGetAll = "getAll" in a;
              for (var c = 0; c < a.indexNames.length; ++c) {
                var u = a.indexNames[c],
                  l = a.index(u).keyPath,
                  d = "string" == typeof l ? l : "[" + y(l).join("+") + "]";
                !t[s] ||
                  ((l = t[s].idxByName[d]) &&
                    ((l.name = u),
                    delete t[s].idxByName[d],
                    (t[s].idxByName[u] = l)));
              }
            }
            "undefined" != typeof navigator &&
              /Safari/.test(navigator.userAgent) &&
              !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
              i.WorkerGlobalScope &&
              i instanceof i.WorkerGlobalScope &&
              [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604 &&
              (e._hasGetAll = !1);
          }
          function dn(e) {
            return e.split(",").map(function (e, t) {
              var n =
                  null === (r = (i = e.split(":"))[1]) || void 0 === r
                    ? void 0
                    : r.trim(),
                r = (e = i[0].trim()).replace(/([&*]|\+\+)/g, ""),
                i = /^\[/.test(r) ? r.match(/^\[(.*)\]$/)[1].split("+") : r;
              return Vt(
                r,
                i || null,
                /\&/.test(e),
                /\*/.test(e),
                /\+\+/.test(e),
                s(i),
                0 === t,
                n,
              );
            });
          }
          var hn =
            ((fn.prototype._createTableSchema = Ht),
            (fn.prototype._parseIndexSyntax = dn),
            (fn.prototype._parseStoresSpec = function (e, t) {
              var n = this;
              o(e).forEach(function (r) {
                if (null !== e[r]) {
                  var i = n._parseIndexSyntax(e[r]),
                    o = i.shift();
                  if (!o)
                    throw new W.Schema(
                      "Invalid schema for table " + r + ": " + e[r],
                    );
                  if (((o.unique = !0), o.multi))
                    throw new W.Schema("Primary key cannot be multiEntry*");
                  (i.forEach(function (e) {
                    if (e.auto)
                      throw new W.Schema(
                        "Only primary key can be marked as autoIncrement (++)",
                      );
                    if (!e.keyPath)
                      throw new W.Schema(
                        "Index must have a name and cannot be an empty string",
                      );
                  }),
                    (i = n._createTableSchema(r, o, i)),
                    (t[r] = i));
                }
              });
            }),
            (fn.prototype.stores = function (e) {
              var t = this.db;
              ((this._cfg.storesSource = this._cfg.storesSource
                ? a(this._cfg.storesSource, e)
                : e),
                (e = t._versions));
              var n = {},
                r = {};
              return (
                e.forEach(function (e) {
                  (a(n, e._cfg.storesSource),
                    (r = e._cfg.dbschema = {}),
                    e._parseStoresSpec(n, r));
                }),
                (t._dbSchema = r),
                nn(t, [t._allTables, t, t.Transaction.prototype]),
                tn(
                  t,
                  [t._allTables, t, t.Transaction.prototype, this._cfg.tables],
                  o(r),
                  r,
                ),
                (t._storeNames = o(r)),
                this
              );
            }),
            (fn.prototype.upgrade = function (e) {
              return (
                (this._cfg.contentUpgrade = re(
                  this._cfg.contentUpgrade || Y,
                  e,
                )),
                this
              );
            }),
            fn);
          function fn() {}
          function pn(e, t) {
            var n = e._dbNamesDB;
            return (
              n ||
                (n = e._dbNamesDB =
                  new Qn(tt, { addons: [], indexedDB: e, IDBKeyRange: t }))
                  .version(1)
                  .stores({ dbnames: "name" }),
              n.table("dbnames")
            );
          }
          function mn(e) {
            return e && "function" == typeof e.databases;
          }
          function gn(e) {
            return qe(function () {
              return ((ye.letThrough = !0), e());
            });
          }
          function yn(e) {
            return !("from" in e);
          }
          var vn = function (e, t) {
            if (!this) {
              var n = new vn();
              return (e && "d" in e && a(n, e), n);
            }
            a(
              this,
              arguments.length
                ? { d: 1, from: e, to: 1 < arguments.length ? t : e }
                : { d: 0 },
            );
          };
          function bn(e, t, n) {
            var r = ct(t, n);
            if (!isNaN(r)) {
              if (0 < r) throw RangeError();
              if (yn(e)) return a(e, { from: t, to: n, d: 1 });
              var i = e.l;
              if (((r = e.r), ct(n, e.from) < 0))
                return (
                  i
                    ? bn(i, t, n)
                    : (e.l = { from: t, to: n, d: 1, l: null, r: null }),
                  xn(e)
                );
              if (0 < ct(t, e.to))
                return (
                  r
                    ? bn(r, t, n)
                    : (e.r = { from: t, to: n, d: 1, l: null, r: null }),
                  xn(e)
                );
              (ct(t, e.from) < 0 &&
                ((e.from = t), (e.l = null), (e.d = r ? r.d + 1 : 1)),
                0 < ct(n, e.to) &&
                  ((e.to = n), (e.r = null), (e.d = e.l ? e.l.d + 1 : 1)),
                (n = !e.r),
                i && !e.l && wn(e, i),
                r && n && wn(e, r));
            }
          }
          function wn(e, t) {
            yn(t) ||
              (function e(t, n) {
                var r = n.from,
                  i = n.to,
                  o = n.l;
                ((n = n.r), bn(t, r, i), o && e(t, o), n && e(t, n));
              })(e, t);
          }
          function _n(e, t) {
            var n = kn(t),
              r = n.next();
            if (r.done) return !1;
            for (
              var i = r.value, o = kn(e), s = o.next(i.from), a = s.value;
              !r.done && !s.done;
            ) {
              if (ct(a.from, i.to) <= 0 && 0 <= ct(a.to, i.from)) return !0;
              ct(i.from, a.from) < 0
                ? (i = (r = n.next(a.from)).value)
                : (a = (s = o.next(i.from)).value);
            }
            return !1;
          }
          function kn(e) {
            var t = yn(e) ? null : { s: 0, n: e };
            return {
              next: function (e) {
                for (var n = 0 < arguments.length; t; )
                  switch (t.s) {
                    case 0:
                      if (((t.s = 1), n))
                        for (; t.n.l && ct(e, t.n.from) < 0; )
                          t = { up: t, n: t.n.l, s: 1 };
                      else for (; t.n.l; ) t = { up: t, n: t.n.l, s: 1 };
                    case 1:
                      if (((t.s = 2), !n || ct(e, t.n.to) <= 0))
                        return { value: t.n, done: !1 };
                    case 2:
                      if (t.n.r) {
                        ((t.s = 3), (t = { up: t, n: t.n.r, s: 0 }));
                        continue;
                      }
                    case 3:
                      t = t.up;
                  }
                return { done: !0 };
              },
            };
          }
          function xn(e) {
            var n,
              r,
              i =
                ((null === (n = e.r) || void 0 === n ? void 0 : n.d) || 0) -
                ((null === (r = e.l) || void 0 === r ? void 0 : r.d) || 0),
              o = 1 < i ? "r" : i < -1 ? "l" : "";
            (o &&
              ((n = "r" == o ? "l" : "r"),
              (r = t({}, e)),
              (i = e[o]),
              (e.from = i.from),
              (e.to = i.to),
              (e[o] = i[o]),
              (r[o] = i[n]),
              ((e[n] = r).d = En(r))),
              (e.d = En(e)));
          }
          function En(e) {
            var t = e.r;
            return (
              (e = e.l),
              (t ? (e ? Math.max(t.d, e.d) : t.d) : e ? e.d : 0) + 1
            );
          }
          function Sn(e, t) {
            return (
              o(t).forEach(function (n) {
                e[n]
                  ? wn(e[n], t[n])
                  : (e[n] = (function e(t) {
                      var n,
                        r,
                        i = {};
                      for (n in t)
                        l(t, n) &&
                          ((r = t[n]),
                          (i[n] =
                            !r || "object" != typeof r || T.has(r.constructor)
                              ? r
                              : e(r)));
                      return i;
                    })(t[n]));
              }),
              e
            );
          }
          function jn(e, t) {
            return (
              e.all ||
              t.all ||
              Object.keys(e).some(function (n) {
                return t[n] && _n(t[n], e[n]);
              })
            );
          }
          d(
            vn.prototype,
            ((($ = {
              add: function (e) {
                return (wn(this, e), this);
              },
              addKey: function (e) {
                return (bn(this, e, e), this);
              },
              addKeys: function (e) {
                var t = this;
                return (
                  e.forEach(function (e) {
                    return bn(t, e, e);
                  }),
                  this
                );
              },
              hasKey: function (e) {
                var t = kn(this).next(e).value;
                return t && ct(t.from, e) <= 0 && 0 <= ct(t.to, e);
              },
            })[A] = function () {
              return kn(this);
            }),
            $),
          );
          var Tn = {},
            Cn = {},
            On = !1;
          function In(e) {
            (Sn(Cn, e),
              On ||
                ((On = !0),
                setTimeout(function () {
                  ((On = !1), Pn(Cn, !(Cn = {})));
                }, 0)));
          }
          function Pn(e, t) {
            void 0 === t && (t = !1);
            var n = new Set();
            if (e.all)
              for (var r = 0, i = Object.values(Tn); r < i.length; r++)
                An((s = i[r]), e, n, t);
            else
              for (var o in e) {
                var s,
                  a = /^idb\:\/\/(.*)\/(.*)\//.exec(o);
                a &&
                  ((o = a[1]),
                  (a = a[2]),
                  (s = Tn["idb://".concat(o, "/").concat(a)]) &&
                    An(s, e, n, t));
              }
            n.forEach(function (e) {
              return e();
            });
          }
          function An(e, t, n, r) {
            for (
              var i = [], o = 0, s = Object.entries(e.queries.query);
              o < s.length;
              o++
            ) {
              for (
                var a = s[o], c = a[0], u = [], l = 0, d = a[1];
                l < d.length;
                l++
              ) {
                var h = d[l];
                jn(t, h.obsSet)
                  ? h.subscribers.forEach(function (e) {
                      return n.add(e);
                    })
                  : r && u.push(h);
              }
              r && i.push([c, u]);
            }
            if (r)
              for (var f = 0, p = i; f < p.length; f++) {
                var m = p[f];
                ((c = m[0]), (u = m[1]), (e.queries.query[c] = u));
              }
          }
          function Mn(e) {
            var t = e._state,
              n = e._deps.indexedDB;
            if (t.isBeingOpened || e.idbdb)
              return t.dbReadyPromise.then(function () {
                return t.dbOpenError ? Xe(t.dbOpenError) : e;
              });
            ((t.isBeingOpened = !0),
              (t.dbOpenError = null),
              (t.openComplete = !1));
            var r = t.openCanceller,
              i = Math.round(10 * e.verno),
              s = !1;
            function a() {
              if (t.openCanceller !== r)
                throw new W.DatabaseClosed("db.open() was cancelled");
            }
            var c,
              u = t.dbReadyResolve,
              l = null,
              d = !1;
            return _e
              .race([
                r,
                ("undefined" == typeof navigator
                  ? _e.resolve()
                  : !navigator.userAgentData &&
                      /Safari\//.test(navigator.userAgent) &&
                      !/Chrom(e|ium)\//.test(navigator.userAgent) &&
                      indexedDB.databases
                    ? new Promise(function (e) {
                        function t() {
                          return indexedDB.databases().finally(e);
                        }
                        ((c = setInterval(t, 100)), t());
                      }).finally(function () {
                        return clearInterval(c);
                      })
                    : Promise.resolve()
                ).then(function r() {
                  return new _e(function (c, u) {
                    if ((a(), !n)) throw new W.MissingAPI();
                    var h = e.name,
                      f = t.autoSchema || !i ? n.open(h) : n.open(h, i);
                    if (!f) throw new W.MissingAPI();
                    ((f.onerror = $t(u)),
                      (f.onblocked = Me(e._fireOnBlocked)),
                      (f.onupgradeneeded = Me(function (r) {
                        var i;
                        ((l = f.transaction),
                          t.autoSchema && !e._options.allowEmptyDB
                            ? ((f.onerror = Lt),
                              l.abort(),
                              f.result.close(),
                              ((i = n.deleteDatabase(h)).onsuccess = i.onerror =
                                Me(function () {
                                  u(
                                    new W.NoSuchDatabase(
                                      "Database ".concat(h, " doesnt exist"),
                                    ),
                                  );
                                })))
                            : ((l.onerror = $t(u)),
                              (r =
                                r.oldVersion > Math.pow(2, 62)
                                  ? 0
                                  : r.oldVersion),
                              (d = r < 1),
                              (e.idbdb = f.result),
                              s &&
                                (function (e, t) {
                                  (an(e._dbSchema, t),
                                    t.db.version % 10 != 0 ||
                                      t.objectStoreNames.contains("$meta") ||
                                      t.db
                                        .createObjectStore("$meta")
                                        .add(
                                          Math.ceil(t.db.version / 10 - 1),
                                          "version",
                                        ));
                                  var n = un(0, e.idbdb, t);
                                  ln(e, e._dbSchema, t);
                                  for (
                                    var r = 0, i = on(n, e._dbSchema).change;
                                    r < i.length;
                                    r++
                                  ) {
                                    var o = (function (e) {
                                      if (e.change.length || e.recreate)
                                        return (
                                          console.warn(
                                            "Unable to patch indexes of table ".concat(
                                              e.name,
                                              " because it has changes on the type of index or primary key.",
                                            ),
                                          ),
                                          { value: void 0 }
                                        );
                                      var n = t.objectStore(e.name);
                                      e.add.forEach(function (t) {
                                        (ie &&
                                          console.debug(
                                            "Dexie upgrade patch: Creating missing index "
                                              .concat(e.name, ".")
                                              .concat(t.src),
                                          ),
                                          cn(n, t));
                                      });
                                    })(i[r]);
                                    if ("object" == typeof o) return o.value;
                                  }
                                })(e, l),
                              (function (e, t, n, r) {
                                var i = e._dbSchema;
                                n.objectStoreNames.contains("$meta") &&
                                  !i.$meta &&
                                  ((i.$meta = Ht("$meta", dn("")[0], [])),
                                  e._storeNames.push("$meta"));
                                var s = e._createTransaction(
                                  "readwrite",
                                  e._storeNames,
                                  i,
                                );
                                (s.create(n), s._completion.catch(r));
                                var a = s._reject.bind(s),
                                  c = ye.transless || ye;
                                qe(function () {
                                  return (
                                    (ye.trans = s),
                                    (ye.transless = c),
                                    0 !== t
                                      ? (en(e, n),
                                        (u = t),
                                        ((r = s).storeNames.includes("$meta")
                                          ? r
                                              .table("$meta")
                                              .get("version")
                                              .then(function (e) {
                                                return null != e ? e : u;
                                              })
                                          : _e.resolve(u)
                                        )
                                          .then(function (t) {
                                            return (
                                              (i = t),
                                              (a = s),
                                              (c = n),
                                              (u = []),
                                              (t = (r = e)._versions),
                                              (l = r._dbSchema =
                                                un(0, r.idbdb, c)),
                                              0 !==
                                              (t = t.filter(function (e) {
                                                return e._cfg.version >= i;
                                              })).length
                                                ? (t.forEach(function (e) {
                                                    (u.push(function () {
                                                      var t = l,
                                                        n = e._cfg.dbschema;
                                                      (ln(r, t, c),
                                                        ln(r, n, c),
                                                        (l = r._dbSchema = n));
                                                      var s = on(t, n);
                                                      (s.add.forEach(
                                                        function (e) {
                                                          sn(
                                                            c,
                                                            e[0],
                                                            e[1].primKey,
                                                            e[1].indexes,
                                                          );
                                                        },
                                                      ),
                                                        s.change.forEach(
                                                          function (e) {
                                                            if (e.recreate)
                                                              throw new W.Upgrade(
                                                                "Not yet support for changing primary key",
                                                              );
                                                            var t =
                                                              c.objectStore(
                                                                e.name,
                                                              );
                                                            (e.add.forEach(
                                                              function (e) {
                                                                return cn(t, e);
                                                              },
                                                            ),
                                                              e.change.forEach(
                                                                function (e) {
                                                                  (t.deleteIndex(
                                                                    e.name,
                                                                  ),
                                                                    cn(t, e));
                                                                },
                                                              ),
                                                              e.del.forEach(
                                                                function (e) {
                                                                  return t.deleteIndex(
                                                                    e,
                                                                  );
                                                                },
                                                              ));
                                                          },
                                                        ));
                                                      var u =
                                                        e._cfg.contentUpgrade;
                                                      if (
                                                        u &&
                                                        e._cfg.version > i
                                                      ) {
                                                        (en(r, c),
                                                          (a._memoizedTables =
                                                            {}));
                                                        var d = x(n);
                                                        (s.del.forEach(
                                                          function (e) {
                                                            d[e] = t[e];
                                                          },
                                                        ),
                                                          nn(r, [
                                                            r.Transaction
                                                              .prototype,
                                                          ]),
                                                          tn(
                                                            r,
                                                            [
                                                              r.Transaction
                                                                .prototype,
                                                            ],
                                                            o(d),
                                                            d,
                                                          ),
                                                          (a.schema = d));
                                                        var h,
                                                          f = N(u);
                                                        return (
                                                          f && Be(),
                                                          (s = _e.follow(
                                                            function () {
                                                              var e;
                                                              (h = u(a)) &&
                                                                f &&
                                                                ((e = Ke.bind(
                                                                  null,
                                                                  null,
                                                                )),
                                                                h.then(e, e));
                                                            },
                                                          )),
                                                          h &&
                                                          "function" ==
                                                            typeof h.then
                                                            ? _e.resolve(h)
                                                            : s.then(
                                                                function () {
                                                                  return h;
                                                                },
                                                              )
                                                        );
                                                      }
                                                    }),
                                                      u.push(function (t) {
                                                        var n,
                                                          i,
                                                          o = e._cfg.dbschema;
                                                        ((n = o),
                                                          (i = t),
                                                          [].slice
                                                            .call(
                                                              i.db
                                                                .objectStoreNames,
                                                            )
                                                            .forEach(
                                                              function (e) {
                                                                return (
                                                                  null ==
                                                                    n[e] &&
                                                                  i.db.deleteObjectStore(
                                                                    e,
                                                                  )
                                                                );
                                                              },
                                                            ),
                                                          nn(r, [
                                                            r.Transaction
                                                              .prototype,
                                                          ]),
                                                          tn(
                                                            r,
                                                            [
                                                              r.Transaction
                                                                .prototype,
                                                            ],
                                                            r._storeNames,
                                                            r._dbSchema,
                                                          ),
                                                          (a.schema =
                                                            r._dbSchema));
                                                      }),
                                                      u.push(function (t) {
                                                        r.idbdb.objectStoreNames.contains(
                                                          "$meta",
                                                        ) &&
                                                          (Math.ceil(
                                                            r.idbdb.version /
                                                              10,
                                                          ) === e._cfg.version
                                                            ? (r.idbdb.deleteObjectStore(
                                                                "$meta",
                                                              ),
                                                              delete r._dbSchema
                                                                .$meta,
                                                              (r._storeNames =
                                                                r._storeNames.filter(
                                                                  function (e) {
                                                                    return (
                                                                      "$meta" !==
                                                                      e
                                                                    );
                                                                  },
                                                                )))
                                                            : t
                                                                .objectStore(
                                                                  "$meta",
                                                                )
                                                                .put(
                                                                  e._cfg
                                                                    .version,
                                                                  "version",
                                                                ));
                                                      }));
                                                  }),
                                                  (function e() {
                                                    return u.length
                                                      ? _e
                                                          .resolve(
                                                            u.shift()(
                                                              a.idbtrans,
                                                            ),
                                                          )
                                                          .then(e)
                                                      : _e.resolve();
                                                  })().then(function () {
                                                    an(l, c);
                                                  }))
                                                : _e.resolve()
                                            );
                                            var r, i, a, c, u, l;
                                          })
                                          .catch(a))
                                      : (o(i).forEach(function (e) {
                                          sn(n, e, i[e].primKey, i[e].indexes);
                                        }),
                                        en(e, n),
                                        void _e
                                          .follow(function () {
                                            return e.on.populate.fire(s);
                                          })
                                          .catch(a))
                                  );
                                  var r, u;
                                });
                              })(e, r / 10, l, u)));
                      }, u)),
                      (f.onsuccess = Me(function () {
                        l = null;
                        var n,
                          a,
                          u,
                          p,
                          m,
                          g = (e.idbdb = f.result),
                          v = y(g.objectStoreNames);
                        if (0 < v.length)
                          try {
                            var b = g.transaction(
                              1 === (p = v).length ? p[0] : p,
                              "readonly",
                            );
                            if (t.autoSchema)
                              ((a = g),
                                (u = b),
                                ((n = e).verno = a.version / 10),
                                (u = n._dbSchema = un(0, a, u)),
                                (n._storeNames = y(a.objectStoreNames, 0)),
                                tn(n, [n._allTables], o(u), u));
                            else if (
                              (ln(e, e._dbSchema, b),
                              ((m = on(un(0, (m = e).idbdb, b), m._dbSchema))
                                .add.length ||
                                m.change.some(function (e) {
                                  return e.add.length || e.change.length;
                                })) &&
                                !s)
                            )
                              return (
                                console.warn(
                                  "Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.",
                                ),
                                g.close(),
                                (i = g.version + 1),
                                (s = !0),
                                c(r())
                              );
                            en(e, b);
                          } catch (n) {}
                        (et.push(e),
                          (g.onversionchange = Me(function (n) {
                            ((t.vcFired = !0), e.on("versionchange").fire(n));
                          })),
                          (g.onclose = Me(function () {
                            e.close({ disableAutoOpen: !1 });
                          })),
                          d &&
                            ((m = e._deps),
                            (b = h),
                            (g = m.indexedDB),
                            (m = m.IDBKeyRange),
                            mn(g) ||
                              b === tt ||
                              pn(g, m).put({ name: b }).catch(Y)),
                          c());
                      }, u)));
                  }).catch(function (e) {
                    switch (null == e ? void 0 : e.name) {
                      case "UnknownError":
                        if (0 < t.PR1398_maxLoop)
                          return (
                            t.PR1398_maxLoop--,
                            console.warn(
                              "Dexie: Workaround for Chrome UnknownError on open()",
                            ),
                            r()
                          );
                        break;
                      case "VersionError":
                        if (0 < i) return ((i = 0), r());
                    }
                    return _e.reject(e);
                  });
                }),
              ])
              .then(function () {
                return (
                  a(),
                  (t.onReadyBeingFired = []),
                  _e
                    .resolve(
                      gn(function () {
                        return e.on.ready.fire(e.vip);
                      }),
                    )
                    .then(function n() {
                      if (0 < t.onReadyBeingFired.length) {
                        var r = t.onReadyBeingFired.reduce(re, Y);
                        return (
                          (t.onReadyBeingFired = []),
                          _e
                            .resolve(
                              gn(function () {
                                return r(e.vip);
                              }),
                            )
                            .then(n)
                        );
                      }
                    })
                );
              })
              .finally(function () {
                t.openCanceller === r &&
                  ((t.onReadyBeingFired = null), (t.isBeingOpened = !1));
              })
              .catch(function (n) {
                t.dbOpenError = n;
                try {
                  l && l.abort();
                } catch (n) {}
                return (r === t.openCanceller && e._close(), Xe(n));
              })
              .finally(function () {
                ((t.openComplete = !0), u());
              })
              .then(function () {
                var t;
                return (
                  d &&
                    ((t = {}),
                    e.tables.forEach(function (n) {
                      (n.schema.indexes.forEach(function (r) {
                        r.name &&
                          (t[
                            "idb://"
                              .concat(e.name, "/")
                              .concat(n.name, "/")
                              .concat(r.name)
                          ] = new vn(-1 / 0, [[[]]]));
                      }),
                        (t["idb://".concat(e.name, "/").concat(n.name, "/")] =
                          t[
                            "idb://"
                              .concat(e.name, "/")
                              .concat(n.name, "/:dels")
                          ] =
                            new vn(-1 / 0, [[[]]])));
                    }),
                    Kt(qt).fire(t),
                    Pn(t, !0)),
                  e
                );
              });
          }
          function Rn(e) {
            function t(t) {
              return e.next(t);
            }
            var n = i(t),
              r = i(function (t) {
                return e.throw(t);
              });
            function i(e) {
              return function (t) {
                var i = e(t);
                return (
                  (t = i.value),
                  i.done
                    ? t
                    : t && "function" == typeof t.then
                      ? t.then(n, r)
                      : s(t)
                        ? Promise.all(t).then(n, r)
                        : n(t)
                );
              };
            }
            return i(t)();
          }
          function Dn(e, t, n) {
            for (var r = s(e) ? e.slice() : [e], i = 0; i < n; ++i) r.push(t);
            return r;
          }
          var Fn = {
            stack: "dbcore",
            name: "VirtualIndexMiddleware",
            level: 1,
            create: function (e) {
              return t(t({}, e), {
                table: function (n) {
                  var r = e.table(n),
                    i = r.schema,
                    o = {},
                    s = [];
                  function a(e, n, r) {
                    var i = Jt(e),
                      c = (o[i] = o[i] || []),
                      u = null == e ? 0 : "string" == typeof e ? 1 : e.length,
                      l = 0 < n;
                    return (
                      (l = t(t({}, r), {
                        name: l
                          ? "".concat(i, "(virtual-from:").concat(r.name, ")")
                          : r.name,
                        lowLevelIndex: r,
                        isVirtual: l,
                        keyTail: n,
                        keyLength: u,
                        extractKey: Yt(e),
                        unique: !l && r.unique,
                      })),
                      c.push(l),
                      l.isPrimaryKey || s.push(l),
                      1 < u && a(2 === u ? e[0] : e.slice(0, u - 1), n + 1, r),
                      c.sort(function (e, t) {
                        return e.keyTail - t.keyTail;
                      }),
                      l
                    );
                  }
                  ((n = a(i.primaryKey.keyPath, 0, i.primaryKey)),
                    (o[":id"] = [n]));
                  for (var c = 0, u = i.indexes; c < u.length; c++) {
                    var l = u[c];
                    a(l.keyPath, 0, l);
                  }
                  function d(n) {
                    var r,
                      i = n.query.index;
                    return i.isVirtual
                      ? t(t({}, n), {
                          query: {
                            index: i.lowLevelIndex,
                            range:
                              ((r = n.query.range),
                              (i = i.keyTail),
                              {
                                type: 1 === r.type ? 2 : r.type,
                                lower: Dn(
                                  r.lower,
                                  r.lowerOpen ? e.MAX_KEY : e.MIN_KEY,
                                  i,
                                ),
                                lowerOpen: !0,
                                upper: Dn(
                                  r.upper,
                                  r.upperOpen ? e.MIN_KEY : e.MAX_KEY,
                                  i,
                                ),
                                upperOpen: !0,
                              }),
                          },
                        })
                      : n;
                  }
                  return t(t({}, r), {
                    schema: t(t({}, i), {
                      primaryKey: n,
                      indexes: s,
                      getIndexByKeyPath: function (e) {
                        return (e = o[Jt(e)]) && e[0];
                      },
                    }),
                    count: function (e) {
                      return r.count(d(e));
                    },
                    query: function (e) {
                      return r.query(d(e));
                    },
                    openCursor: function (t) {
                      var n = t.query.index,
                        i = n.keyTail,
                        o = n.isVirtual,
                        s = n.keyLength;
                      return o
                        ? r.openCursor(d(t)).then(function (n) {
                            return (
                              n &&
                              (function (n) {
                                return Object.create(n, {
                                  continue: {
                                    value: function (r) {
                                      null != r
                                        ? n.continue(
                                            Dn(
                                              r,
                                              t.reverse ? e.MAX_KEY : e.MIN_KEY,
                                              i,
                                            ),
                                          )
                                        : t.unique
                                          ? n.continue(
                                              n.key
                                                .slice(0, s)
                                                .concat(
                                                  t.reverse
                                                    ? e.MIN_KEY
                                                    : e.MAX_KEY,
                                                  i,
                                                ),
                                            )
                                          : n.continue();
                                    },
                                  },
                                  continuePrimaryKey: {
                                    value: function (t, r) {
                                      n.continuePrimaryKey(
                                        Dn(t, e.MAX_KEY, i),
                                        r,
                                      );
                                    },
                                  },
                                  primaryKey: {
                                    get: function () {
                                      return n.primaryKey;
                                    },
                                  },
                                  key: {
                                    get: function () {
                                      var e = n.key;
                                      return 1 === s ? e[0] : e.slice(0, s);
                                    },
                                  },
                                  value: {
                                    get: function () {
                                      return n.value;
                                    },
                                  },
                                });
                              })(n)
                            );
                          })
                        : r.openCursor(t);
                    },
                  });
                },
              });
            },
          };
          function Nn(e, t, n, r) {
            return (
              (n = n || {}),
              (r = r || ""),
              o(e).forEach(function (i) {
                var o, s, a;
                l(t, i)
                  ? ((o = e[i]),
                    (s = t[i]),
                    "object" == typeof o && "object" == typeof s && o && s
                      ? (a = P(o)) !== P(s)
                        ? (n[r + i] = t[i])
                        : "Object" === a
                          ? Nn(o, s, n, r + i + ".")
                          : o !== s && (n[r + i] = t[i])
                      : o !== s && (n[r + i] = t[i]))
                  : (n[r + i] = void 0);
              }),
              o(t).forEach(function (i) {
                l(e, i) || (n[r + i] = t[i]);
              }),
              n
            );
          }
          function $n(e, t) {
            return "delete" === t.type
              ? t.keys
              : t.keys || t.values.map(e.extractKey);
          }
          var Ln = {
            stack: "dbcore",
            name: "HooksMiddleware",
            level: 2,
            create: function (e) {
              return t(t({}, e), {
                table: function (n) {
                  var i = e.table(n),
                    o = i.schema.primaryKey;
                  return t(t({}, i), {
                    mutate: function (e) {
                      var s = ye.trans,
                        a = s.table(n).hook,
                        c = a.deleting,
                        u = a.creating,
                        d = a.updating;
                      switch (e.type) {
                        case "add":
                          if (u.fire === Y) break;
                          return s._promise(
                            "readwrite",
                            function () {
                              return h(e);
                            },
                            !0,
                          );
                        case "put":
                          if (u.fire === Y && d.fire === Y) break;
                          return s._promise(
                            "readwrite",
                            function () {
                              return h(e);
                            },
                            !0,
                          );
                        case "delete":
                          if (c.fire === Y) break;
                          return s._promise(
                            "readwrite",
                            function () {
                              return h(e);
                            },
                            !0,
                          );
                        case "deleteRange":
                          if (c.fire === Y) break;
                          return s._promise(
                            "readwrite",
                            function () {
                              return (function e(n, r, s) {
                                return i
                                  .query({
                                    trans: n,
                                    values: !1,
                                    query: { index: o, range: r },
                                    limit: s,
                                  })
                                  .then(function (i) {
                                    var o = i.result;
                                    return h({
                                      type: "delete",
                                      keys: o,
                                      trans: n,
                                    }).then(function (i) {
                                      return 0 < i.numFailures
                                        ? Promise.reject(i.failures[0])
                                        : o.length < s
                                          ? {
                                              failures: [],
                                              numFailures: 0,
                                              lastResult: void 0,
                                            }
                                          : e(
                                              n,
                                              t(t({}, r), {
                                                lower: o[o.length - 1],
                                                lowerOpen: !0,
                                              }),
                                              s,
                                            );
                                    });
                                  });
                              })(e.trans, e.range, 1e4);
                            },
                            !0,
                          );
                      }
                      return i.mutate(e);
                      function h(e) {
                        var n,
                          s,
                          a,
                          h = ye.trans,
                          f = e.keys || $n(o, e);
                        if (!f) throw new Error("Keys missing");
                        return (
                          "delete" !==
                            (e =
                              "add" === e.type || "put" === e.type
                                ? t(t({}, e), { keys: f })
                                : t({}, e)).type &&
                            (e.values = r([], e.values, !0)),
                          e.keys && (e.keys = r([], e.keys, !0)),
                          (n = i),
                          (a = f),
                          ("add" === (s = e).type
                            ? Promise.resolve([])
                            : n.getMany({
                                trans: s.trans,
                                keys: a,
                                cache: "immutable",
                              })
                          ).then(function (t) {
                            var n = f.map(function (n, r) {
                              var i,
                                s,
                                a,
                                f = t[r],
                                p = { onerror: null, onsuccess: null };
                              return (
                                "delete" === e.type
                                  ? c.fire.call(p, n, f, h)
                                  : "add" === e.type || void 0 === f
                                    ? ((i = u.fire.call(p, n, e.values[r], h)),
                                      null == n &&
                                        null != i &&
                                        ((e.keys[r] = n = i),
                                        o.outbound ||
                                          k(e.values[r], o.keyPath, n)))
                                    : ((i = Nn(f, e.values[r])),
                                      (s = d.fire.call(p, i, n, f, h)) &&
                                        ((a = e.values[r]),
                                        Object.keys(s).forEach(function (e) {
                                          l(a, e)
                                            ? (a[e] = s[e])
                                            : k(a, e, s[e]);
                                        }))),
                                p
                              );
                            });
                            return i
                              .mutate(e)
                              .then(function (r) {
                                for (
                                  var i = r.failures,
                                    o = r.results,
                                    s = r.numFailures,
                                    a = ((r = r.lastResult), 0);
                                  a < f.length;
                                  ++a
                                ) {
                                  var c = (o || f)[a],
                                    u = n[a];
                                  null == c
                                    ? u.onerror && u.onerror(i[a])
                                    : u.onsuccess &&
                                      u.onsuccess(
                                        "put" === e.type && t[a]
                                          ? e.values[a]
                                          : c,
                                      );
                                }
                                return {
                                  failures: i,
                                  results: o,
                                  numFailures: s,
                                  lastResult: r,
                                };
                              })
                              .catch(function (e) {
                                return (
                                  n.forEach(function (t) {
                                    return t.onerror && t.onerror(e);
                                  }),
                                  Promise.reject(e)
                                );
                              });
                          })
                        );
                      }
                    },
                  });
                },
              });
            },
          };
          function qn(e, t, n) {
            try {
              if (!t) return null;
              if (t.keys.length < e.length) return null;
              for (
                var r = [], i = 0, o = 0;
                i < t.keys.length && o < e.length;
                ++i
              )
                0 === ct(t.keys[i], e[o]) &&
                  (r.push(n ? O(t.values[i]) : t.values[i]), ++o);
              return r.length === e.length ? r : null;
            } catch (e) {
              return null;
            }
          }
          var Bn = {
            stack: "dbcore",
            level: -1,
            create: function (e) {
              return {
                table: function (n) {
                  var r = e.table(n);
                  return t(t({}, r), {
                    getMany: function (e) {
                      if (!e.cache) return r.getMany(e);
                      var t = qn(e.keys, e.trans._cache, "clone" === e.cache);
                      return t
                        ? _e.resolve(t)
                        : r.getMany(e).then(function (t) {
                            return (
                              (e.trans._cache = {
                                keys: e.keys,
                                values: "clone" === e.cache ? O(t) : t,
                              }),
                              t
                            );
                          });
                    },
                    mutate: function (e) {
                      return (
                        "add" !== e.type && (e.trans._cache = null),
                        r.mutate(e)
                      );
                    },
                  });
                },
              };
            },
          };
          function Kn(e, t) {
            return (
              "readonly" === e.trans.mode &&
              !!e.subscr &&
              !e.trans.explicit &&
              "disabled" !== e.trans.db._options.cache &&
              !t.schema.primaryKey.outbound
            );
          }
          function Un(e, t) {
            switch (e) {
              case "query":
                return t.values && !t.unique;
              case "get":
              case "getMany":
              case "count":
              case "openCursor":
                return !1;
            }
          }
          var zn = {
            stack: "dbcore",
            level: 0,
            name: "Observability",
            create: function (e) {
              var n = e.schema.name,
                r = new vn(e.MIN_KEY, e.MAX_KEY);
              return t(t({}, e), {
                transaction: function (t, n, r) {
                  if (ye.subscr && "readonly" !== n)
                    throw new W.ReadOnly(
                      "Readwrite transaction in liveQuery context. Querier source: ".concat(
                        ye.querier,
                      ),
                    );
                  return e.transaction(t, n, r);
                },
                table: function (i) {
                  var a = e.table(i),
                    c = a.schema,
                    u = c.primaryKey,
                    l = c.indexes,
                    d = u.extractKey,
                    h = u.outbound,
                    f =
                      u.autoIncrement &&
                      l.filter(function (e) {
                        return e.compound && e.keyPath.includes(u.keyPath);
                      }),
                    p = t(t({}, a), {
                      mutate: function (t) {
                        function o(e) {
                          return (
                            (e = "idb://"
                              .concat(n, "/")
                              .concat(i, "/")
                              .concat(e)),
                            m[e] || (m[e] = new vn())
                          );
                        }
                        var l,
                          d,
                          h,
                          p = t.trans,
                          m = t.mutatedParts || (t.mutatedParts = {}),
                          g = o(""),
                          y = o(":dels"),
                          v = t.type,
                          b =
                            "deleteRange" === t.type
                              ? [t.range]
                              : "delete" === t.type
                                ? [t.keys]
                                : t.values.length < 50
                                  ? [
                                      $n(u, t).filter(function (e) {
                                        return e;
                                      }),
                                      t.values,
                                    ]
                                  : [],
                          w = b[0],
                          _ = b[1];
                        return (
                          (b = t.trans._cache),
                          s(w)
                            ? (g.addKeys(w),
                              (b =
                                "delete" === v || w.length === _.length
                                  ? qn(w, b)
                                  : null) || y.addKeys(w),
                              (b || _) &&
                                ((l = o),
                                (d = b),
                                (h = _),
                                c.indexes.forEach(function (e) {
                                  var t = l(e.name || "");
                                  function n(t) {
                                    return null != t ? e.extractKey(t) : null;
                                  }
                                  function r(n) {
                                    return e.multiEntry && s(n)
                                      ? n.forEach(function (e) {
                                          return t.addKey(e);
                                        })
                                      : t.addKey(n);
                                  }
                                  (d || h).forEach(function (e, t) {
                                    var i = d && n(d[t]);
                                    0 !== ct(i, (t = h && n(h[t]))) &&
                                      (null != i && r(i), null != t && r(t));
                                  });
                                })))
                            : w
                              ? ((_ = {
                                  from:
                                    null !== (_ = w.lower) && void 0 !== _
                                      ? _
                                      : e.MIN_KEY,
                                  to:
                                    null !== (_ = w.upper) && void 0 !== _
                                      ? _
                                      : e.MAX_KEY,
                                }),
                                y.add(_),
                                g.add(_))
                              : (g.add(r),
                                y.add(r),
                                c.indexes.forEach(function (e) {
                                  return o(e.name).add(r);
                                })),
                          a.mutate(t).then(function (e) {
                            return (
                              !w ||
                                ("add" !== t.type && "put" !== t.type) ||
                                (g.addKeys(e.results),
                                f &&
                                  f.forEach(function (n) {
                                    for (
                                      var r = t.values.map(function (e) {
                                          return n.extractKey(e);
                                        }),
                                        i = n.keyPath.findIndex(function (e) {
                                          return e === u.keyPath;
                                        }),
                                        s = 0,
                                        a = e.results.length;
                                      s < a;
                                      ++s
                                    )
                                      r[s][i] = e.results[s];
                                    o(n.name).addKeys(r);
                                  })),
                              (p.mutatedParts = Sn(p.mutatedParts || {}, m)),
                              e
                            );
                          })
                        );
                      },
                    }),
                    m =
                      ((l = function (t) {
                        t = (n = t.query).index;
                        var n = n.range;
                        return [
                          t,
                          new vn(
                            null !== (t = n.lower) && void 0 !== t
                              ? t
                              : e.MIN_KEY,
                            null !== (n = n.upper) && void 0 !== n
                              ? n
                              : e.MAX_KEY,
                          ),
                        ];
                      }),
                      {
                        get: function (e) {
                          return [u, new vn(e.key)];
                        },
                        getMany: function (e) {
                          return [u, new vn().addKeys(e.keys)];
                        },
                        count: l,
                        query: l,
                        openCursor: l,
                      });
                  return (
                    o(m).forEach(function (e) {
                      p[e] = function (o) {
                        var s = !!(p = ye.subscr),
                          c = Kn(ye, a) && Un(e, o) ? (o.obsSet = {}) : p;
                        if (s) {
                          var u = function (e) {
                              return (
                                (e = "idb://"
                                  .concat(n, "/")
                                  .concat(i, "/")
                                  .concat(e)),
                                c[e] || (c[e] = new vn())
                              );
                            },
                            l = u(""),
                            f = u(":dels"),
                            p = ((s = (p = m[e](o))[0]), p[1]);
                          if (
                            (("query" === e && s.isPrimaryKey && !o.values
                              ? f
                              : u(s.name || "")
                            ).add(p),
                            !s.isPrimaryKey)
                          ) {
                            if ("count" !== e) {
                              var g =
                                "query" === e &&
                                h &&
                                o.values &&
                                a.query(t(t({}, o), { values: !1 }));
                              return a[e]
                                .apply(this, arguments)
                                .then(function (t) {
                                  if ("query" === e) {
                                    if (h && o.values)
                                      return g.then(function (e) {
                                        return (
                                          (e = e.result),
                                          l.addKeys(e),
                                          t
                                        );
                                      });
                                    var n = o.values
                                      ? t.result.map(d)
                                      : t.result;
                                    (o.values ? l : f).addKeys(n);
                                  } else if ("openCursor" === e) {
                                    var r = t,
                                      i = o.values;
                                    return (
                                      r &&
                                      Object.create(r, {
                                        key: {
                                          get: function () {
                                            return (
                                              f.addKey(r.primaryKey),
                                              r.key
                                            );
                                          },
                                        },
                                        primaryKey: {
                                          get: function () {
                                            var e = r.primaryKey;
                                            return (f.addKey(e), e);
                                          },
                                        },
                                        value: {
                                          get: function () {
                                            return (
                                              i && l.addKey(r.primaryKey),
                                              r.value
                                            );
                                          },
                                        },
                                      })
                                    );
                                  }
                                  return t;
                                });
                            }
                            f.add(r);
                          }
                        }
                        return a[e].apply(this, arguments);
                      };
                    }),
                    p
                  );
                },
              });
            },
          };
          function Vn(e, n, r) {
            if (0 === r.numFailures) return n;
            if ("deleteRange" === n.type) return null;
            var i = n.keys
              ? n.keys.length
              : "values" in n && n.values
                ? n.values.length
                : 1;
            return r.numFailures === i
              ? null
              : ((n = t({}, n)),
                s(n.keys) &&
                  (n.keys = n.keys.filter(function (e, t) {
                    return !(t in r.failures);
                  })),
                "values" in n &&
                  s(n.values) &&
                  (n.values = n.values.filter(function (e, t) {
                    return !(t in r.failures);
                  })),
                n);
          }
          function Wn(e, t) {
            return (
              (n = e),
              (void 0 === (r = t).lower ||
                (r.lowerOpen ? 0 < ct(n, r.lower) : 0 <= ct(n, r.lower))) &&
                (void 0 === t.upper ||
                  (t.upperOpen ? ct(e, t.upper) < 0 : ct(e, t.upper) <= 0))
            );
            var n, r;
          }
          function Hn(e, t, n, r, i, o) {
            if (!n || 0 === n.length) return e;
            var a = t.query.index,
              c = a.multiEntry,
              u = t.query.range,
              l = r.schema.primaryKey.extractKey,
              d = a.extractKey,
              h = (a.lowLevelIndex || a).extractKey;
            return (
              (n = n.reduce(function (e, n) {
                var r = e,
                  i = [];
                if ("add" === n.type || "put" === n.type)
                  for (var o = new vn(), a = n.values.length - 1; 0 <= a; --a) {
                    var h,
                      f = n.values[a],
                      p = l(f);
                    o.hasKey(p) ||
                      ((h = d(f)),
                      (c && s(h)
                        ? h.some(function (e) {
                            return Wn(e, u);
                          })
                        : Wn(h, u)) && (o.addKey(p), i.push(f)));
                  }
                switch (n.type) {
                  case "add":
                    var m = new vn().addKeys(
                      t.values
                        ? e.map(function (e) {
                            return l(e);
                          })
                        : e,
                    );
                    r = e.concat(
                      t.values
                        ? i.filter(function (e) {
                            return (
                              (e = l(e)),
                              !m.hasKey(e) && (m.addKey(e), !0)
                            );
                          })
                        : i
                            .map(function (e) {
                              return l(e);
                            })
                            .filter(function (e) {
                              return !m.hasKey(e) && (m.addKey(e), !0);
                            }),
                    );
                    break;
                  case "put":
                    var g = new vn().addKeys(
                      n.values.map(function (e) {
                        return l(e);
                      }),
                    );
                    r = e
                      .filter(function (e) {
                        return !g.hasKey(t.values ? l(e) : e);
                      })
                      .concat(
                        t.values
                          ? i
                          : i.map(function (e) {
                              return l(e);
                            }),
                      );
                    break;
                  case "delete":
                    var y = new vn().addKeys(n.keys);
                    r = e.filter(function (e) {
                      return !y.hasKey(t.values ? l(e) : e);
                    });
                    break;
                  case "deleteRange":
                    var v = n.range;
                    r = e.filter(function (e) {
                      return !Wn(l(e), v);
                    });
                }
                return r;
              }, e)),
              n === e
                ? e
                : (n.sort(function (e, t) {
                    return ct(h(e), h(t)) || ct(l(e), l(t));
                  }),
                  t.limit &&
                    t.limit < 1 / 0 &&
                    (n.length > t.limit
                      ? (n.length = t.limit)
                      : e.length === t.limit &&
                        n.length < t.limit &&
                        (i.dirty = !0)),
                  o ? Object.freeze(n) : n)
            );
          }
          function Gn(e, t) {
            return (
              0 === ct(e.lower, t.lower) &&
              0 === ct(e.upper, t.upper) &&
              !!e.lowerOpen == !!t.lowerOpen &&
              !!e.upperOpen == !!t.upperOpen
            );
          }
          var Yn = {
            stack: "dbcore",
            level: 0,
            name: "Cache",
            create: function (e) {
              var n = e.schema.name;
              return t(t({}, e), {
                transaction: function (t, r, i) {
                  var o,
                    s,
                    a = e.transaction(t, r, i);
                  return (
                    "readwrite" === r &&
                      ((s = (o = new AbortController()).signal),
                      (i = function (i) {
                        return function () {
                          if ((o.abort(), "readwrite" === r)) {
                            for (
                              var s = new Set(), c = 0, u = t;
                              c < u.length;
                              c++
                            ) {
                              var l = u[c],
                                d = Tn["idb://".concat(n, "/").concat(l)];
                              if (d) {
                                var h = e.table(l),
                                  f = d.optimisticOps.filter(function (e) {
                                    return e.trans === a;
                                  });
                                if (a._explicit && i && a.mutatedParts)
                                  for (
                                    var p = 0,
                                      m = Object.values(d.queries.query);
                                    p < m.length;
                                    p++
                                  )
                                    for (
                                      var g = 0, y = (w = m[p]).slice();
                                      g < y.length;
                                      g++
                                    )
                                      jn((_ = y[g]).obsSet, a.mutatedParts) &&
                                        (R(w, _),
                                        _.subscribers.forEach(function (e) {
                                          return s.add(e);
                                        }));
                                else if (0 < f.length) {
                                  d.optimisticOps = d.optimisticOps.filter(
                                    function (e) {
                                      return e.trans !== a;
                                    },
                                  );
                                  for (
                                    var v = 0,
                                      b = Object.values(d.queries.query);
                                    v < b.length;
                                    v++
                                  )
                                    for (
                                      var w,
                                        _,
                                        k,
                                        x = 0,
                                        E = (w = b[v]).slice();
                                      x < E.length;
                                      x++
                                    )
                                      null != (_ = E[x]).res &&
                                        a.mutatedParts &&
                                        (i && !_.dirty
                                          ? ((k = Object.isFrozen(_.res)),
                                            (k = Hn(_.res, _.req, f, h, _, k)),
                                            _.dirty
                                              ? (R(w, _),
                                                _.subscribers.forEach(
                                                  function (e) {
                                                    return s.add(e);
                                                  },
                                                ))
                                              : k !== _.res &&
                                                ((_.res = k),
                                                (_.promise = _e.resolve({
                                                  result: k,
                                                }))))
                                          : (_.dirty && R(w, _),
                                            _.subscribers.forEach(function (e) {
                                              return s.add(e);
                                            })));
                                }
                              }
                            }
                            s.forEach(function (e) {
                              return e();
                            });
                          }
                        };
                      }),
                      a.addEventListener("abort", i(!1), { signal: s }),
                      a.addEventListener("error", i(!1), { signal: s }),
                      a.addEventListener("complete", i(!0), { signal: s })),
                    a
                  );
                },
                table: function (r) {
                  var i = e.table(r),
                    o = i.schema.primaryKey;
                  return t(t({}, i), {
                    mutate: function (e) {
                      var s = ye.trans;
                      if (
                        o.outbound ||
                        "disabled" === s.db._options.cache ||
                        s.explicit ||
                        "readwrite" !== s.idbtrans.mode
                      )
                        return i.mutate(e);
                      var a = Tn["idb://".concat(n, "/").concat(r)];
                      return a
                        ? ((s = i.mutate(e)),
                          ("add" !== e.type && "put" !== e.type) ||
                          !(
                            50 <= e.values.length ||
                            $n(o, e).some(function (e) {
                              return null == e;
                            })
                          )
                            ? (a.optimisticOps.push(e),
                              e.mutatedParts && In(e.mutatedParts),
                              s.then(function (t) {
                                0 < t.numFailures &&
                                  (R(a.optimisticOps, e),
                                  (t = Vn(0, e, t)) && a.optimisticOps.push(t),
                                  e.mutatedParts && In(e.mutatedParts));
                              }),
                              s.catch(function () {
                                (R(a.optimisticOps, e),
                                  e.mutatedParts && In(e.mutatedParts));
                              }))
                            : s.then(function (n) {
                                var r = Vn(
                                  0,
                                  t(t({}, e), {
                                    values: e.values.map(function (e, r) {
                                      var i;
                                      return (
                                        n.failures[r] ||
                                          k(
                                            (e =
                                              null !== (i = o.keyPath) &&
                                              void 0 !== i &&
                                              i.includes(".")
                                                ? O(e)
                                                : t({}, e)),
                                            o.keyPath,
                                            n.results[r],
                                          ),
                                        e
                                      );
                                    }),
                                  }),
                                  n,
                                );
                                (a.optimisticOps.push(r),
                                  queueMicrotask(function () {
                                    return e.mutatedParts && In(e.mutatedParts);
                                  }));
                              }),
                          s)
                        : i.mutate(e);
                    },
                    query: function (e) {
                      if (!Kn(ye, i) || !Un("query", e)) return i.query(e);
                      var t =
                          "immutable" ===
                          (null === (a = ye.trans) || void 0 === a
                            ? void 0
                            : a.db._options.cache),
                        o = (u = ye).requery,
                        s = u.signal,
                        a = (function (e, t, n, r) {
                          var i = Tn["idb://".concat(e, "/").concat(t)];
                          if (!i) return [];
                          if (!(t = i.queries[n])) return [null, !1, i, null];
                          var o =
                            t[(r.query ? r.query.index.name : null) || ""];
                          if (!o) return [null, !1, i, null];
                          switch (n) {
                            case "query":
                              var s = o.find(function (e) {
                                return (
                                  e.req.limit === r.limit &&
                                  e.req.values === r.values &&
                                  Gn(e.req.query.range, r.query.range)
                                );
                              });
                              return s
                                ? [s, !0, i, o]
                                : [
                                    o.find(function (e) {
                                      return (
                                        ("limit" in e.req
                                          ? e.req.limit
                                          : 1 / 0) >= r.limit &&
                                        (!r.values || e.req.values) &&
                                        (function (e, t) {
                                          return (
                                            (function (e, t, n, r) {
                                              if (void 0 === e)
                                                return void 0 !== t ? -1 : 0;
                                              if (void 0 === t) return 1;
                                              if (0 === (t = ct(e, t))) {
                                                if (n && r) return 0;
                                                if (n) return 1;
                                                if (r) return -1;
                                              }
                                              return t;
                                            })(
                                              e.lower,
                                              t.lower,
                                              e.lowerOpen,
                                              t.lowerOpen,
                                            ) <= 0 &&
                                            0 <=
                                              (function (e, t, n, r) {
                                                if (void 0 === e)
                                                  return void 0 !== t ? 1 : 0;
                                                if (void 0 === t) return -1;
                                                if (0 === (t = ct(e, t))) {
                                                  if (n && r) return 0;
                                                  if (n) return -1;
                                                  if (r) return 1;
                                                }
                                                return t;
                                              })(
                                                e.upper,
                                                t.upper,
                                                e.upperOpen,
                                                t.upperOpen,
                                              )
                                          );
                                        })(e.req.query.range, r.query.range)
                                      );
                                    }),
                                    !1,
                                    i,
                                    o,
                                  ];
                            case "count":
                              return (
                                (s = o.find(function (e) {
                                  return Gn(e.req.query.range, r.query.range);
                                })),
                                [s, !!s, i, o]
                              );
                          }
                        })(n, r, "query", e),
                        c = a[0],
                        u = a[1],
                        l = a[2],
                        d = a[3];
                      return (
                        c && u
                          ? (c.obsSet = e.obsSet)
                          : ((u = i
                              .query(e)
                              .then(function (e) {
                                var n = e.result;
                                if ((c && (c.res = n), t)) {
                                  for (var r = 0, i = n.length; r < i; ++r)
                                    Object.freeze(n[r]);
                                  Object.freeze(n);
                                } else e.result = O(n);
                                return e;
                              })
                              .catch(function (e) {
                                return (d && c && R(d, c), Promise.reject(e));
                              })),
                            (c = {
                              obsSet: e.obsSet,
                              promise: u,
                              subscribers: new Set(),
                              type: "query",
                              req: e,
                              dirty: !1,
                            }),
                            d
                              ? d.push(c)
                              : ((d = [c]),
                                ((l =
                                  l ||
                                  (Tn["idb://".concat(n, "/").concat(r)] = {
                                    queries: { query: {}, count: {} },
                                    objs: new Map(),
                                    optimisticOps: [],
                                    unsignaledParts: {},
                                  })).queries.query[e.query.index.name || ""] =
                                  d))),
                        (function (e, t, n, r) {
                          (e.subscribers.add(n),
                            r.addEventListener("abort", function () {
                              var r, i;
                              (e.subscribers.delete(n),
                                0 === e.subscribers.size &&
                                  ((r = e),
                                  (i = t),
                                  setTimeout(function () {
                                    0 === r.subscribers.size && R(i, r);
                                  }, 3e3)));
                            }));
                        })(c, d, o, s),
                        c.promise.then(function (n) {
                          return {
                            result: Hn(
                              n.result,
                              e,
                              null == l ? void 0 : l.optimisticOps,
                              i,
                              c,
                              t,
                            ),
                          };
                        })
                      );
                    },
                  });
                },
              });
            },
          };
          function Xn(e, t) {
            return new Proxy(e, {
              get: function (e, n, r) {
                return "db" === n ? t : Reflect.get(e, n, r);
              },
            });
          }
          var Qn =
            ((Jn.prototype.version = function (e) {
              if (isNaN(e) || e < 0.1)
                throw new W.Type("Given version is not a positive number");
              if (
                ((e = Math.round(10 * e) / 10),
                this.idbdb || this._state.isBeingOpened)
              )
                throw new W.Schema("Cannot add version when database is open");
              this.verno = Math.max(this.verno, e);
              var t = this._versions,
                n = t.filter(function (t) {
                  return t._cfg.version === e;
                })[0];
              return (
                n ||
                ((n = new this.Version(e)),
                t.push(n),
                t.sort(rn),
                n.stores({}),
                (this._state.autoSchema = !1),
                n)
              );
            }),
            (Jn.prototype._whenReady = function (e) {
              var t = this;
              return this.idbdb &&
                (this._state.openComplete || ye.letThrough || this._vip)
                ? e()
                : new _e(function (e, n) {
                    if (t._state.openComplete)
                      return n(new W.DatabaseClosed(t._state.dbOpenError));
                    if (!t._state.isBeingOpened) {
                      if (!t._state.autoOpen)
                        return void n(new W.DatabaseClosed());
                      t.open().catch(Y);
                    }
                    t._state.dbReadyPromise.then(e, n);
                  }).then(e);
            }),
            (Jn.prototype.use = function (e) {
              var t = e.stack,
                n = e.create,
                r = e.level,
                i = e.name;
              return (
                i && this.unuse({ stack: t, name: i }),
                (e = this._middlewares[t] || (this._middlewares[t] = [])).push({
                  stack: t,
                  create: n,
                  level: null == r ? 10 : r,
                  name: i,
                }),
                e.sort(function (e, t) {
                  return e.level - t.level;
                }),
                this
              );
            }),
            (Jn.prototype.unuse = function (e) {
              var t = e.stack,
                n = e.name,
                r = e.create;
              return (
                t &&
                  this._middlewares[t] &&
                  (this._middlewares[t] = this._middlewares[t].filter(
                    function (e) {
                      return r ? e.create !== r : !!n && e.name !== n;
                    },
                  )),
                this
              );
            }),
            (Jn.prototype.open = function () {
              var e = this;
              return He(ge, function () {
                return Mn(e);
              });
            }),
            (Jn.prototype._close = function () {
              this.on.close.fire(new CustomEvent("close"));
              var e = this._state,
                t = et.indexOf(this);
              if ((0 <= t && et.splice(t, 1), this.idbdb)) {
                try {
                  this.idbdb.close();
                } catch (t) {}
                this.idbdb = null;
              }
              e.isBeingOpened ||
                ((e.dbReadyPromise = new _e(function (t) {
                  e.dbReadyResolve = t;
                })),
                (e.openCanceller = new _e(function (t, n) {
                  e.cancelOpen = n;
                })));
            }),
            (Jn.prototype.close = function (e) {
              var t = (void 0 === e ? { disableAutoOpen: !0 } : e)
                .disableAutoOpen;
              ((e = this._state),
                t
                  ? (e.isBeingOpened && e.cancelOpen(new W.DatabaseClosed()),
                    this._close(),
                    (e.autoOpen = !1),
                    (e.dbOpenError = new W.DatabaseClosed()))
                  : (this._close(),
                    (e.autoOpen = this._options.autoOpen || e.isBeingOpened),
                    (e.openComplete = !1),
                    (e.dbOpenError = null)));
            }),
            (Jn.prototype.delete = function (e) {
              var t = this;
              void 0 === e && (e = { disableAutoOpen: !0 });
              var n = 0 < arguments.length && "object" != typeof arguments[0],
                r = this._state;
              return new _e(function (i, o) {
                function s() {
                  t.close(e);
                  var n = t._deps.indexedDB.deleteDatabase(t.name);
                  ((n.onsuccess = Me(function () {
                    var e, n, r;
                    ((e = t._deps),
                      (n = t.name),
                      (r = e.indexedDB),
                      (e = e.IDBKeyRange),
                      mn(r) || n === tt || pn(r, e).delete(n).catch(Y),
                      i());
                  })),
                    (n.onerror = $t(o)),
                    (n.onblocked = t._fireOnBlocked));
                }
                if (n)
                  throw new W.InvalidArgument(
                    "Invalid closeOptions argument to db.delete()",
                  );
                r.isBeingOpened ? r.dbReadyPromise.then(s) : s();
              });
            }),
            (Jn.prototype.backendDB = function () {
              return this.idbdb;
            }),
            (Jn.prototype.isOpen = function () {
              return null !== this.idbdb;
            }),
            (Jn.prototype.hasBeenClosed = function () {
              var e = this._state.dbOpenError;
              return e && "DatabaseClosed" === e.name;
            }),
            (Jn.prototype.hasFailed = function () {
              return null !== this._state.dbOpenError;
            }),
            (Jn.prototype.dynamicallyOpened = function () {
              return this._state.autoSchema;
            }),
            Object.defineProperty(Jn.prototype, "tables", {
              get: function () {
                var e = this;
                return o(this._allTables).map(function (t) {
                  return e._allTables[t];
                });
              },
              enumerable: !1,
              configurable: !0,
            }),
            (Jn.prototype.transaction = function () {
              var e = function (e, t, n) {
                var r = arguments.length;
                if (r < 2) throw new W.InvalidArgument("Too few arguments");
                for (var i = new Array(r - 1); --r; ) i[r - 1] = arguments[r];
                return ((n = i.pop()), [e, S(i), n]);
              }.apply(this, arguments);
              return this._transaction.apply(this, e);
            }),
            (Jn.prototype._transaction = function (e, t, n) {
              var r = this,
                i = ye.trans;
              (i && i.db === this && -1 === e.indexOf("!")) || (i = null);
              var o,
                s,
                a = -1 !== e.indexOf("?");
              e = e.replace("!", "").replace("?", "");
              try {
                if (
                  ((s = t.map(function (e) {
                    if (
                      "string" != typeof (e = e instanceof r.Table ? e.name : e)
                    )
                      throw new TypeError(
                        "Invalid table argument to Dexie.transaction(). Only Table or String are allowed",
                      );
                    return e;
                  })),
                  "r" == e || e === nt)
                )
                  o = nt;
                else {
                  if ("rw" != e && e != rt)
                    throw new W.InvalidArgument(
                      "Invalid transaction mode: " + e,
                    );
                  o = rt;
                }
                if (i) {
                  if (i.mode === nt && o === rt) {
                    if (!a)
                      throw new W.SubTransaction(
                        "Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY",
                      );
                    i = null;
                  }
                  (i &&
                    s.forEach(function (e) {
                      if (i && -1 === i.storeNames.indexOf(e)) {
                        if (!a)
                          throw new W.SubTransaction(
                            "Table " +
                              e +
                              " not included in parent transaction.",
                          );
                        i = null;
                      }
                    }),
                    a && i && !i.active && (i = null));
                }
              } catch (n) {
                return i
                  ? i._promise(null, function (e, t) {
                      t(n);
                    })
                  : Xe(n);
              }
              var c = function e(t, n, r, i, o) {
                return _e.resolve().then(function () {
                  var s = ye.transless || ye,
                    a = t._createTransaction(n, r, t._dbSchema, i);
                  if (((a.explicit = !0), (s = { trans: a, transless: s }), i))
                    a.idbtrans = i.idbtrans;
                  else
                    try {
                      (a.create(),
                        (a.idbtrans._explicit = !0),
                        (t._state.PR1398_maxLoop = 3));
                    } catch (s) {
                      return s.name === z.InvalidState &&
                        t.isOpen() &&
                        0 < --t._state.PR1398_maxLoop
                        ? (console.warn("Dexie: Need to reopen db"),
                          t.close({ disableAutoOpen: !1 }),
                          t.open().then(function () {
                            return e(t, n, r, null, o);
                          }))
                        : Xe(s);
                    }
                  var c,
                    u = N(o);
                  return (
                    u && Be(),
                    (s = _e.follow(function () {
                      var e;
                      (c = o.call(a, a)) &&
                        (u
                          ? ((e = Ke.bind(null, null)), c.then(e, e))
                          : "function" == typeof c.next &&
                            "function" == typeof c.throw &&
                            (c = Rn(c)));
                    }, s)),
                    (c && "function" == typeof c.then
                      ? _e.resolve(c).then(function (e) {
                          return a.active
                            ? e
                            : Xe(
                                new W.PrematureCommit(
                                  "Transaction committed too early. See http://bit.ly/2kdckMn",
                                ),
                              );
                        })
                      : s.then(function () {
                          return c;
                        })
                    )
                      .then(function (e) {
                        return (
                          i && a._resolve(),
                          a._completion.then(function () {
                            return e;
                          })
                        );
                      })
                      .catch(function (e) {
                        return (a._reject(e), Xe(e));
                      })
                  );
                });
              }.bind(null, this, o, s, i, n);
              return i
                ? i._promise(o, c, "lock")
                : ye.trans
                  ? He(ye.transless, function () {
                      return r._whenReady(c);
                    })
                  : this._whenReady(c);
            }),
            (Jn.prototype.table = function (e) {
              if (!l(this._allTables, e))
                throw new W.InvalidTable("Table ".concat(e, " does not exist"));
              return this._allTables[e];
            }),
            Jn);
          function Jn(e, n) {
            var r = this;
            ((this._middlewares = {}), (this.verno = 0));
            var i = Jn.dependencies;
            ((this._options = n =
              t(
                {
                  addons: Jn.addons,
                  autoOpen: !0,
                  indexedDB: i.indexedDB,
                  IDBKeyRange: i.IDBKeyRange,
                  cache: "cloned",
                },
                n,
              )),
              (this._deps = {
                indexedDB: n.indexedDB,
                IDBKeyRange: n.IDBKeyRange,
              }),
              (i = n.addons),
              (this._dbSchema = {}),
              (this._versions = []),
              (this._storeNames = []),
              (this._allTables = {}),
              (this.idbdb = null),
              (this._novip = this));
            var o,
              s,
              a,
              c,
              u,
              l = {
                dbOpenError: null,
                isBeingOpened: !1,
                onReadyBeingFired: null,
                openComplete: !1,
                dbReadyResolve: Y,
                dbReadyPromise: null,
                cancelOpen: Y,
                openCanceller: null,
                autoSchema: !0,
                PR1398_maxLoop: 3,
                autoOpen: n.autoOpen,
              };
            ((l.dbReadyPromise = new _e(function (e) {
              l.dbReadyResolve = e;
            })),
              (l.openCanceller = new _e(function (e, t) {
                l.cancelOpen = t;
              })),
              (this._state = l),
              (this.name = e),
              (this.on = yt(
                this,
                "populate",
                "blocked",
                "versionchange",
                "close",
                { ready: [re, Y] },
              )),
              (this.once = function (e, t) {
                var n = function () {
                  for (var i = [], o = 0; o < arguments.length; o++)
                    i[o] = arguments[o];
                  (r.on(e).unsubscribe(n), t.apply(r, i));
                };
                return r.on(e, n);
              }),
              (this.on.ready.subscribe = v(
                this.on.ready.subscribe,
                function (e) {
                  return function (t, n) {
                    Jn.vip(function () {
                      var i,
                        o = r._state;
                      o.openComplete
                        ? (o.dbOpenError || _e.resolve().then(t), n && e(t))
                        : o.onReadyBeingFired
                          ? (o.onReadyBeingFired.push(t), n && e(t))
                          : (e(t),
                            (i = r),
                            n ||
                              e(function e() {
                                (i.on.ready.unsubscribe(t),
                                  i.on.ready.unsubscribe(e));
                              }));
                    });
                  };
                },
              )),
              (this.Collection =
                ((o = this),
                vt(jt.prototype, function (e, t) {
                  this.db = o;
                  var n = ot,
                    r = null;
                  if (t)
                    try {
                      n = t();
                    } catch (e) {
                      r = e;
                    }
                  var i = e._ctx;
                  ((e = (t = i.table).hook.reading.fire),
                    (this._ctx = {
                      table: t,
                      index: i.index,
                      isPrimKey:
                        !i.index ||
                        (t.schema.primKey.keyPath &&
                          i.index === t.schema.primKey.name),
                      range: n,
                      keysOnly: !1,
                      dir: "next",
                      unique: "",
                      algorithm: null,
                      filter: null,
                      replayFilter: null,
                      justLimit: !0,
                      isMatch: null,
                      offset: 0,
                      limit: 1 / 0,
                      error: r,
                      or: i.or,
                      valueMapper: e !== X ? e : null,
                    }));
                }))),
              (this.Table =
                ((s = this),
                vt(mt.prototype, function (e, t, n) {
                  ((this.db = s),
                    (this._tx = n),
                    (this.name = e),
                    (this.schema = t),
                    (this.hook = s._allTables[e]
                      ? s._allTables[e].hook
                      : yt(null, {
                          creating: [Z, Y],
                          reading: [Q, X],
                          updating: [te, Y],
                          deleting: [ee, Y],
                        })));
                }))),
              (this.Transaction =
                ((a = this),
                vt(Ut.prototype, function (e, t, n, r, i) {
                  var o = this;
                  ("readonly" !== e &&
                    t.forEach(function (e) {
                      (e =
                        null === (e = n[e]) || void 0 === e
                          ? void 0
                          : e.yProps) &&
                        (t = t.concat(
                          e.map(function (e) {
                            return e.updatesTable;
                          }),
                        ));
                    }),
                    (this.db = a),
                    (this.mode = e),
                    (this.storeNames = t),
                    (this.schema = n),
                    (this.chromeTransactionDurability = r),
                    (this.idbtrans = null),
                    (this.on = yt(this, "complete", "error", "abort")),
                    (this.parent = i || null),
                    (this.active = !0),
                    (this._reculock = 0),
                    (this._blockedFuncs = []),
                    (this._resolve = null),
                    (this._reject = null),
                    (this._waitingFor = null),
                    (this._waitingQueue = null),
                    (this._spinCount = 0),
                    (this._completion = new _e(function (e, t) {
                      ((o._resolve = e), (o._reject = t));
                    })),
                    this._completion.then(
                      function () {
                        ((o.active = !1), o.on.complete.fire());
                      },
                      function (e) {
                        var t = o.active;
                        return (
                          (o.active = !1),
                          o.on.error.fire(e),
                          o.parent
                            ? o.parent._reject(e)
                            : t && o.idbtrans && o.idbtrans.abort(),
                          Xe(e)
                        );
                      },
                    ));
                }))),
              (this.Version =
                ((c = this),
                vt(hn.prototype, function (e) {
                  ((this.db = c),
                    (this._cfg = {
                      version: e,
                      storesSource: null,
                      dbschema: {},
                      tables: {},
                      contentUpgrade: null,
                    }));
                }))),
              (this.WhereClause =
                ((u = this),
                vt(Ft.prototype, function (e, t, n) {
                  if (
                    ((this.db = u),
                    (this._ctx = {
                      table: e,
                      index: ":id" === t ? null : t,
                      or: n,
                    }),
                    (this._cmp = this._ascending = ct),
                    (this._descending = function (e, t) {
                      return ct(t, e);
                    }),
                    (this._max = function (e, t) {
                      return 0 < ct(e, t) ? e : t;
                    }),
                    (this._min = function (e, t) {
                      return ct(e, t) < 0 ? e : t;
                    }),
                    (this._IDBKeyRange = u._deps.IDBKeyRange),
                    !this._IDBKeyRange)
                  )
                    throw new W.MissingAPI();
                }))),
              this.on("versionchange", function (e) {
                (0 < e.newVersion
                  ? console.warn(
                      "Another connection wants to upgrade database '".concat(
                        r.name,
                        "'. Closing db now to resume the upgrade.",
                      ),
                    )
                  : console.warn(
                      "Another connection wants to delete database '".concat(
                        r.name,
                        "'. Closing db now to resume the delete request.",
                      ),
                    ),
                  r.close({ disableAutoOpen: !1 }));
              }),
              this.on("blocked", function (e) {
                !e.newVersion || e.newVersion < e.oldVersion
                  ? console.warn(
                      "Dexie.delete('".concat(r.name, "') was blocked"),
                    )
                  : console.warn(
                      "Upgrade '"
                        .concat(
                          r.name,
                          "' blocked by other connection holding version ",
                        )
                        .concat(e.oldVersion / 10),
                    );
              }),
              (this._maxKey = Gt(n.IDBKeyRange)),
              (this._createTransaction = function (e, t, n, i) {
                return new r.Transaction(
                  e,
                  t,
                  n,
                  r._options.chromeTransactionDurability,
                  i,
                );
              }),
              (this._fireOnBlocked = function (e) {
                (r.on("blocked").fire(e),
                  et
                    .filter(function (e) {
                      return e.name === r.name && e !== r && !e._state.vcFired;
                    })
                    .map(function (t) {
                      return t.on("versionchange").fire(e);
                    }));
              }),
              this.use(Bn),
              this.use(Yn),
              this.use(zn),
              this.use(Fn),
              this.use(Ln));
            var d = new Proxy(this, {
              get: function (e, t, n) {
                if ("_vip" === t) return !0;
                if ("table" === t)
                  return function (e) {
                    return Xn(r.table(e), d);
                  };
                var i = Reflect.get(e, t, n);
                return i instanceof mt
                  ? Xn(i, d)
                  : "tables" === t
                    ? i.map(function (e) {
                        return Xn(e, d);
                      })
                    : "_createTransaction" === t
                      ? function () {
                          return Xn(i.apply(this, arguments), d);
                        }
                      : i;
              },
            });
            ((this.vip = d),
              i.forEach(function (e) {
                return e(r);
              }));
          }
          $ =
            "undefined" != typeof Symbol && "observable" in Symbol
              ? Symbol.observable
              : "@@observable";
          var Zn,
            er =
              ((tr.prototype.subscribe = function (e, t, n) {
                return this._subscribe(
                  e && "function" != typeof e
                    ? e
                    : { next: e, error: t, complete: n },
                );
              }),
              (tr.prototype[$] = function () {
                return this;
              }),
              tr);
          function tr(e) {
            this._subscribe = e;
          }
          try {
            Zn = {
              indexedDB:
                i.indexedDB ||
                i.mozIndexedDB ||
                i.webkitIndexedDB ||
                i.msIndexedDB,
              IDBKeyRange: i.IDBKeyRange || i.webkitIDBKeyRange,
            };
          } catch (j) {
            Zn = { indexedDB: null, IDBKeyRange: null };
          }
          function nr(e) {
            var t,
              n = !1,
              r = new er(function (r) {
                var i,
                  o = N(e),
                  s = !1,
                  a = {},
                  c = {},
                  u = {
                    get closed() {
                      return s;
                    },
                    unsubscribe: function () {
                      s ||
                        ((s = !0),
                        i && i.abort(),
                        d && Kt.storagemutated.unsubscribe(f));
                    },
                  };
                r.start && r.start(u);
                var d = !1,
                  h = function () {
                    return Ye(p);
                  },
                  f = function (e) {
                    (Sn(a, e), jn(c, a) && h());
                  },
                  p = function () {
                    var u, p, m;
                    !s &&
                      Zn.indexedDB &&
                      ((a = {}),
                      (u = {}),
                      i && i.abort(),
                      (i = new AbortController()),
                      (m = (function (t) {
                        var n = Oe();
                        try {
                          o && Be();
                          var r = qe(e, t);
                          return (r = o ? r.finally(Ke) : r);
                        } finally {
                          n && Ie();
                        }
                      })(
                        (p = {
                          subscr: u,
                          signal: i.signal,
                          requery: h,
                          querier: e,
                          trans: null,
                        }),
                      )),
                      Promise.resolve(m).then(
                        function (e) {
                          ((n = !0),
                            (t = e),
                            s ||
                              p.signal.aborted ||
                              ((a = {}),
                              (function (e) {
                                for (var t in e) if (l(e, t)) return;
                                return 1;
                              })((c = u)) ||
                                d ||
                                (Kt(qt, f), (d = !0)),
                              Ye(function () {
                                return !s && r.next && r.next(e);
                              })));
                        },
                        function (e) {
                          ((n = !1),
                            ["DatabaseClosedError", "AbortError"].includes(
                              null == e ? void 0 : e.name,
                            ) ||
                              s ||
                              Ye(function () {
                                s || (r.error && r.error(e));
                              }));
                        },
                      ));
                  };
                return (setTimeout(h, 0), u);
              });
            return (
              (r.hasValue = function () {
                return n;
              }),
              (r.getValue = function () {
                return t;
              }),
              r
            );
          }
          var rr = Qn;
          function ir(e) {
            var t = sr;
            try {
              ((sr = !0), Kt.storagemutated.fire(e), Pn(e, !0));
            } finally {
              sr = t;
            }
          }
          (d(
            rr,
            t(t({}, G), {
              delete: function (e) {
                return new rr(e, { addons: [] }).delete();
              },
              exists: function (e) {
                return new rr(e, { addons: [] })
                  .open()
                  .then(function (e) {
                    return (e.close(), !0);
                  })
                  .catch("NoSuchDatabaseError", function () {
                    return !1;
                  });
              },
              getDatabaseNames: function (e) {
                try {
                  return (
                    (n = (t = rr.dependencies).indexedDB),
                    (t = t.IDBKeyRange),
                    (mn(n)
                      ? Promise.resolve(n.databases()).then(function (e) {
                          return e
                            .map(function (e) {
                              return e.name;
                            })
                            .filter(function (e) {
                              return e !== tt;
                            });
                        })
                      : pn(n, t).toCollection().primaryKeys()
                    ).then(e)
                  );
                } catch (e) {
                  return Xe(new W.MissingAPI());
                }
                var t, n;
              },
              defineClass: function () {
                return function (e) {
                  a(this, e);
                };
              },
              ignoreTransaction: function (e) {
                return ye.trans ? He(ye.transless, e) : e();
              },
              vip: gn,
              async: function (e) {
                return function () {
                  try {
                    var t = Rn(e.apply(this, arguments));
                    return t && "function" == typeof t.then ? t : _e.resolve(t);
                  } catch (t) {
                    return Xe(t);
                  }
                };
              },
              spawn: function (e, t, n) {
                try {
                  var r = Rn(e.apply(n, t || []));
                  return r && "function" == typeof r.then ? r : _e.resolve(r);
                } catch (e) {
                  return Xe(e);
                }
              },
              currentTransaction: {
                get: function () {
                  return ye.trans || null;
                },
              },
              waitFor: function (e, t) {
                return (
                  (t = _e
                    .resolve(
                      "function" == typeof e ? rr.ignoreTransaction(e) : e,
                    )
                    .timeout(t || 6e4)),
                  ye.trans ? ye.trans.waitFor(t) : t
                );
              },
              Promise: _e,
              debug: {
                get: function () {
                  return ie;
                },
                set: function (e) {
                  oe(e);
                },
              },
              derive: p,
              extend: a,
              props: d,
              override: v,
              Events: yt,
              on: Kt,
              liveQuery: nr,
              extendObservabilitySet: Sn,
              getByKeyPath: _,
              setByKeyPath: k,
              delByKeyPath: function (e, t) {
                "string" == typeof t
                  ? k(e, t, void 0)
                  : "length" in t &&
                    [].map.call(t, function (t) {
                      k(e, t, void 0);
                    });
              },
              shallowClone: x,
              deepClone: O,
              getObjectDiff: Nn,
              cmp: ct,
              asap: w,
              minKey: -1 / 0,
              addons: [],
              connections: et,
              errnames: z,
              dependencies: Zn,
              cache: Tn,
              semVer: "4.2.1",
              version: "4.2.1"
                .split(".")
                .map(function (e) {
                  return parseInt(e);
                })
                .reduce(function (e, t, n) {
                  return e + t / Math.pow(10, 2 * n);
                }),
            }),
          ),
            (rr.maxKey = Gt(rr.dependencies.IDBKeyRange)),
            "undefined" != typeof dispatchEvent &&
              "undefined" != typeof addEventListener &&
              (Kt(qt, function (e) {
                sr ||
                  ((e = new CustomEvent(Bt, { detail: e })),
                  (sr = !0),
                  dispatchEvent(e),
                  (sr = !1));
              }),
              addEventListener(Bt, function (e) {
                ((e = e.detail), sr || ir(e));
              })));
          var or,
            sr = !1,
            ar = function () {};
          return (
            "undefined" != typeof BroadcastChannel &&
              ((ar = function () {
                (or = new BroadcastChannel(Bt)).onmessage = function (e) {
                  return e.data && ir(e.data);
                };
              })(),
              "function" == typeof or.unref && or.unref(),
              Kt(qt, function (e) {
                sr || or.postMessage(e);
              })),
            "undefined" != typeof addEventListener &&
              (addEventListener("pagehide", function (e) {
                if (!Qn.disableBfCache && e.persisted) {
                  (ie && console.debug("Dexie: handling persisted pagehide"),
                    null != or && or.close());
                  for (var t = 0, n = et; t < n.length; t++)
                    n[t].close({ disableAutoOpen: !1 });
                }
              }),
              addEventListener("pageshow", function (e) {
                !Qn.disableBfCache &&
                  e.persisted &&
                  (ie && console.debug("Dexie: handling persisted pageshow"),
                  ar(),
                  ir({ all: new vn(-1 / 0, [[]]) }));
              })),
            (_e.rejectionMapper = function (e, t) {
              return !e ||
                e instanceof q ||
                e instanceof TypeError ||
                e instanceof SyntaxError ||
                !e.name ||
                !H[e.name]
                ? e
                : ((t = new H[e.name](t || e.message, e)),
                  "stack" in e &&
                    f(t, "stack", {
                      get: function () {
                        return this.inner.stack;
                      },
                    }),
                  t);
            }),
            oe(ie),
            t(
              Qn,
              Object.freeze({
                __proto__: null,
                Dexie: Qn,
                liveQuery: nr,
                Entity: at,
                cmp: ct,
                PropModification: ht,
                replacePrefix: function (e, t) {
                  return new ht({ replacePrefix: [e, t] });
                },
                add: function (e) {
                  return new ht({ add: e });
                },
                remove: function (e) {
                  return new ht({ remove: e });
                },
                default: Qn,
                RangeSet: vn,
                mergeRanges: wn,
                rangesOverlap: _n,
              }),
              { default: Qn },
            ),
            Qn
          );
        })();
      },
    },
    t = {};
  function n(r) {
    var i = t[r];
    if (void 0 !== i) return i.exports;
    var o = (t[r] = { exports: {} });
    return (e[r].call(o.exports, o, o.exports, n), o.exports);
  }
  ((n.n = (e) => {
    var t = e && e.__esModule ? () => e.default : () => e;
    return (n.d(t, { a: t }), t);
  }),
    (n.d = (e, t) => {
      for (var r in t)
        n.o(t, r) &&
          !n.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (n.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      "use strict";
      class e {
        constructor(e) {
          this.context = e;
        }
      }
      class t extends e {
        constructor(e = "BACKGROUND") {
          super(e);
        }
        debug(e, t) {
          this.sendLogToContent("debug", this.context, e, t ?? {});
        }
        info(e, t) {
          this.sendLogToContent("info", this.context, e, t ?? {});
        }
        warn(e, t) {
          this.sendLogToContent("warn", this.context, e, t ?? {});
        }
        error(e, t, n) {
          const r = t
            ? {
                errorName: t.name,
                errorMessage: t.message,
                errorStack: t.stack,
              }
            : void 0;
          this.sendLogToContent("error", this.context, e, n ?? {}, r);
        }
        sendLogToContent(e, t, n, r, i) {
          chrome.tabs.query({ active: !0, currentWindow: !0 }, (o) => {
            const s = o[0];
            s?.id &&
              chrome.tabs.sendMessage(s.id, {
                type: "BACKGROUND",
                level: e,
                source: t,
                message: n,
                metadata: r,
                error: i,
              });
          });
        }
      }
      var r = n(65),
        i = n.n(r),
        o = n(251),
        s = n.n(o);
      const a = {
          NODE_ENV: "production",
          VERSION: "1.6.6",
          DEV_BASE_URL: "",
          ENABLE_ERROR_TRACKING: !0,
          SENTRY_DSN:
            "https://F6tJgucFZxAr5s9ZrYiq958H@s1732017.eu-fsn-3.betterstackdata.com/1732017",
          SENTRY_SEND_EVENTS: !0,
          isDev() {
            return "development" === this.NODE_ENV;
          },
        },
        c = {
          template: "[%t][%l]%n",
          levelFormatter: (e) => e.toUpperCase(),
          nameFormatter: (e) => (e ? `[${e}]` : ""),
          timestampFormatter: (e) => e.toISOString(),
        };
      !(function (e) {
        (s().reg(e), s().apply(e, c));
        const t = e.getLogger.bind(e);
        e.getLogger = function (n) {
          const r = t(n);
          return (s().apply(r, c), r.setLevel(e.getLevel()), r);
        };
      })(i());
      const u = a.isDev() ? "debug" : "warn";
      (i().setDefaultLevel(u),
        i().setLevel(u),
        "undefined" != typeof window && (window.log = i()));
      const l = i();
      const d = "production",
        h = "10.32.1",
        f = globalThis;
      function p() {
        return (m(f), f);
      }
      function m(e) {
        const t = (e.__SENTRY__ = e.__SENTRY__ || {});
        return ((t.version = t.version || h), (t[h] = t[h] || {}));
      }
      function g(e, t, n = f) {
        const r = (n.__SENTRY__ = n.__SENTRY__ || {}),
          i = (r[h] = r[h] || {});
        return i[e] || (i[e] = t());
      }
      const y = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
        v = Object.prototype.toString;
      function b(e) {
        switch (v.call(e)) {
          case "[object Error]":
          case "[object Exception]":
          case "[object DOMException]":
          case "[object WebAssembly.Exception]":
            return !0;
          default:
            return O(e, Error);
        }
      }
      function w(e, t) {
        return v.call(e) === `[object ${t}]`;
      }
      function _(e) {
        return w(e, "ErrorEvent");
      }
      function k(e) {
        return w(e, "DOMError");
      }
      function x(e) {
        return w(e, "String");
      }
      function E(e) {
        return (
          "object" == typeof e &&
          null !== e &&
          "__sentry_template_string__" in e &&
          "__sentry_template_values__" in e
        );
      }
      function S(e) {
        return (
          null === e || E(e) || ("object" != typeof e && "function" != typeof e)
        );
      }
      function j(e) {
        return w(e, "Object");
      }
      function T(e) {
        return "undefined" != typeof Event && O(e, Event);
      }
      function C(e) {
        return Boolean(e?.then && "function" == typeof e.then);
      }
      function O(e, t) {
        try {
          return e instanceof t;
        } catch {
          return !1;
        }
      }
      function I(e) {
        return !(
          "object" != typeof e ||
          null === e ||
          !(e.__isVue || e._isVue || e.__v_isVNode)
        );
      }
      function P(e) {
        return "undefined" != typeof Request && O(e, Request);
      }
      const A = f;
      function M(e, t = {}) {
        if (!e) return "<unknown>";
        try {
          let n = e;
          const r = 5,
            i = [];
          let o = 0,
            s = 0;
          const a = " > ",
            c = a.length;
          let u;
          const l = Array.isArray(t) ? t : t.keyAttrs,
            d = (!Array.isArray(t) && t.maxStringLength) || 80;
          for (
            ;
            n &&
            o++ < r &&
            ((u = R(n, l)),
            !("html" === u || (o > 1 && s + i.length * c + u.length >= d)));
          )
            (i.push(u), (s += u.length), (n = n.parentNode));
          return i.reverse().join(a);
        } catch {
          return "<unknown>";
        }
      }
      function R(e, t) {
        const n = e,
          r = [];
        if (!n?.tagName) return "";
        if (A.HTMLElement && n instanceof HTMLElement && n.dataset) {
          if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
          if (n.dataset.sentryElement) return n.dataset.sentryElement;
        }
        r.push(n.tagName.toLowerCase());
        const i = t?.length
          ? t
              .filter((e) => n.getAttribute(e))
              .map((e) => [e, n.getAttribute(e)])
          : null;
        if (i?.length)
          i.forEach((e) => {
            r.push(`[${e[0]}="${e[1]}"]`);
          });
        else {
          n.id && r.push(`#${n.id}`);
          const e = n.className;
          if (e && x(e)) {
            const t = e.split(/\s+/);
            for (const e of t) r.push(`.${e}`);
          }
        }
        const o = ["aria-label", "type", "name", "title", "alt"];
        for (const e of o) {
          const t = n.getAttribute(e);
          t && r.push(`[${e}="${t}"]`);
        }
        return r.join("");
      }
      function D() {
        try {
          return A.document.location.href;
        } catch {
          return "";
        }
      }
      const F = ["debug", "info", "warn", "error", "log", "assert", "trace"],
        N = {};
      function $(e) {
        if (!("console" in f)) return e();
        const t = f.console,
          n = {},
          r = Object.keys(N);
        r.forEach((e) => {
          const r = N[e];
          ((n[e] = t[e]), (t[e] = r));
        });
        try {
          return e();
        } finally {
          r.forEach((e) => {
            t[e] = n[e];
          });
        }
      }
      function L() {
        return B().enabled;
      }
      function q(e, ...t) {
        y &&
          L() &&
          $(() => {
            f.console[e](`Sentry Logger [${e}]:`, ...t);
          });
      }
      function B() {
        return y
          ? g("loggerSettings", () => ({ enabled: !1 }))
          : { enabled: !1 };
      }
      const K = function (...e) {
          q("log", ...e);
        },
        U = function (...e) {
          q("warn", ...e);
        },
        z = function (...e) {
          q("error", ...e);
        };
      function V(e, t, n) {
        if (!(t in e)) return;
        const r = e[t];
        if ("function" != typeof r) return;
        const i = n(r);
        "function" == typeof i && H(i, r);
        try {
          e[t] = i;
        } catch {
          y && K(`Failed to replace method "${t}" in object`, e);
        }
      }
      function W(e, t, n) {
        try {
          Object.defineProperty(e, t, {
            value: n,
            writable: !0,
            configurable: !0,
          });
        } catch {
          y && K(`Failed to add non-enumerable property "${t}" to object`, e);
        }
      }
      function H(e, t) {
        try {
          const n = t.prototype || {};
          ((e.prototype = t.prototype = n), W(e, "__sentry_original__", t));
        } catch {}
      }
      function G(e) {
        return e.__sentry_original__;
      }
      function Y(e) {
        if (b(e))
          return { message: e.message, name: e.name, stack: e.stack, ...Q(e) };
        if (T(e)) {
          const t = {
            type: e.type,
            target: X(e.target),
            currentTarget: X(e.currentTarget),
            ...Q(e),
          };
          return (
            "undefined" != typeof CustomEvent &&
              O(e, CustomEvent) &&
              (t.detail = e.detail),
            t
          );
        }
        return e;
      }
      function X(e) {
        try {
          return "undefined" != typeof Element && O(e, Element)
            ? M(e)
            : Object.prototype.toString.call(e);
        } catch {
          return "<unknown>";
        }
      }
      function Q(e) {
        if ("object" == typeof e && null !== e) {
          const t = {};
          for (const n in e)
            Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
          return t;
        }
        return {};
      }
      let J, Z;
      function ee(
        e = (function () {
          const e = f;
          return e.crypto || e.msCrypto;
        })(),
      ) {
        try {
          if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
        } catch {}
        return (
          J || (J = [1e7] + 1e3 + 4e3 + 8e3 + 1e11),
          J.replace(/[018]/g, (e) =>
            (e ^ (((16 * Math.random()) & 15) >> (e / 4))).toString(16),
          )
        );
      }
      function te(e) {
        return e.exception?.values?.[0];
      }
      function ne(e) {
        const { message: t, event_id: n } = e;
        if (t) return t;
        const r = te(e);
        return r
          ? r.type && r.value
            ? `${r.type}: ${r.value}`
            : r.type || r.value || n || "<unknown>"
          : n || "<unknown>";
      }
      function re(e, t, n) {
        const r = (e.exception = e.exception || {}),
          i = (r.values = r.values || []),
          o = (i[0] = i[0] || {});
        (o.value || (o.value = t || ""), o.type || (o.type = n || "Error"));
      }
      function ie(e, t) {
        const n = te(e);
        if (!n) return;
        const r = n.mechanism;
        if (
          ((n.mechanism = { type: "generic", handled: !0, ...r, ...t }),
          t && "data" in t)
        ) {
          const e = { ...r?.data, ...t.data };
          n.mechanism.data = e;
        }
      }
      function oe(e) {
        if (
          (function (e) {
            try {
              return e.__sentry_captured__;
            } catch {}
          })(e)
        )
          return !0;
        try {
          W(e, "__sentry_captured__", !0);
        } catch {}
        return !1;
      }
      function se() {
        return Date.now() / 1e3;
      }
      function ae() {
        return (
          Z ??
          (Z = (function () {
            const { performance: e } = f;
            if (!e?.now || !e.timeOrigin) return se;
            const t = e.timeOrigin;
            return () => (t + e.now()) / 1e3;
          })())
        )();
      }
      function ce(e, t = {}) {
        if (
          (t.user &&
            (!e.ipAddress &&
              t.user.ip_address &&
              (e.ipAddress = t.user.ip_address),
            e.did ||
              t.did ||
              (e.did = t.user.id || t.user.email || t.user.username)),
          (e.timestamp = t.timestamp || ae()),
          t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism),
          t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration),
          t.sid && (e.sid = 32 === t.sid.length ? t.sid : ee()),
          void 0 !== t.init && (e.init = t.init),
          !e.did && t.did && (e.did = `${t.did}`),
          "number" == typeof t.started && (e.started = t.started),
          e.ignoreDuration)
        )
          e.duration = void 0;
        else if ("number" == typeof t.duration) e.duration = t.duration;
        else {
          const t = e.timestamp - e.started;
          e.duration = t >= 0 ? t : 0;
        }
        (t.release && (e.release = t.release),
          t.environment && (e.environment = t.environment),
          !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress),
          !e.userAgent && t.userAgent && (e.userAgent = t.userAgent),
          "number" == typeof t.errors && (e.errors = t.errors),
          t.status && (e.status = t.status));
      }
      function ue(e, t, n = 2) {
        if (!t || "object" != typeof t || n <= 0) return t;
        if (e && 0 === Object.keys(t).length) return e;
        const r = { ...e };
        for (const e in t)
          Object.prototype.hasOwnProperty.call(t, e) &&
            (r[e] = ue(r[e], t[e], n - 1));
        return r;
      }
      function le() {
        return ee();
      }
      function de() {
        return ee().substring(16);
      }
      const he = "_sentrySpan";
      function fe(e, t) {
        t ? W(e, he, t) : delete e[he];
      }
      function pe(e) {
        return e[he];
      }
      const me = "?",
        ge = /\(error: (.*)\)/,
        ye = /captureMessage|captureException/;
      function ve(e) {
        return e[e.length - 1] || {};
      }
      const be = "<anonymous>";
      function we(e) {
        try {
          return (e && "function" == typeof e && e.name) || be;
        } catch {
          return be;
        }
      }
      function _e(e) {
        const t = e.exception;
        if (t) {
          const e = [];
          try {
            return (
              t.values.forEach((t) => {
                t.stacktrace.frames && e.push(...t.stacktrace.frames);
              }),
              e
            );
          } catch {
            return;
          }
        }
      }
      function ke(e) {
        return "__v_isVNode" in e && e.__v_isVNode
          ? "[VueVNode]"
          : "[VueViewModel]";
      }
      function xe(e, t = 0) {
        return "string" != typeof e || 0 === t || e.length <= t
          ? e
          : `${e.slice(0, t)}...`;
      }
      function Ee(e, t) {
        if (!Array.isArray(e)) return "";
        const n = [];
        for (let t = 0; t < e.length; t++) {
          const r = e[t];
          try {
            I(r) ? n.push(ke(r)) : n.push(String(r));
          } catch {
            n.push("[value cannot be serialized]");
          }
        }
        return n.join(t);
      }
      function Se(e, t, n = !1) {
        return (
          !!x(e) &&
          (w(t, "RegExp") ? t.test(e) : !!x(t) && (n ? e === t : e.includes(t)))
        );
      }
      function je(e, t = [], n = !1) {
        return t.some((t) => Se(e, t, n));
      }
      class Te {
        constructor() {
          ((this._notifyingListeners = !1),
            (this._scopeListeners = []),
            (this._eventProcessors = []),
            (this._breadcrumbs = []),
            (this._attachments = []),
            (this._user = {}),
            (this._tags = {}),
            (this._attributes = {}),
            (this._extra = {}),
            (this._contexts = {}),
            (this._sdkProcessingMetadata = {}),
            (this._propagationContext = {
              traceId: le(),
              sampleRand: Math.random(),
            }));
        }
        clone() {
          const e = new Te();
          return (
            (e._breadcrumbs = [...this._breadcrumbs]),
            (e._tags = { ...this._tags }),
            (e._attributes = { ...this._attributes }),
            (e._extra = { ...this._extra }),
            (e._contexts = { ...this._contexts }),
            this._contexts.flags &&
              (e._contexts.flags = {
                values: [...this._contexts.flags.values],
              }),
            (e._user = this._user),
            (e._level = this._level),
            (e._session = this._session),
            (e._transactionName = this._transactionName),
            (e._fingerprint = this._fingerprint),
            (e._eventProcessors = [...this._eventProcessors]),
            (e._attachments = [...this._attachments]),
            (e._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }),
            (e._propagationContext = { ...this._propagationContext }),
            (e._client = this._client),
            (e._lastEventId = this._lastEventId),
            fe(e, pe(this)),
            e
          );
        }
        setClient(e) {
          this._client = e;
        }
        setLastEventId(e) {
          this._lastEventId = e;
        }
        getClient() {
          return this._client;
        }
        lastEventId() {
          return this._lastEventId;
        }
        addScopeListener(e) {
          this._scopeListeners.push(e);
        }
        addEventProcessor(e) {
          return (this._eventProcessors.push(e), this);
        }
        setUser(e) {
          return (
            (this._user = e || {
              email: void 0,
              id: void 0,
              ip_address: void 0,
              username: void 0,
            }),
            this._session && ce(this._session, { user: e }),
            this._notifyScopeListeners(),
            this
          );
        }
        getUser() {
          return this._user;
        }
        setTags(e) {
          return (
            (this._tags = { ...this._tags, ...e }),
            this._notifyScopeListeners(),
            this
          );
        }
        setTag(e, t) {
          return this.setTags({ [e]: t });
        }
        setAttributes(e) {
          return (
            (this._attributes = { ...this._attributes, ...e }),
            this._notifyScopeListeners(),
            this
          );
        }
        setAttribute(e, t) {
          return this.setAttributes({ [e]: t });
        }
        removeAttribute(e) {
          return (
            e in this._attributes &&
              (delete this._attributes[e], this._notifyScopeListeners()),
            this
          );
        }
        setExtras(e) {
          return (
            (this._extra = { ...this._extra, ...e }),
            this._notifyScopeListeners(),
            this
          );
        }
        setExtra(e, t) {
          return (
            (this._extra = { ...this._extra, [e]: t }),
            this._notifyScopeListeners(),
            this
          );
        }
        setFingerprint(e) {
          return ((this._fingerprint = e), this._notifyScopeListeners(), this);
        }
        setLevel(e) {
          return ((this._level = e), this._notifyScopeListeners(), this);
        }
        setTransactionName(e) {
          return (
            (this._transactionName = e),
            this._notifyScopeListeners(),
            this
          );
        }
        setContext(e, t) {
          return (
            null === t ? delete this._contexts[e] : (this._contexts[e] = t),
            this._notifyScopeListeners(),
            this
          );
        }
        setSession(e) {
          return (
            e ? (this._session = e) : delete this._session,
            this._notifyScopeListeners(),
            this
          );
        }
        getSession() {
          return this._session;
        }
        update(e) {
          if (!e) return this;
          const t = "function" == typeof e ? e(this) : e,
            n = t instanceof Te ? t.getScopeData() : j(t) ? e : void 0,
            {
              tags: r,
              attributes: i,
              extra: o,
              user: s,
              contexts: a,
              level: c,
              fingerprint: u = [],
              propagationContext: l,
            } = n || {};
          return (
            (this._tags = { ...this._tags, ...r }),
            (this._attributes = { ...this._attributes, ...i }),
            (this._extra = { ...this._extra, ...o }),
            (this._contexts = { ...this._contexts, ...a }),
            s && Object.keys(s).length && (this._user = s),
            c && (this._level = c),
            u.length && (this._fingerprint = u),
            l && (this._propagationContext = l),
            this
          );
        }
        clear() {
          return (
            (this._breadcrumbs = []),
            (this._tags = {}),
            (this._attributes = {}),
            (this._extra = {}),
            (this._user = {}),
            (this._contexts = {}),
            (this._level = void 0),
            (this._transactionName = void 0),
            (this._fingerprint = void 0),
            (this._session = void 0),
            fe(this, void 0),
            (this._attachments = []),
            this.setPropagationContext({
              traceId: le(),
              sampleRand: Math.random(),
            }),
            this._notifyScopeListeners(),
            this
          );
        }
        addBreadcrumb(e, t) {
          const n = "number" == typeof t ? t : 100;
          if (n <= 0) return this;
          const r = {
            timestamp: se(),
            ...e,
            message: e.message ? xe(e.message, 2048) : e.message,
          };
          return (
            this._breadcrumbs.push(r),
            this._breadcrumbs.length > n &&
              ((this._breadcrumbs = this._breadcrumbs.slice(-n)),
              this._client?.recordDroppedEvent("buffer_overflow", "log_item")),
            this._notifyScopeListeners(),
            this
          );
        }
        getLastBreadcrumb() {
          return this._breadcrumbs[this._breadcrumbs.length - 1];
        }
        clearBreadcrumbs() {
          return ((this._breadcrumbs = []), this._notifyScopeListeners(), this);
        }
        addAttachment(e) {
          return (this._attachments.push(e), this);
        }
        clearAttachments() {
          return ((this._attachments = []), this);
        }
        getScopeData() {
          return {
            breadcrumbs: this._breadcrumbs,
            attachments: this._attachments,
            contexts: this._contexts,
            tags: this._tags,
            attributes: this._attributes,
            extra: this._extra,
            user: this._user,
            level: this._level,
            fingerprint: this._fingerprint || [],
            eventProcessors: this._eventProcessors,
            propagationContext: this._propagationContext,
            sdkProcessingMetadata: this._sdkProcessingMetadata,
            transactionName: this._transactionName,
            span: pe(this),
          };
        }
        setSDKProcessingMetadata(e) {
          return (
            (this._sdkProcessingMetadata = ue(
              this._sdkProcessingMetadata,
              e,
              2,
            )),
            this
          );
        }
        setPropagationContext(e) {
          return ((this._propagationContext = e), this);
        }
        getPropagationContext() {
          return this._propagationContext;
        }
        captureException(e, t) {
          const n = t?.event_id || ee();
          if (!this._client)
            return (
              y &&
                U(
                  "No client configured on scope - will not capture exception!",
                ),
              n
            );
          const r = new Error("Sentry syntheticException");
          return (
            this._client.captureException(
              e,
              {
                originalException: e,
                syntheticException: r,
                ...t,
                event_id: n,
              },
              this,
            ),
            n
          );
        }
        captureMessage(e, t, n) {
          const r = n?.event_id || ee();
          if (!this._client)
            return (
              y &&
                U("No client configured on scope - will not capture message!"),
              r
            );
          const i = n?.syntheticException ?? new Error(e);
          return (
            this._client.captureMessage(
              e,
              t,
              {
                originalException: e,
                syntheticException: i,
                ...n,
                event_id: r,
              },
              this,
            ),
            r
          );
        }
        captureEvent(e, t) {
          const n = t?.event_id || ee();
          return this._client
            ? (this._client.captureEvent(e, { ...t, event_id: n }, this), n)
            : (y &&
                U("No client configured on scope - will not capture event!"),
              n);
        }
        _notifyScopeListeners() {
          this._notifyingListeners ||
            ((this._notifyingListeners = !0),
            this._scopeListeners.forEach((e) => {
              e(this);
            }),
            (this._notifyingListeners = !1));
        }
      }
      class Ce {
        constructor(e, t) {
          let n, r;
          ((n = e || new Te()),
            (r = t || new Te()),
            (this._stack = [{ scope: n }]),
            (this._isolationScope = r));
        }
        withScope(e) {
          const t = this._pushScope();
          let n;
          try {
            n = e(t);
          } catch (e) {
            throw (this._popScope(), e);
          }
          return C(n)
            ? n.then(
                (e) => (this._popScope(), e),
                (e) => {
                  throw (this._popScope(), e);
                },
              )
            : (this._popScope(), n);
        }
        getClient() {
          return this.getStackTop().client;
        }
        getScope() {
          return this.getStackTop().scope;
        }
        getIsolationScope() {
          return this._isolationScope;
        }
        getStackTop() {
          return this._stack[this._stack.length - 1];
        }
        _pushScope() {
          const e = this.getScope().clone();
          return (this._stack.push({ client: this.getClient(), scope: e }), e);
        }
        _popScope() {
          return !(this._stack.length <= 1 || !this._stack.pop());
        }
      }
      function Oe() {
        const e = m(p());
        return (e.stack =
          e.stack ||
          new Ce(
            g("defaultCurrentScope", () => new Te()),
            g("defaultIsolationScope", () => new Te()),
          ));
      }
      function Ie(e) {
        return Oe().withScope(e);
      }
      function Pe(e, t) {
        const n = Oe();
        return n.withScope(() => ((n.getStackTop().scope = e), t(e)));
      }
      function Ae(e) {
        return Oe().withScope(() => e(Oe().getIsolationScope()));
      }
      function Me(e) {
        const t = m(e);
        return t.acs
          ? t.acs
          : {
              withIsolationScope: Ae,
              withScope: Ie,
              withSetScope: Pe,
              withSetIsolationScope: (e, t) => Ae(t),
              getCurrentScope: () => Oe().getScope(),
              getIsolationScope: () => Oe().getIsolationScope(),
            };
      }
      function Re() {
        return Me(p()).getCurrentScope();
      }
      function De() {
        return Me(p()).getIsolationScope();
      }
      function Fe() {
        return Re().getClient();
      }
      function Ne(e) {
        const t = e.getPropagationContext(),
          { traceId: n, parentSpanId: r, propagationSpanId: i } = t,
          o = { trace_id: n, span_id: i || de() };
        return (r && (o.parent_span_id = r), o);
      }
      const $e = /^o(\d+)\./,
        Le = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
      function qe(e, t = !1) {
        const {
          host: n,
          path: r,
          pass: i,
          port: o,
          projectId: s,
          protocol: a,
          publicKey: c,
        } = e;
        return `${a}://${c}${t && i ? `:${i}` : ""}@${n}${o ? `:${o}` : ""}/${r ? `${r}/` : r}${s}`;
      }
      function Be(e) {
        return {
          protocol: e.protocol,
          publicKey: e.publicKey || "",
          pass: e.pass || "",
          host: e.host,
          port: e.port || "",
          path: e.path || "",
          projectId: e.projectId,
        };
      }
      function Ke(e) {
        const t = e.getOptions(),
          { host: n } = e.getDsn() || {};
        let r;
        return (
          t.orgId
            ? (r = String(t.orgId))
            : n &&
              (r = (function (e) {
                const t = e.match($e);
                return t?.[1];
              })(n)),
          r
        );
      }
      function Ue(e, t = 100, n = 1 / 0) {
        try {
          return Ve("", e, t, n);
        } catch (e) {
          return { ERROR: `**non-serializable** (${e})` };
        }
      }
      function ze(e, t = 3, n = 102400) {
        const r = Ue(e, t);
        return (
          (i = r),
          (function (e) {
            return ~-encodeURI(e).split(/%..|./).length;
          })(JSON.stringify(i)) > n
            ? ze(e, t - 1, n)
            : r
        );
        var i;
      }
      function Ve(
        e,
        t,
        n = 1 / 0,
        r = 1 / 0,
        i = (function () {
          const e = new WeakSet();
          return [
            function (t) {
              return !!e.has(t) || (e.add(t), !1);
            },
            function (t) {
              e.delete(t);
            },
          ];
        })(),
      ) {
        const [o, s] = i;
        if (
          null == t ||
          ["boolean", "string"].includes(typeof t) ||
          ("number" == typeof t && Number.isFinite(t))
        )
          return t;
        const a = (function (e, t) {
          try {
            if ("domain" === e && t && "object" == typeof t && t._events)
              return "[Domain]";
            if ("domainEmitter" === e) return "[DomainEmitter]";
            if ("undefined" != typeof global && t === global) return "[Global]";
            if ("undefined" != typeof window && t === window) return "[Window]";
            if ("undefined" != typeof document && t === document)
              return "[Document]";
            if (I(t)) return ke(t);
            if (
              j((n = t)) &&
              "nativeEvent" in n &&
              "preventDefault" in n &&
              "stopPropagation" in n
            )
              return "[SyntheticEvent]";
            if ("number" == typeof t && !Number.isFinite(t)) return `[${t}]`;
            if ("function" == typeof t) return `[Function: ${we(t)}]`;
            if ("symbol" == typeof t) return `[${String(t)}]`;
            if ("bigint" == typeof t) return `[BigInt: ${String(t)}]`;
            const r = (function (e) {
              const t = Object.getPrototypeOf(e);
              return t?.constructor ? t.constructor.name : "null prototype";
            })(t);
            return /^HTML(\w*)Element$/.test(r)
              ? `[HTMLElement: ${r}]`
              : `[object ${r}]`;
          } catch (e) {
            return `**non-serializable** (${e})`;
          }
          var n;
        })(e, t);
        if (!a.startsWith("[object ")) return a;
        if (t.__sentry_skip_normalization__) return t;
        const c =
          "number" == typeof t.__sentry_override_normalization_depth__
            ? t.__sentry_override_normalization_depth__
            : n;
        if (0 === c) return a.replace("object ", "");
        if (o(t)) return "[Circular ~]";
        const u = t;
        if (u && "function" == typeof u.toJSON)
          try {
            return Ve("", u.toJSON(), c - 1, r, i);
          } catch {}
        const l = Array.isArray(t) ? [] : {};
        let d = 0;
        const h = Y(t);
        for (const e in h) {
          if (!Object.prototype.hasOwnProperty.call(h, e)) continue;
          if (d >= r) {
            l[e] = "[MaxProperties ~]";
            break;
          }
          const t = h[e];
          ((l[e] = Ve(e, t, c - 1, r, i)), d++);
        }
        return (s(t), l);
      }
      function We(e, t = []) {
        return [e, t];
      }
      function He(e, t) {
        const [n, r] = e;
        return [n, [...r, t]];
      }
      function Ge(e, t) {
        const n = e[1];
        for (const e of n) if (t(e, e[0].type)) return !0;
        return !1;
      }
      function Ye(e) {
        const t = m(f);
        return t.encodePolyfill
          ? t.encodePolyfill(e)
          : new TextEncoder().encode(e);
      }
      function Xe(e) {
        const [t, n] = e;
        let r = JSON.stringify(t);
        function i(e) {
          "string" == typeof r
            ? (r = "string" == typeof e ? r + e : [Ye(r), e])
            : r.push("string" == typeof e ? Ye(e) : e);
        }
        for (const e of n) {
          const [t, n] = e;
          if (
            (i(`\n${JSON.stringify(t)}\n`),
            "string" == typeof n || n instanceof Uint8Array)
          )
            i(n);
          else {
            let e;
            try {
              e = JSON.stringify(n);
            } catch {
              e = JSON.stringify(Ue(n));
            }
            i(e);
          }
        }
        return "string" == typeof r
          ? r
          : (function (e) {
              const t = e.reduce((e, t) => e + t.length, 0),
                n = new Uint8Array(t);
              let r = 0;
              for (const t of e) (n.set(t, r), (r += t.length));
              return n;
            })(r);
      }
      function Qe(e) {
        const t = "string" == typeof e.data ? Ye(e.data) : e.data;
        return [
          {
            type: "attachment",
            length: t.length,
            filename: e.filename,
            content_type: e.contentType,
            attachment_type: e.attachmentType,
          },
          t,
        ];
      }
      const Je = {
        session: "session",
        sessions: "session",
        attachment: "attachment",
        transaction: "transaction",
        event: "error",
        client_report: "internal",
        user_report: "default",
        profile: "profile",
        profile_chunk: "profile",
        replay_event: "replay",
        replay_recording: "replay",
        check_in: "monitor",
        feedback: "feedback",
        span: "span",
        raw_security: "security",
        log: "log_item",
        metric: "metric",
        trace_metric: "metric",
      };
      function Ze(e) {
        return Je[e];
      }
      function et(e) {
        if (!e?.sdk) return;
        const { name: t, version: n } = e.sdk;
        return { name: t, version: n };
      }
      const tt = [];
      function nt(e, t) {
        for (const n of t) n?.afterAllSetup && n.afterAllSetup(e);
      }
      function rt(e, t, n) {
        if (n[t.name])
          y &&
            K(
              `Integration skipped because it was already installed: ${t.name}`,
            );
        else {
          if (
            ((n[t.name] = t),
            tt.includes(t.name) ||
              "function" != typeof t.setupOnce ||
              (t.setupOnce(), tt.push(t.name)),
            t.setup && "function" == typeof t.setup && t.setup(e),
            "function" == typeof t.preprocessEvent)
          ) {
            const n = t.preprocessEvent.bind(t);
            e.on("preprocessEvent", (t, r) => n(t, r, e));
          }
          if ("function" == typeof t.processEvent) {
            const n = t.processEvent.bind(t),
              r = Object.assign((t, r) => n(t, r, e), { id: t.name });
            e.addEventProcessor(r);
          }
          y && K(`Integration installed: ${t.name}`);
        }
      }
      function it(e, t) {
        const n =
          t ??
          (function (e) {
            return ot().get(e);
          })(e) ??
          [];
        if (0 === n.length) return;
        const r = e.getOptions(),
          i = (function (e, t, n, r) {
            const i = {};
            return (
              t?.sdk && (i.sdk = { name: t.sdk.name, version: t.sdk.version }),
              n && r && (i.dsn = qe(r)),
              We(i, [
                ((o = e),
                [
                  {
                    type: "log",
                    item_count: o.length,
                    content_type: "application/vnd.sentry.items.log+json",
                  },
                  { items: o },
                ]),
              ])
            );
            var o;
          })(n, r._metadata, r.tunnel, e.getDsn());
        (ot().set(e, []), e.emit("flushLogs"), e.sendEnvelope(i));
      }
      function ot() {
        return g("clientToLogBufferMap", () => new WeakMap());
      }
      function st(e, t) {
        const n =
          t ??
          (function (e) {
            return at().get(e);
          })(e) ??
          [];
        if (0 === n.length) return;
        const r = e.getOptions(),
          i = (function (e, t, n, r) {
            const i = {};
            return (
              t?.sdk && (i.sdk = { name: t.sdk.name, version: t.sdk.version }),
              n && r && (i.dsn = qe(r)),
              We(i, [
                ((o = e),
                [
                  {
                    type: "trace_metric",
                    item_count: o.length,
                    content_type:
                      "application/vnd.sentry.items.trace-metric+json",
                  },
                  { items: o },
                ]),
              ])
            );
            var o;
          })(n, r._metadata, r.tunnel, e.getDsn());
        (at().set(e, []), e.emit("flushMetrics"), e.sendEnvelope(i));
      }
      function at() {
        return g("clientToMetricBufferMap", () => new WeakMap());
      }
      const ct = "sentry.profile_id",
        ut = "sentry.exclusive_time",
        lt = /^sentry-/;
      function dt(e) {
        return e
          .split(",")
          .map((e) => {
            const t = e.indexOf("=");
            return -1 === t
              ? []
              : [e.slice(0, t), e.slice(t + 1)].map((e) => {
                  try {
                    return decodeURIComponent(e.trim());
                  } catch {
                    return;
                  }
                });
          })
          .reduce((e, [t, n]) => (t && n && (e[t] = n), e), {});
      }
      function ht(e) {
        if (e) {
          if (
            "object" == typeof e &&
            "deref" in e &&
            "function" == typeof e.deref
          )
            try {
              return e.deref();
            } catch {
              return;
            }
          return e;
        }
      }
      function ft(e) {
        const t = e;
        return {
          scope: t._sentryScope,
          isolationScope: ht(t._sentryIsolationScope),
        };
      }
      let pt = !1;
      function mt(e) {
        const { spanId: t, traceId: n, isRemote: r } = e.spanContext(),
          i = r ? t : bt(e).parent_span_id,
          o = ft(e).scope;
        return {
          parent_span_id: i,
          span_id: r ? o?.getPropagationContext().propagationSpanId || de() : t,
          trace_id: n,
        };
      }
      function gt(e) {
        return e && e.length > 0
          ? e.map(
              ({
                context: { spanId: e, traceId: t, traceFlags: n, ...r },
                attributes: i,
              }) => ({
                span_id: e,
                trace_id: t,
                sampled: 1 === n,
                attributes: i,
                ...r,
              }),
            )
          : void 0;
      }
      function yt(e) {
        return "number" == typeof e
          ? vt(e)
          : Array.isArray(e)
            ? e[0] + e[1] / 1e9
            : e instanceof Date
              ? vt(e.getTime())
              : ae();
      }
      function vt(e) {
        return e > 9999999999 ? e / 1e3 : e;
      }
      function bt(e) {
        if (
          (function (e) {
            return "function" == typeof e.getSpanJSON;
          })(e)
        )
          return e.getSpanJSON();
        const { spanId: t, traceId: n } = e.spanContext();
        if (
          (function (e) {
            const t = e;
            return !!(
              t.attributes &&
              t.startTime &&
              t.name &&
              t.endTime &&
              t.status
            );
          })(e)
        ) {
          const {
            attributes: r,
            startTime: i,
            name: o,
            endTime: s,
            status: a,
            links: c,
          } = e;
          return {
            span_id: t,
            trace_id: n,
            data: r,
            description: o,
            parent_span_id:
              "parentSpanId" in e
                ? e.parentSpanId
                : "parentSpanContext" in e
                  ? e.parentSpanContext?.spanId
                  : void 0,
            start_timestamp: yt(i),
            timestamp: yt(s) || void 0,
            status: wt(a),
            op: r["sentry.op"],
            origin: r["sentry.origin"],
            links: gt(c),
          };
        }
        return { span_id: t, trace_id: n, start_timestamp: 0, data: {} };
      }
      function wt(e) {
        if (e && 0 !== e.code)
          return 1 === e.code ? "ok" : e.message || "internal_error";
      }
      function _t(e) {
        return e._sentryRootSpan || e;
      }
      function kt() {
        pt ||
          ($(() => {
            console.warn(
              "[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.",
            );
          }),
          (pt = !0));
      }
      function xt(e, t) {
        const n = t.getOptions(),
          { publicKey: r } = t.getDsn() || {},
          i = {
            environment: n.environment || d,
            release: n.release,
            public_key: r,
            trace_id: e,
            org_id: Ke(t),
          };
        return (t.emit("createDsc", i), i);
      }
      function Et(e) {
        const t = Fe();
        if (!t) return {};
        const n = _t(e),
          r = bt(n),
          i = r.data,
          o = n.spanContext().traceState,
          s =
            o?.get("sentry.sample_rate") ??
            i["sentry.sample_rate"] ??
            i["sentry.previous_trace_sample_rate"];
        function a(e) {
          return (
            ("number" != typeof s && "string" != typeof s) ||
              (e.sample_rate = `${s}`),
            e
          );
        }
        const c = n._frozenDsc;
        if (c) return a(c);
        const u = o?.get("sentry.dsc"),
          l =
            u &&
            (function (e) {
              const t = (function (e) {
                if (e && (x(e) || Array.isArray(e)))
                  return Array.isArray(e)
                    ? e.reduce((e, t) => {
                        const n = dt(t);
                        return (
                          Object.entries(n).forEach(([t, n]) => {
                            e[t] = n;
                          }),
                          e
                        );
                      }, {})
                    : dt(e);
              })(e);
              if (!t) return;
              const n = Object.entries(t).reduce(
                (e, [t, n]) => (t.match(lt) && (e[t.slice(7)] = n), e),
                {},
              );
              return Object.keys(n).length > 0 ? n : void 0;
            })(u);
        if (l) return a(l);
        const d = xt(e.spanContext().traceId, t),
          h = i["sentry.source"],
          f = r.description;
        return (
          "url" !== h && f && (d.transaction = f),
          (function () {
            if ("boolean" == typeof __SENTRY_TRACING__ && !__SENTRY_TRACING__)
              return !1;
            const e = Fe()?.getOptions();
            return !(!e || (null == e.tracesSampleRate && !e.tracesSampler));
          })() &&
            ((d.sampled = String(
              (function (e) {
                const { traceFlags: t } = e.spanContext();
                return 1 === t;
              })(n),
            )),
            (d.sample_rand =
              o?.get("sentry.sample_rand") ??
              ft(n).scope?.getPropagationContext().sampleRand.toString())),
          a(d),
          t.emit("createDsc", d, n),
          d
        );
      }
      function St(e) {
        return new Tt((t) => {
          t(e);
        });
      }
      function jt(e) {
        return new Tt((t, n) => {
          n(e);
        });
      }
      class Tt {
        constructor(e) {
          ((this._state = 0), (this._handlers = []), this._runExecutor(e));
        }
        then(e, t) {
          return new Tt((n, r) => {
            (this._handlers.push([
              !1,
              (t) => {
                if (e)
                  try {
                    n(e(t));
                  } catch (e) {
                    r(e);
                  }
                else n(t);
              },
              (e) => {
                if (t)
                  try {
                    n(t(e));
                  } catch (e) {
                    r(e);
                  }
                else r(e);
              },
            ]),
              this._executeHandlers());
          });
        }
        catch(e) {
          return this.then((e) => e, e);
        }
        finally(e) {
          return new Tt((t, n) => {
            let r, i;
            return this.then(
              (t) => {
                ((i = !1), (r = t), e && e());
              },
              (t) => {
                ((i = !0), (r = t), e && e());
              },
            ).then(() => {
              i ? n(r) : t(r);
            });
          });
        }
        _executeHandlers() {
          if (0 === this._state) return;
          const e = this._handlers.slice();
          ((this._handlers = []),
            e.forEach((e) => {
              e[0] ||
                (1 === this._state && e[1](this._value),
                2 === this._state && e[2](this._value),
                (e[0] = !0));
            }));
        }
        _runExecutor(e) {
          const t = (e, t) => {
              0 === this._state &&
                (C(t)
                  ? t.then(n, r)
                  : ((this._state = e),
                    (this._value = t),
                    this._executeHandlers()));
            },
            n = (e) => {
              t(1, e);
            },
            r = (e) => {
              t(2, e);
            };
          try {
            e(n, r);
          } catch (e) {
            r(e);
          }
        }
      }
      const Ct = Symbol.for("SentryBufferFullError");
      function Ot(e = 100) {
        const t = new Set();
        function n(e) {
          t.delete(e);
        }
        return {
          get $() {
            return Array.from(t);
          },
          add: function (r) {
            if (!(t.size < e)) return jt(Ct);
            const i = r();
            return (
              t.add(i),
              i.then(
                () => n(i),
                () => n(i),
              ),
              i
            );
          },
          drain: function (e) {
            if (!t.size) return St(!0);
            const n = Promise.allSettled(Array.from(t)).then(() => !0);
            if (!e) return n;
            const r = [n, new Promise((t) => setTimeout(() => t(!1), e))];
            return Promise.race(r);
          },
        };
      }
      function It(e, t, n = Ot(e.bufferSize || 64)) {
        let r = {};
        return {
          send: function (i) {
            const o = [];
            if (
              (Ge(i, (t, n) => {
                const i = Ze(n);
                !(function (e, t, n = Date.now()) {
                  return (
                    (function (e, t) {
                      return e[t] || e.all || 0;
                    })(e, t) > n
                  );
                })(r, i)
                  ? o.push(t)
                  : e.recordDroppedEvent("ratelimit_backoff", i);
              }),
              0 === o.length)
            )
              return Promise.resolve({});
            const s = We(i[0], o),
              a = (t) => {
                Ge(s, (n, r) => {
                  e.recordDroppedEvent(t, Ze(r));
                });
              };
            return n
              .add(() =>
                t({ body: Xe(s) }).then(
                  (e) => (
                    void 0 !== e.statusCode &&
                      (e.statusCode < 200 || e.statusCode >= 300) &&
                      y &&
                      U(
                        `Sentry responded with status code ${e.statusCode} to sent event.`,
                      ),
                    (r = (function (
                      e,
                      { statusCode: t, headers: n },
                      r = Date.now(),
                    ) {
                      const i = { ...e },
                        o = n?.["x-sentry-rate-limits"],
                        s = n?.["retry-after"];
                      if (o)
                        for (const e of o.trim().split(",")) {
                          const [t, n, , , o] = e.split(":", 5),
                            s = parseInt(t, 10),
                            a = 1e3 * (isNaN(s) ? 60 : s);
                          if (n)
                            for (const e of n.split(";"))
                              ("metric_bucket" === e &&
                                o &&
                                !o.split(";").includes("custom")) ||
                                (i[e] = r + a);
                          else i.all = r + a;
                        }
                      else
                        s
                          ? (i.all =
                              r +
                              (function (e, t = Date.now()) {
                                const n = parseInt(`${e}`, 10);
                                if (!isNaN(n)) return 1e3 * n;
                                const r = Date.parse(`${e}`);
                                return isNaN(r) ? 6e4 : r - t;
                              })(s, r))
                          : 429 === t && (i.all = r + 6e4);
                      return i;
                    })(r, e)),
                    e
                  ),
                  (e) => {
                    throw (
                      a("network_error"),
                      y && z("Encountered error running transport request:", e),
                      e
                    );
                  },
                ),
              )
              .then(
                (e) => e,
                (e) => {
                  if (e === Ct)
                    return (
                      y && z("Skipped sending event because buffer is full."),
                      a("queue_overflow"),
                      Promise.resolve({})
                    );
                  throw e;
                },
              );
          },
          flush: (e) => n.drain(e),
        };
      }
      function Pt(e) {
        const t = [];
        e.message && t.push(e.message);
        try {
          const n = e.exception.values[e.exception.values.length - 1];
          n?.value &&
            (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
        } catch {}
        return t;
      }
      function At(e, t, n, r = 0) {
        try {
          const i = Mt(t, n, e, r);
          return C(i) ? i : St(i);
        } catch (e) {
          return jt(e);
        }
      }
      function Mt(e, t, n, r) {
        const i = n[r];
        if (!e || !i) return e;
        const o = i({ ...e }, t);
        return (
          y &&
            null === o &&
            K(`Event processor "${i.id || "?"}" dropped event`),
          C(o) ? o.then((e) => Mt(e, t, n, r + 1)) : Mt(o, t, n, r + 1)
        );
      }
      function Rt(e, t) {
        const {
          extra: n,
          tags: r,
          attributes: i,
          user: o,
          contexts: s,
          level: a,
          sdkProcessingMetadata: c,
          breadcrumbs: u,
          fingerprint: l,
          eventProcessors: d,
          attachments: h,
          propagationContext: f,
          transactionName: p,
          span: m,
        } = t;
        (Dt(e, "extra", n),
          Dt(e, "tags", r),
          Dt(e, "attributes", i),
          Dt(e, "user", o),
          Dt(e, "contexts", s),
          (e.sdkProcessingMetadata = ue(e.sdkProcessingMetadata, c, 2)),
          a && (e.level = a),
          p && (e.transactionName = p),
          m && (e.span = m),
          u.length && (e.breadcrumbs = [...e.breadcrumbs, ...u]),
          l.length && (e.fingerprint = [...e.fingerprint, ...l]),
          d.length && (e.eventProcessors = [...e.eventProcessors, ...d]),
          h.length && (e.attachments = [...e.attachments, ...h]),
          (e.propagationContext = { ...e.propagationContext, ...f }));
      }
      function Dt(e, t, n) {
        e[t] = ue(e[t], n, 1);
      }
      let Ft, Nt, $t, Lt;
      function qt(e, t, n, r, i, o) {
        const { normalizeDepth: s = 3, normalizeMaxBreadth: a = 1e3 } = e,
          c = {
            ...t,
            event_id: t.event_id || n.event_id || ee(),
            timestamp: t.timestamp || se(),
          },
          u = n.integrations || e.integrations.map((e) => e.name);
        (!(function (e, t) {
          const { environment: n, release: r, dist: i, maxValueLength: o } = t;
          ((e.environment = e.environment || n || d),
            !e.release && r && (e.release = r),
            !e.dist && i && (e.dist = i));
          const s = e.request;
          (s?.url && o && (s.url = xe(s.url, o)),
            o &&
              e.exception?.values?.forEach((e) => {
                e.value && (e.value = xe(e.value, o));
              }));
        })(c, e),
          (function (e, t) {
            t.length > 0 &&
              ((e.sdk = e.sdk || {}),
              (e.sdk.integrations = [...(e.sdk.integrations || []), ...t]));
          })(c, u),
          i && i.emit("applyFrameMetadata", t),
          void 0 === t.type &&
            (function (e, t) {
              const n = (function (e) {
                const t = f._sentryDebugIds,
                  n = f._debugIds;
                if (!t && !n) return {};
                const r = t ? Object.keys(t) : [],
                  i = n ? Object.keys(n) : [];
                if (Lt && r.length === Nt && i.length === $t) return Lt;
                ((Nt = r.length), ($t = i.length), (Lt = {}), Ft || (Ft = {}));
                const o = (t, n) => {
                  for (const r of t) {
                    const t = n[r],
                      i = Ft?.[r];
                    if (i && Lt && t)
                      ((Lt[i[0]] = t), Ft && (Ft[r] = [i[0], t]));
                    else if (t) {
                      const n = e(r);
                      for (let e = n.length - 1; e >= 0; e--) {
                        const i = n[e],
                          o = i?.filename;
                        if (o && Lt && Ft) {
                          ((Lt[o] = t), (Ft[r] = [o, t]));
                          break;
                        }
                      }
                    }
                  }
                };
                return (t && o(r, t), n && o(i, n), Lt);
              })(t);
              e.exception?.values?.forEach((e) => {
                e.stacktrace?.frames?.forEach((e) => {
                  e.filename && (e.debug_id = n[e.filename]);
                });
              });
            })(c, e.stackParser));
        const l = (function (e, t) {
          if (!t) return e;
          const n = e ? e.clone() : new Te();
          return (n.update(t), n);
        })(r, n.captureContext);
        n.mechanism && ie(c, n.mechanism);
        const h = i ? i.getEventProcessors() : [],
          p = g("globalScope", () => new Te()).getScopeData();
        (o && Rt(p, o.getScopeData()), l && Rt(p, l.getScopeData()));
        const m = [...(n.attachments || []), ...p.attachments];
        return (
          m.length && (n.attachments = m),
          (function (e, t) {
            const {
              fingerprint: n,
              span: r,
              breadcrumbs: i,
              sdkProcessingMetadata: o,
            } = t;
            (!(function (e, t) {
              const {
                extra: n,
                tags: r,
                user: i,
                contexts: o,
                level: s,
                transactionName: a,
              } = t;
              (Object.keys(n).length && (e.extra = { ...n, ...e.extra }),
                Object.keys(r).length && (e.tags = { ...r, ...e.tags }),
                Object.keys(i).length && (e.user = { ...i, ...e.user }),
                Object.keys(o).length && (e.contexts = { ...o, ...e.contexts }),
                s && (e.level = s),
                a && "transaction" !== e.type && (e.transaction = a));
            })(e, t),
              r &&
                (function (e, t) {
                  ((e.contexts = { trace: mt(t), ...e.contexts }),
                    (e.sdkProcessingMetadata = {
                      dynamicSamplingContext: Et(t),
                      ...e.sdkProcessingMetadata,
                    }));
                  const n = bt(_t(t)).description;
                  n &&
                    !e.transaction &&
                    "transaction" === e.type &&
                    (e.transaction = n);
                })(e, r),
              (function (e, t) {
                ((e.fingerprint = e.fingerprint
                  ? Array.isArray(e.fingerprint)
                    ? e.fingerprint
                    : [e.fingerprint]
                  : []),
                  t && (e.fingerprint = e.fingerprint.concat(t)),
                  e.fingerprint.length || delete e.fingerprint);
              })(e, n),
              (function (e, t) {
                const n = [...(e.breadcrumbs || []), ...t];
                e.breadcrumbs = n.length ? n : void 0;
              })(e, i),
              (function (e, t) {
                e.sdkProcessingMetadata = { ...e.sdkProcessingMetadata, ...t };
              })(e, o));
          })(c, p),
          At([...h, ...p.eventProcessors], c, n).then(
            (e) => (
              e &&
                (function (e) {
                  const t = {};
                  if (
                    (e.exception?.values?.forEach((e) => {
                      e.stacktrace?.frames?.forEach((e) => {
                        e.debug_id &&
                          (e.abs_path
                            ? (t[e.abs_path] = e.debug_id)
                            : e.filename && (t[e.filename] = e.debug_id),
                          delete e.debug_id);
                      });
                    }),
                    0 === Object.keys(t).length)
                  )
                    return;
                  ((e.debug_meta = e.debug_meta || {}),
                    (e.debug_meta.images = e.debug_meta.images || []));
                  const n = e.debug_meta.images;
                  Object.entries(t).forEach(([e, t]) => {
                    n.push({ type: "sourcemap", code_file: e, debug_id: t });
                  });
                })(e),
              "number" == typeof s && s > 0
                ? (function (e, t, n) {
                    if (!e) return null;
                    const r = {
                      ...e,
                      ...(e.breadcrumbs && {
                        breadcrumbs: e.breadcrumbs.map((e) => ({
                          ...e,
                          ...(e.data && { data: Ue(e.data, t, n) }),
                        })),
                      }),
                      ...(e.user && { user: Ue(e.user, t, n) }),
                      ...(e.contexts && { contexts: Ue(e.contexts, t, n) }),
                      ...(e.extra && { extra: Ue(e.extra, t, n) }),
                    };
                    return (
                      e.contexts?.trace &&
                        r.contexts &&
                        ((r.contexts.trace = e.contexts.trace),
                        e.contexts.trace.data &&
                          (r.contexts.trace.data = Ue(
                            e.contexts.trace.data,
                            t,
                            n,
                          ))),
                      e.spans &&
                        (r.spans = e.spans.map((e) => ({
                          ...e,
                          ...(e.data && { data: Ue(e.data, t, n) }),
                        }))),
                      e.contexts?.flags &&
                        r.contexts &&
                        (r.contexts.flags = Ue(e.contexts.flags, 3, n)),
                      r
                    );
                  })(e, s, a)
                : e
            ),
          )
        );
      }
      const Bt = [
        "user",
        "level",
        "extra",
        "contexts",
        "tags",
        "fingerprint",
        "propagationContext",
      ];
      function Kt(e) {
        K(
          `Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`,
        );
      }
      function Ut(e, t) {
        if (!t?.length || !e.description) return !1;
        for (const r of t) {
          if ("string" == typeof (n = r) || n instanceof RegExp) {
            if (Se(e.description, r)) return (y && Kt(e), !0);
            continue;
          }
          if (!r.name && !r.op) continue;
          const t = !r.name || Se(e.description, r.name),
            i = !r.op || (e.op && Se(e.op, r.op));
          if (t && i) return (y && Kt(e), !0);
        }
        var n;
        return !1;
      }
      function zt(e, t) {
        const n = t.parent_span_id,
          r = t.span_id;
        if (n)
          for (const t of e) t.parent_span_id === r && (t.parent_span_id = n);
      }
      const Vt = "Not capturing exception because it's already been captured.",
        Wt = "Discarded session because of missing or non-string release",
        Ht = Symbol.for("SentryInternalError"),
        Gt = Symbol.for("SentryDoNotSendEventError");
      function Yt(e) {
        return { message: e, [Ht]: !0 };
      }
      function Xt(e) {
        return { message: e, [Gt]: !0 };
      }
      function Qt(e) {
        return !!e && "object" == typeof e && Ht in e;
      }
      function Jt(e) {
        return !!e && "object" == typeof e && Gt in e;
      }
      function Zt(e, t, n, r, i) {
        let o,
          s = 0,
          a = !1;
        (e.on(n, () => {
          ((s = 0), clearTimeout(o), (a = !1));
        }),
          e.on(t, (t) => {
            ((s += r(t)),
              s >= 8e5
                ? i(e)
                : a ||
                  ((a = !0),
                  (o = setTimeout(() => {
                    i(e);
                  }, 5e3))));
          }),
          e.on("flush", () => {
            i(e);
          }));
      }
      class en {
        constructor(e) {
          if (
            ((this._options = e),
            (this._integrations = {}),
            (this._numProcessing = 0),
            (this._outcomes = {}),
            (this._hooks = {}),
            (this._eventProcessors = []),
            (this._promiseBuffer = Ot(e.transportOptions?.bufferSize ?? 64)),
            e.dsn
              ? (this._dsn = (function (e) {
                  const t =
                    "string" == typeof e
                      ? (function (e) {
                          const t = Le.exec(e);
                          if (!t)
                            return void $(() => {
                              console.error(`Invalid Sentry Dsn: ${e}`);
                            });
                          const [n, r, i = "", o = "", s = "", a = ""] =
                            t.slice(1);
                          let c = "",
                            u = a;
                          const l = u.split("/");
                          if (
                            (l.length > 1 &&
                              ((c = l.slice(0, -1).join("/")), (u = l.pop())),
                            u)
                          ) {
                            const e = u.match(/^\d+/);
                            e && (u = e[0]);
                          }
                          return Be({
                            host: o,
                            pass: i,
                            path: c,
                            projectId: u,
                            port: s,
                            protocol: n,
                            publicKey: r,
                          });
                        })(e)
                      : Be(e);
                  if (
                    t &&
                    (function (e) {
                      if (!y) return !0;
                      const { port: t, projectId: n, protocol: r } = e;
                      return !(
                        ["protocol", "publicKey", "host", "projectId"].find(
                          (t) =>
                            !e[t] &&
                            (z(`Invalid Sentry Dsn: ${t} missing`), !0),
                        ) ||
                        (n.match(/^\d+$/)
                          ? (function (e) {
                              return "http" === e || "https" === e;
                            })(r)
                            ? t &&
                              isNaN(parseInt(t, 10)) &&
                              (z(`Invalid Sentry Dsn: Invalid port ${t}`), 1)
                            : (z(`Invalid Sentry Dsn: Invalid protocol ${r}`),
                              1)
                          : (z(`Invalid Sentry Dsn: Invalid projectId ${n}`),
                            1))
                      );
                    })(t)
                  )
                    return t;
                })(e.dsn))
              : y && U("No DSN provided, client will not send events."),
            this._dsn)
          ) {
            const i =
              ((t = this._dsn),
              (n = e.tunnel),
              (r = e._metadata ? e._metadata.sdk : void 0),
              n ||
                `${(function (e) {
                  return `${(function (e) {
                    const t = e.protocol ? `${e.protocol}:` : "",
                      n = e.port ? `:${e.port}` : "";
                    return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
                  })(e)}${e.projectId}/envelope/`;
                })(t)}?${(function (e, t) {
                  const n = { sentry_version: "7" };
                  return (
                    e.publicKey && (n.sentry_key = e.publicKey),
                    t && (n.sentry_client = `${t.name}/${t.version}`),
                    new URLSearchParams(n).toString()
                  );
                })(t, r)}`);
            this._transport = e.transport({
              tunnel: this._options.tunnel,
              recordDroppedEvent: this.recordDroppedEvent.bind(this),
              ...e.transportOptions,
              url: i,
            });
          }
          var t, n, r;
          ((this._options.enableLogs =
            this._options.enableLogs ?? this._options._experiments?.enableLogs),
            this._options.enableLogs &&
              Zt(this, "afterCaptureLog", "flushLogs", sn, it),
            (this._options.enableMetrics ??
              this._options._experiments?.enableMetrics ??
              1) &&
              Zt(this, "afterCaptureMetric", "flushMetrics", on, st));
        }
        captureException(e, t, n) {
          const r = ee();
          if (oe(e)) return (y && K(Vt), r);
          const i = { event_id: r, ...t };
          return (
            this._process(
              () =>
                this.eventFromException(e, i)
                  .then((e) => this._captureEvent(e, i, n))
                  .then((e) => e),
              "error",
            ),
            i.event_id
          );
        }
        captureMessage(e, t, n, r) {
          const i = { event_id: ee(), ...n },
            o = E(e) ? e : String(e),
            s = S(e),
            a = s
              ? this.eventFromMessage(o, t, i)
              : this.eventFromException(e, i);
          return (
            this._process(
              () => a.then((e) => this._captureEvent(e, i, r)),
              s ? "unknown" : "error",
            ),
            i.event_id
          );
        }
        captureEvent(e, t, n) {
          const r = ee();
          if (t?.originalException && oe(t.originalException))
            return (y && K(Vt), r);
          const i = { event_id: r, ...t },
            o = e.sdkProcessingMetadata || {},
            s = o.capturedSpanScope,
            a = o.capturedSpanIsolationScope,
            c = tn(e.type);
          return (
            this._process(() => this._captureEvent(e, i, s || n, a), c),
            i.event_id
          );
        }
        captureSession(e) {
          (this.sendSession(e), ce(e, { init: !1 }));
        }
        getDsn() {
          return this._dsn;
        }
        getOptions() {
          return this._options;
        }
        getSdkMetadata() {
          return this._options._metadata;
        }
        getTransport() {
          return this._transport;
        }
        async flush(e) {
          const t = this._transport;
          if (!t) return !0;
          this.emit("flush");
          const n = await this._isClientDoneProcessing(e),
            r = await t.flush(e);
          return n && r;
        }
        async close(e) {
          const t = await this.flush(e);
          return ((this.getOptions().enabled = !1), this.emit("close"), t);
        }
        getEventProcessors() {
          return this._eventProcessors;
        }
        addEventProcessor(e) {
          this._eventProcessors.push(e);
        }
        init() {
          (this._isEnabled() ||
            this._options.integrations.some(({ name: e }) =>
              e.startsWith("Spotlight"),
            )) &&
            this._setupIntegrations();
        }
        getIntegrationByName(e) {
          return this._integrations[e];
        }
        addIntegration(e) {
          const t = this._integrations[e.name];
          (rt(this, e, this._integrations), t || nt(this, [e]));
        }
        sendEvent(e, t = {}) {
          this.emit("beforeSendEvent", e, t);
          let n = (function (e, t, n, r) {
            const i = et(n),
              o = e.type && "replay_event" !== e.type ? e.type : "event";
            !(function (e, t) {
              if (!t) return e;
              const n = e.sdk || {};
              e.sdk = {
                ...n,
                name: n.name || t.name,
                version: n.version || t.version,
                integrations: [
                  ...(e.sdk?.integrations || []),
                  ...(t.integrations || []),
                ],
                packages: [...(e.sdk?.packages || []), ...(t.packages || [])],
                settings:
                  e.sdk?.settings || t.settings
                    ? { ...e.sdk?.settings, ...t.settings }
                    : void 0,
              };
            })(e, n?.sdk);
            const s = (function (e, t, n, r) {
              const i = e.sdkProcessingMetadata?.dynamicSamplingContext;
              return {
                event_id: e.event_id,
                sent_at: new Date().toISOString(),
                ...(t && { sdk: t }),
                ...(!!n && r && { dsn: qe(r) }),
                ...(i && { trace: i }),
              };
            })(e, i, r, t);
            return (delete e.sdkProcessingMetadata, We(s, [[{ type: o }, e]]));
          })(e, this._dsn, this._options._metadata, this._options.tunnel);
          for (const e of t.attachments || []) n = He(n, Qe(e));
          this.sendEnvelope(n).then((t) => this.emit("afterSendEvent", e, t));
        }
        sendSession(e) {
          const { release: t, environment: n = d } = this._options;
          if ("aggregates" in e) {
            const r = e.attrs || {};
            if (!r.release && !t) return void (y && U(Wt));
            ((r.release = r.release || t),
              (r.environment = r.environment || n),
              (e.attrs = r));
          } else {
            if (!e.release && !t) return void (y && U(Wt));
            ((e.release = e.release || t),
              (e.environment = e.environment || n));
          }
          this.emit("beforeSendSession", e);
          const r = (function (e, t, n, r) {
            const i = et(n);
            return We(
              {
                sent_at: new Date().toISOString(),
                ...(i && { sdk: i }),
                ...(!!r && t && { dsn: qe(t) }),
              },
              [
                "aggregates" in e
                  ? [{ type: "sessions" }, e]
                  : [{ type: "session" }, e.toJSON()],
              ],
            );
          })(e, this._dsn, this._options._metadata, this._options.tunnel);
          this.sendEnvelope(r);
        }
        recordDroppedEvent(e, t, n = 1) {
          if (this._options.sendClientReports) {
            const r = `${e}:${t}`;
            (y && K(`Recording outcome: "${r}"${n > 1 ? ` (${n} times)` : ""}`),
              (this._outcomes[r] = (this._outcomes[r] || 0) + n));
          }
        }
        on(e, t) {
          const n = (this._hooks[e] = this._hooks[e] || new Set()),
            r = (...e) => t(...e);
          return (
            n.add(r),
            () => {
              n.delete(r);
            }
          );
        }
        emit(e, ...t) {
          const n = this._hooks[e];
          n && n.forEach((e) => e(...t));
        }
        async sendEnvelope(e) {
          if (
            (this.emit("beforeEnvelope", e),
            this._isEnabled() && this._transport)
          )
            try {
              return await this._transport.send(e);
            } catch (e) {
              return (y && z("Error while sending envelope:", e), {});
            }
          return (y && z("Transport disabled"), {});
        }
        _setupIntegrations() {
          const { integrations: e } = this._options;
          ((this._integrations = (function (e, t) {
            const n = {};
            return (
              t.forEach((t) => {
                t && rt(e, t, n);
              }),
              n
            );
          })(this, e)),
            nt(this, e));
        }
        _updateSessionFromEvent(e, t) {
          let n = "fatal" === t.level,
            r = !1;
          const i = t.exception?.values;
          if (i) {
            ((r = !0), (n = !1));
            for (const e of i)
              if (!1 === e.mechanism?.handled) {
                n = !0;
                break;
              }
          }
          const o = "ok" === e.status;
          ((o && 0 === e.errors) || (o && n)) &&
            (ce(e, {
              ...(n && { status: "crashed" }),
              errors: e.errors || Number(r || n),
            }),
            this.captureSession(e));
        }
        async _isClientDoneProcessing(e) {
          let t = 0;
          for (; !e || t < e; ) {
            if (
              (await new Promise((e) => setTimeout(e, 1)), !this._numProcessing)
            )
              return !0;
            t++;
          }
          return !1;
        }
        _isEnabled() {
          return !1 !== this.getOptions().enabled && void 0 !== this._transport;
        }
        _prepareEvent(e, t, n, r) {
          const i = this.getOptions(),
            o = Object.keys(this._integrations);
          return (
            !t.integrations && o?.length && (t.integrations = o),
            this.emit("preprocessEvent", e, t),
            e.type || r.setLastEventId(e.event_id || t.event_id),
            qt(i, e, t, n, this, r).then((e) => {
              if (null === e) return e;
              (this.emit("postprocessEvent", e, t),
                (e.contexts = { trace: Ne(n), ...e.contexts }));
              const r = (function (e, t) {
                const n = t.getPropagationContext();
                return n.dsc || xt(n.traceId, e);
              })(this, n);
              return (
                (e.sdkProcessingMetadata = {
                  dynamicSamplingContext: r,
                  ...e.sdkProcessingMetadata,
                }),
                e
              );
            })
          );
        }
        _captureEvent(e, t = {}, n = Re(), r = De()) {
          return (
            y &&
              nn(e) &&
              K(`Captured error event \`${Pt(e)[0] || "<unknown>"}\``),
            this._processEvent(e, t, n, r).then(
              (e) => e.event_id,
              (e) => {
                y && (Jt(e) ? K(e.message) : Qt(e) ? U(e.message) : U(e));
              },
            )
          );
        }
        _processEvent(e, t, n, r) {
          const i = this.getOptions(),
            { sampleRate: o } = i,
            s = rn(e),
            a = nn(e),
            c = `before send for type \`${e.type || "error"}\``,
            u =
              void 0 === o
                ? void 0
                : (function (e) {
                    if ("boolean" == typeof e) return Number(e);
                    const t = "string" == typeof e ? parseFloat(e) : e;
                    return "number" != typeof t || isNaN(t) || t < 0 || t > 1
                      ? void 0
                      : t;
                  })(o);
          if (a && "number" == typeof u && Math.random() > u)
            return (
              this.recordDroppedEvent("sample_rate", "error"),
              jt(
                Xt(
                  `Discarding event because it's not included in the random sample (sampling rate = ${o})`,
                ),
              )
            );
          const l = tn(e.type);
          return this._prepareEvent(e, t, n, r)
            .then((e) => {
              if (null === e)
                throw (
                  this.recordDroppedEvent("event_processor", l),
                  Xt("An event processor returned `null`, will not send event.")
                );
              if (t.data && !0 === t.data.__sentry__) return e;
              const n = (function (e, t, n, r) {
                const {
                  beforeSend: i,
                  beforeSendTransaction: o,
                  beforeSendSpan: s,
                  ignoreSpans: a,
                } = t;
                let c = n;
                if (nn(c) && i) return i(c, r);
                if (rn(c)) {
                  if (s || a) {
                    const t = (function (e) {
                      const {
                        trace_id: t,
                        parent_span_id: n,
                        span_id: r,
                        status: i,
                        origin: o,
                        data: s,
                        op: a,
                      } = e.contexts?.trace ?? {};
                      return {
                        data: s ?? {},
                        description: e.transaction,
                        op: a,
                        parent_span_id: n,
                        span_id: r ?? "",
                        start_timestamp: e.start_timestamp ?? 0,
                        status: i,
                        timestamp: e.timestamp,
                        trace_id: t ?? "",
                        origin: o,
                        profile_id: s?.[ct],
                        exclusive_time: s?.[ut],
                        measurements: e.measurements,
                        is_segment: !0,
                      };
                    })(c);
                    if (a?.length && Ut(t, a)) return null;
                    if (s) {
                      const e = s(t);
                      e
                        ? (c = ue(n, {
                            type: "transaction",
                            timestamp: (u = e).timestamp,
                            start_timestamp: u.start_timestamp,
                            transaction: u.description,
                            contexts: {
                              trace: {
                                trace_id: u.trace_id,
                                span_id: u.span_id,
                                parent_span_id: u.parent_span_id,
                                op: u.op,
                                status: u.status,
                                origin: u.origin,
                                data: {
                                  ...u.data,
                                  ...(u.profile_id && { [ct]: u.profile_id }),
                                  ...(u.exclusive_time && {
                                    [ut]: u.exclusive_time,
                                  }),
                                },
                              },
                            },
                            measurements: u.measurements,
                          }))
                        : kt();
                    }
                    if (c.spans) {
                      const t = [],
                        n = c.spans;
                      for (const e of n)
                        if (a?.length && Ut(e, a)) zt(n, e);
                        else if (s) {
                          const n = s(e);
                          n ? t.push(n) : (kt(), t.push(e));
                        } else t.push(e);
                      const r = c.spans.length - t.length;
                      (r && e.recordDroppedEvent("before_send", "span", r),
                        (c.spans = t));
                    }
                  }
                  if (o) {
                    if (c.spans) {
                      const e = c.spans.length;
                      c.sdkProcessingMetadata = {
                        ...n.sdkProcessingMetadata,
                        spanCountBeforeProcessing: e,
                      };
                    }
                    return o(c, r);
                  }
                }
                var u;
                return c;
              })(this, i, e, t);
              return (function (e, t) {
                const n = `${t} must return \`null\` or a valid event.`;
                if (C(e))
                  return e.then(
                    (e) => {
                      if (!j(e) && null !== e) throw Yt(n);
                      return e;
                    },
                    (e) => {
                      throw Yt(`${t} rejected with ${e}`);
                    },
                  );
                if (!j(e) && null !== e) throw Yt(n);
                return e;
              })(n, c);
            })
            .then((i) => {
              if (null === i) {
                if ((this.recordDroppedEvent("before_send", l), s)) {
                  const t = 1 + (e.spans || []).length;
                  this.recordDroppedEvent("before_send", "span", t);
                }
                throw Xt(`${c} returned \`null\`, will not send event.`);
              }
              const o = n.getSession() || r.getSession();
              if ((a && o && this._updateSessionFromEvent(o, i), s)) {
                const e =
                  (i.sdkProcessingMetadata?.spanCountBeforeProcessing || 0) -
                  (i.spans ? i.spans.length : 0);
                e > 0 && this.recordDroppedEvent("before_send", "span", e);
              }
              const u = i.transaction_info;
              if (s && u && i.transaction !== e.transaction) {
                const e = "custom";
                i.transaction_info = { ...u, source: e };
              }
              return (this.sendEvent(i, t), i);
            })
            .then(null, (e) => {
              if (Jt(e) || Qt(e)) throw e;
              throw (
                this.captureException(e, {
                  mechanism: { handled: !1, type: "internal" },
                  data: { __sentry__: !0 },
                  originalException: e,
                }),
                Yt(
                  `Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.\nReason: ${e}`,
                )
              );
            });
        }
        _process(e, t) {
          (this._numProcessing++,
            this._promiseBuffer.add(e).then(
              (e) => (this._numProcessing--, e),
              (e) => (
                this._numProcessing--,
                e === Ct && this.recordDroppedEvent("queue_overflow", t),
                e
              ),
            ));
        }
        _clearOutcomes() {
          const e = this._outcomes;
          return (
            (this._outcomes = {}),
            Object.entries(e).map(([e, t]) => {
              const [n, r] = e.split(":");
              return { reason: n, category: r, quantity: t };
            })
          );
        }
        _flushOutcomes() {
          y && K("Flushing outcomes...");
          const e = this._clearOutcomes();
          if (0 === e.length) return void (y && K("No outcomes to send"));
          if (!this._dsn)
            return void (y && K("No dsn provided, will not send outcomes"));
          y && K("Sending outcomes:", e);
          const t =
            ((n = e),
            We((r = this._options.tunnel && qe(this._dsn)) ? { dsn: r } : {}, [
              [
                { type: "client_report" },
                { timestamp: se(), discarded_events: n },
              ],
            ]));
          var n, r;
          this.sendEnvelope(t);
        }
      }
      function tn(e) {
        return "replay_event" === e ? "replay" : e || "error";
      }
      function nn(e) {
        return void 0 === e.type;
      }
      function rn(e) {
        return "transaction" === e.type;
      }
      function on(e) {
        let t = 0;
        return (
          e.name && (t += 2 * e.name.length),
          (t += 8),
          t + an(e.attributes)
        );
      }
      function sn(e) {
        let t = 0;
        return (e.message && (t += 2 * e.message.length), t + an(e.attributes));
      }
      function an(e) {
        if (!e) return 0;
        let t = 0;
        return (
          Object.values(e).forEach((e) => {
            Array.isArray(e)
              ? (t += e.length * cn(e[0]))
              : S(e)
                ? (t += cn(e))
                : (t += 100);
          }),
          t
        );
      }
      function cn(e) {
        return "string" == typeof e
          ? 2 * e.length
          : "number" == typeof e
            ? 8
            : "boolean" == typeof e
              ? 4
              : 0;
      }
      function un(e) {
        "aggregates" in e
          ? void 0 === e.attrs?.ip_address &&
            (e.attrs = { ...e.attrs, ip_address: "{{auto}}" })
          : void 0 === e.ipAddress && (e.ipAddress = "{{auto}}");
      }
      function ln(e, t) {
        const n = hn(e, t),
          r = { type: mn(t), value: gn(t) };
        return (
          n.length && (r.stacktrace = { frames: n }),
          void 0 === r.type &&
            "" === r.value &&
            (r.value = "Unrecoverable error caught"),
          r
        );
      }
      function dn(e, t) {
        return { exception: { values: [ln(e, t)] } };
      }
      function hn(e, t) {
        const n = t.stacktrace || t.stack || "",
          r = (function (e) {
            return e && fn.test(e.message) ? 1 : 0;
          })(t),
          i = (function (e) {
            return "number" == typeof e.framesToPop ? e.framesToPop : 0;
          })(t);
        try {
          return e(n, r, i);
        } catch {}
        return [];
      }
      const fn = /Minified React error #\d+;/i;
      function pn(e) {
        return (
          "undefined" != typeof WebAssembly &&
          void 0 !== WebAssembly.Exception &&
          e instanceof WebAssembly.Exception
        );
      }
      function mn(e) {
        const t = e?.name;
        return !t && pn(e)
          ? e.message && Array.isArray(e.message) && 2 == e.message.length
            ? e.message[0]
            : "WebAssembly.Exception"
          : t;
      }
      function gn(e) {
        const t = e?.message;
        return pn(e)
          ? Array.isArray(e.message) && 2 == e.message.length
            ? e.message[1]
            : "wasm exception"
          : t
            ? t.error && "string" == typeof t.error.message
              ? t.error.message
              : t
            : "No error message";
      }
      function yn(e, t, n, r, i) {
        let o;
        if (_(t) && t.error) return dn(e, t.error);
        if (k(t) || w(t, "DOMException")) {
          const i = t;
          if ("stack" in t) o = dn(e, t);
          else {
            const t = i.name || (k(i) ? "DOMError" : "DOMException"),
              s = i.message ? `${t}: ${i.message}` : t;
            ((o = vn(e, s, n, r)), re(o, s));
          }
          return (
            "code" in i &&
              (o.tags = { ...o.tags, "DOMException.code": `${i.code}` }),
            o
          );
        }
        return b(t)
          ? dn(e, t)
          : j(t) || T(t)
            ? ((o = (function (e, t, n, r) {
                const i = Fe(),
                  o = i?.getOptions().normalizeDepth,
                  s = (function (e) {
                    for (const t in e)
                      if (Object.prototype.hasOwnProperty.call(e, t)) {
                        const n = e[t];
                        if (n instanceof Error) return n;
                      }
                  })(t),
                  a = { __serialized__: ze(t, o) };
                if (s) return { exception: { values: [ln(e, s)] }, extra: a };
                const c = {
                  exception: {
                    values: [
                      {
                        type: T(t)
                          ? t.constructor.name
                          : r
                            ? "UnhandledRejection"
                            : "Error",
                        value: bn(t, { isUnhandledRejection: r }),
                      },
                    ],
                  },
                  extra: a,
                };
                if (n) {
                  const t = hn(e, n);
                  t.length &&
                    (c.exception.values[0].stacktrace = { frames: t });
                }
                return c;
              })(e, t, n, i)),
              ie(o, { synthetic: !0 }),
              o)
            : ((o = vn(e, t, n, r)),
              re(o, `${t}`, void 0),
              ie(o, { synthetic: !0 }),
              o);
      }
      function vn(e, t, n, r) {
        const i = {};
        if (r && n) {
          const r = hn(e, n);
          (r.length &&
            (i.exception = {
              values: [{ value: t, stacktrace: { frames: r } }],
            }),
            ie(i, { synthetic: !0 }));
        }
        if (E(t)) {
          const {
            __sentry_template_string__: e,
            __sentry_template_values__: n,
          } = t;
          return ((i.logentry = { message: e, params: n }), i);
        }
        return ((i.message = t), i);
      }
      function bn(e, { isUnhandledRejection: t }) {
        const n = (function (e) {
            const t = Object.keys(Y(e));
            return (t.sort(), t[0] ? t.join(", ") : "[object has no keys]");
          })(e),
          r = t ? "promise rejection" : "exception";
        return _(e)
          ? `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\``
          : T(e)
            ? `Event \`${(function (e) {
                try {
                  const t = Object.getPrototypeOf(e);
                  return t ? t.constructor.name : void 0;
                } catch {}
              })(e)}\` (type=${e.type}) captured as ${r}`
            : `Object captured as ${r} with keys: ${n}`;
      }
      function wn(e, t) {
        return Re().captureEvent(e, t);
      }
      function _n(e) {
        const t = De(),
          n = Re(),
          { userAgent: r } = f.navigator || {},
          i = (function (e) {
            const t = ae(),
              n = {
                sid: ee(),
                init: !0,
                timestamp: t,
                started: t,
                duration: 0,
                status: "ok",
                errors: 0,
                ignoreDuration: !1,
                toJSON: () =>
                  (function (e) {
                    return {
                      sid: `${e.sid}`,
                      init: e.init,
                      started: new Date(1e3 * e.started).toISOString(),
                      timestamp: new Date(1e3 * e.timestamp).toISOString(),
                      status: e.status,
                      errors: e.errors,
                      did:
                        "number" == typeof e.did || "string" == typeof e.did
                          ? `${e.did}`
                          : void 0,
                      duration: e.duration,
                      abnormal_mechanism: e.abnormal_mechanism,
                      attrs: {
                        release: e.release,
                        environment: e.environment,
                        ip_address: e.ipAddress,
                        user_agent: e.userAgent,
                      },
                    };
                  })(n),
              };
            return (e && ce(n, e), n);
          })({
            user: n.getUser() || t.getUser(),
            ...(r && { userAgent: r }),
            ...e,
          }),
          o = t.getSession();
        return (
          "ok" === o?.status && ce(o, { status: "exited" }),
          kn(),
          t.setSession(i),
          i
        );
      }
      function kn() {
        const e = De(),
          t = Re().getSession() || e.getSession();
        (t &&
          (function (e) {
            let t = {};
            ("ok" === e.status && (t = { status: "exited" }), ce(e, t));
          })(t),
          xn(),
          e.setSession());
      }
      function xn() {
        const e = De(),
          t = Fe(),
          n = e.getSession();
        n && t && t.captureSession(n);
      }
      function En(e = !1) {
        e ? kn() : xn();
      }
      const Sn = f;
      let jn = 0;
      function Tn() {
        return jn > 0;
      }
      function Cn(e, t = {}) {
        if (
          !(function (e) {
            return "function" == typeof e;
          })(e)
        )
          return e;
        try {
          const t = e.__sentry_wrapped__;
          if (t) return "function" == typeof t ? t : e;
          if (G(e)) return e;
        } catch {
          return e;
        }
        const n = function (...n) {
          try {
            const r = n.map((e) => Cn(e, t));
            return e.apply(this, r);
          } catch (e) {
            throw (
              jn++,
              setTimeout(() => {
                jn--;
              }),
              (function (...e) {
                const t = Me(p());
                if (2 === e.length) {
                  const [n, r] = e;
                  return n ? t.withSetScope(n, r) : t.withScope(r);
                }
                t.withScope(e[0]);
              })((r) => {
                var i;
                (r.addEventProcessor(
                  (e) => (
                    t.mechanism && (re(e, void 0, void 0), ie(e, t.mechanism)),
                    (e.extra = { ...e.extra, arguments: n }),
                    e
                  ),
                ),
                  (i = e),
                  Re().captureException(
                    i,
                    (function (e) {
                      if (e)
                        return (function (e) {
                          return e instanceof Te || "function" == typeof e;
                        })(e) ||
                          (function (e) {
                            return Object.keys(e).some((e) => Bt.includes(e));
                          })(e)
                          ? { captureContext: e }
                          : e;
                    })(undefined),
                  ));
              }),
              e
            );
          }
        };
        try {
          for (const t in e)
            Object.prototype.hasOwnProperty.call(e, t) && (n[t] = e[t]);
        } catch {}
        (H(n, e), W(e, "__sentry_wrapped__", n));
        try {
          Object.getOwnPropertyDescriptor(n, "name").configurable &&
            Object.defineProperty(n, "name", { get: () => e.name });
        } catch {}
        return n;
      }
      class On extends en {
        constructor(e) {
          const t =
            ((n = e),
            {
              release:
                "string" == typeof __SENTRY_RELEASE__
                  ? __SENTRY_RELEASE__
                  : Sn.SENTRY_RELEASE?.id,
              sendClientReports: !0,
              parentSpanIsAlwaysRootSpan: !0,
              ...n,
            });
          var n;
          (!(function (e, t, n = [t], r = "npm") {
            const i = e._metadata || {};
            (i.sdk ||
              (i.sdk = {
                name: `sentry.javascript.${t}`,
                packages: n.map((e) => ({
                  name: `${r}:@sentry/${e}`,
                  version: h,
                })),
                version: h,
              }),
              (e._metadata = i));
          })(t, "browser", ["browser"], Sn.SENTRY_SDK_SOURCE || "npm"),
            t._metadata?.sdk &&
              (t._metadata.sdk.settings = {
                infer_ip: t.sendDefaultPii ? "auto" : "never",
                ...t._metadata.sdk.settings,
              }),
            super(t));
          const {
              sendDefaultPii: r,
              sendClientReports: i,
              enableLogs: o,
              _experiments: s,
              enableMetrics: a,
            } = this._options,
            c = a ?? s?.enableMetrics ?? !0;
          (Sn.document &&
            (i || o || c) &&
            Sn.document.addEventListener("visibilitychange", () => {
              "hidden" === Sn.document.visibilityState &&
                (i && this._flushOutcomes(), o && it(this), c && st(this));
            }),
            r && this.on("beforeSendSession", un));
        }
        eventFromException(e, t) {
          return (function (e, t, n, r) {
            const i = yn(e, t, n?.syntheticException || void 0, r);
            return (
              ie(i),
              (i.level = "error"),
              n?.event_id && (i.event_id = n.event_id),
              St(i)
            );
          })(this._options.stackParser, e, t, this._options.attachStacktrace);
        }
        eventFromMessage(e, t = "info", n) {
          return (function (e, t, n = "info", r, i) {
            const o = vn(e, t, r?.syntheticException || void 0, i);
            return (
              (o.level = n),
              r?.event_id && (o.event_id = r.event_id),
              St(o)
            );
          })(
            this._options.stackParser,
            e,
            t,
            n,
            this._options.attachStacktrace,
          );
        }
        _prepareEvent(e, t, n, r) {
          return (
            (e.platform = e.platform || "javascript"),
            super._prepareEvent(e, t, n, r)
          );
        }
      }
      const In = f;
      function Pn(e) {
        return (
          e &&
          /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString())
        );
      }
      const An = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
        Mn = f,
        Rn = {};
      function Dn(
        e,
        t = (function (e) {
          const t = Rn[e];
          if (t) return t;
          let n = Mn[e];
          if (Pn(n)) return (Rn[e] = n.bind(Mn));
          const r = Mn.document;
          if (r && "function" == typeof r.createElement)
            try {
              const t = r.createElement("iframe");
              ((t.hidden = !0), r.head.appendChild(t));
              const i = t.contentWindow;
              (i?.[e] && (n = i[e]), r.head.removeChild(t));
            } catch (t) {
              An &&
                U(
                  `Could not create sandbox iframe for ${e} check, bailing to window.${e}: `,
                  t,
                );
            }
          return n ? (Rn[e] = n.bind(Mn)) : n;
        })("fetch"),
      ) {
        let n = 0,
          r = 0;
        return It(
          e,
          async function (i) {
            const o = i.body.length;
            ((n += o), r++);
            const s = {
              body: i.body,
              method: "POST",
              referrerPolicy: "strict-origin",
              headers: e.headers,
              keepalive: n <= 6e4 && r < 15,
              ...e.fetchOptions,
            };
            try {
              const n = await t(e.url, s);
              return {
                statusCode: n.status,
                headers: {
                  "x-sentry-rate-limits": n.headers.get("X-Sentry-Rate-Limits"),
                  "retry-after": n.headers.get("Retry-After"),
                },
              };
            } catch (e) {
              throw ((Rn.fetch = void 0), e);
            } finally {
              ((n -= o), r--);
            }
          },
          Ot(e.bufferSize || 40),
        );
      }
      function Fn(e, t, n, r) {
        const i = {
          filename: e,
          function: "<anonymous>" === t ? me : t,
          in_app: !0,
        };
        return (
          void 0 !== n && (i.lineno = n),
          void 0 !== r && (i.colno = r),
          i
        );
      }
      const Nn = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
        $n =
          /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
        Ln = /\((\S*)(?::(\d+))(?::(\d+))\)/,
        qn = /at (.+?) ?\(data:(.+?),/,
        Bn =
          /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
        Kn = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
        Un = (function (...e) {
          const t = e.sort((e, t) => e[0] - t[0]).map((e) => e[1]);
          return (e, n = 0, r = 0) => {
            const i = [],
              o = e.split("\n");
            for (let e = n; e < o.length; e++) {
              let n = o[e];
              n.length > 1024 && (n = n.slice(0, 1024));
              const s = ge.test(n) ? n.replace(ge, "$1") : n;
              if (!s.match(/\S*Error: /)) {
                for (const e of t) {
                  const t = e(s);
                  if (t) {
                    i.push(t);
                    break;
                  }
                }
                if (i.length >= 50 + r) break;
              }
            }
            return (function (e) {
              if (!e.length) return [];
              const t = Array.from(e);
              return (
                /sentryWrapped/.test(ve(t).function || "") && t.pop(),
                t.reverse(),
                ye.test(ve(t).function || "") &&
                  (t.pop(), ye.test(ve(t).function || "") && t.pop()),
                t
                  .slice(0, 50)
                  .map((e) => ({
                    ...e,
                    filename: e.filename || ve(t).filename,
                    function: e.function || me,
                  }))
              );
            })(i.slice(r));
          };
        })(
          [
            30,
            (e) => {
              const t = e.match(qn);
              if (t) return { filename: `<data:${t[2]}>`, function: t[1] };
              const n = Nn.exec(e);
              if (n) {
                const [, e, t, r] = n;
                return Fn(e, me, +t, +r);
              }
              const r = $n.exec(e);
              if (r) {
                if (r[2] && 0 === r[2].indexOf("eval")) {
                  const e = Ln.exec(r[2]);
                  e && ((r[2] = e[1]), (r[3] = e[2]), (r[4] = e[3]));
                }
                const [e, t] = zn(r[1] || me, r[2]);
                return Fn(t, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
              }
            },
          ],
          [
            50,
            (e) => {
              const t = Bn.exec(e);
              if (t) {
                if (t[3] && t[3].indexOf(" > eval") > -1) {
                  const e = Kn.exec(t[3]);
                  e &&
                    ((t[1] = t[1] || "eval"),
                    (t[3] = e[1]),
                    (t[4] = e[2]),
                    (t[5] = ""));
                }
                let e = t[3],
                  n = t[1] || me;
                return (
                  ([n, e] = zn(n, e)),
                  Fn(e, n, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0)
                );
              }
            },
          ],
        ),
        zn = (e, t) => {
          const n = -1 !== e.indexOf("safari-extension"),
            r = -1 !== e.indexOf("safari-web-extension");
          return n || r
            ? [
                -1 !== e.indexOf("@") ? e.split("@")[0] : me,
                n ? `safari-extension:${t}` : `safari-web-extension:${t}`,
              ]
            : [e, t];
        },
        Vn = [
          /^Script error\.?$/,
          /^Javascript error: Script error\.? on line 0$/,
          /^ResizeObserver loop completed with undelivered notifications.$/,
          /^Cannot redefine property: googletag$/,
          /^Can't find variable: gmo$/,
          /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
          'can\'t redefine non-configurable property "solana"',
          "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)",
          "Can't find variable: _AutofillCallbackHandler",
          /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/,
          /^Java exception was raised during method invocation$/,
        ],
        Wn = (e = {}) => {
          let t;
          return {
            name: "EventFilters",
            setup(n) {
              const r = n.getOptions();
              t = Gn(e, r);
            },
            processEvent(n, r, i) {
              if (!t) {
                const n = i.getOptions();
                t = Gn(e, n);
              }
              return (function (e, t) {
                if (e.type) {
                  if (
                    "transaction" === e.type &&
                    (function (e, t) {
                      if (!t?.length) return !1;
                      const n = e.transaction;
                      return !!n && je(n, t);
                    })(e, t.ignoreTransactions)
                  )
                    return (
                      y &&
                        U(
                          `Event dropped due to being matched by \`ignoreTransactions\` option.\nEvent: ${ne(e)}`,
                        ),
                      !0
                    );
                } else {
                  if (
                    (function (e, t) {
                      return !!t?.length && Pt(e).some((e) => je(e, t));
                    })(e, t.ignoreErrors)
                  )
                    return (
                      y &&
                        U(
                          `Event dropped due to being matched by \`ignoreErrors\` option.\nEvent: ${ne(e)}`,
                        ),
                      !0
                    );
                  if (
                    (function (e) {
                      return (
                        !!e.exception?.values?.length &&
                        !e.message &&
                        !e.exception.values.some(
                          (e) =>
                            e.stacktrace ||
                            (e.type && "Error" !== e.type) ||
                            e.value,
                        )
                      );
                    })(e)
                  )
                    return (
                      y &&
                        U(
                          `Event dropped due to not having an error message, error type or stacktrace.\nEvent: ${ne(e)}`,
                        ),
                      !0
                    );
                  if (
                    (function (e, t) {
                      if (!t?.length) return !1;
                      const n = Yn(e);
                      return !!n && je(n, t);
                    })(e, t.denyUrls)
                  )
                    return (
                      y &&
                        U(
                          `Event dropped due to being matched by \`denyUrls\` option.\nEvent: ${ne(e)}.\nUrl: ${Yn(e)}`,
                        ),
                      !0
                    );
                  if (
                    !(function (e, t) {
                      if (!t?.length) return !0;
                      const n = Yn(e);
                      return !n || je(n, t);
                    })(e, t.allowUrls)
                  )
                    return (
                      y &&
                        U(
                          `Event dropped due to not being matched by \`allowUrls\` option.\nEvent: ${ne(e)}.\nUrl: ${Yn(e)}`,
                        ),
                      !0
                    );
                }
                return !1;
              })(n, t)
                ? null
                : n;
            },
          };
        },
        Hn = (e = {}) => ({ ...Wn(e), name: "InboundFilters" });
      function Gn(e = {}, t = {}) {
        return {
          allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
          denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
          ignoreErrors: [
            ...(e.ignoreErrors || []),
            ...(t.ignoreErrors || []),
            ...(e.disableErrorDefaults ? [] : Vn),
          ],
          ignoreTransactions: [
            ...(e.ignoreTransactions || []),
            ...(t.ignoreTransactions || []),
          ],
        };
      }
      function Yn(e) {
        try {
          const t = [...(e.exception?.values ?? [])]
              .reverse()
              .find(
                (e) =>
                  void 0 === e.mechanism?.parent_id &&
                  e.stacktrace?.frames?.length,
              ),
            n = t?.stacktrace?.frames;
          return n
            ? (function (e = []) {
                for (let t = e.length - 1; t >= 0; t--) {
                  const n = e[t];
                  if (
                    n &&
                    "<anonymous>" !== n.filename &&
                    "[native code]" !== n.filename
                  )
                    return n.filename || null;
                }
                return null;
              })(n)
            : null;
        } catch {
          return (y && z(`Cannot extract url for event ${ne(e)}`), null);
        }
      }
      let Xn;
      const Qn = new WeakMap(),
        Jn = () => ({
          name: "FunctionToString",
          setupOnce() {
            Xn = Function.prototype.toString;
            try {
              Function.prototype.toString = function (...e) {
                const t = G(this),
                  n = Qn.has(Fe()) && void 0 !== t ? t : this;
                return Xn.apply(n, e);
              };
            } catch {}
          },
          setup(e) {
            Qn.set(e, !0);
          },
        }),
        Zn = () => {
          let e;
          return {
            name: "Dedupe",
            processEvent(t) {
              if (t.type) return t;
              try {
                if (
                  (function (e, t) {
                    return (
                      !!t &&
                      (!!(function (e, t) {
                        const n = e.message,
                          r = t.message;
                        return (
                          !(!n && !r) &&
                          !((n && !r) || (!n && r)) &&
                          n === r &&
                          !!tr(e, t) &&
                          !!er(e, t)
                        );
                      })(e, t) ||
                        !!(function (e, t) {
                          const n = nr(t),
                            r = nr(e);
                          return (
                            !(!n || !r) &&
                            n.type === r.type &&
                            n.value === r.value &&
                            !!tr(e, t) &&
                            !!er(e, t)
                          );
                        })(e, t))
                    );
                  })(t, e)
                )
                  return (
                    y &&
                      U(
                        "Event dropped due to being a duplicate of previously captured event.",
                      ),
                    null
                  );
              } catch {}
              return (e = t);
            },
          };
        };
      function er(e, t) {
        let n = _e(e),
          r = _e(t);
        if (!n && !r) return !0;
        if ((n && !r) || (!n && r)) return !1;
        if (r.length !== n.length) return !1;
        for (let e = 0; e < r.length; e++) {
          const t = r[e],
            i = n[e];
          if (
            t.filename !== i.filename ||
            t.lineno !== i.lineno ||
            t.colno !== i.colno ||
            t.function !== i.function
          )
            return !1;
        }
        return !0;
      }
      function tr(e, t) {
        let n = e.fingerprint,
          r = t.fingerprint;
        if (!n && !r) return !0;
        if ((n && !r) || (!n && r)) return !1;
        try {
          return !(n.join("") !== r.join(""));
        } catch {
          return !1;
        }
      }
      function nr(e) {
        return e.exception?.values?.[0];
      }
      const rr = {},
        ir = {};
      function or(e, t) {
        ((rr[e] = rr[e] || []), rr[e].push(t));
      }
      function sr(e, t) {
        if (!ir[e]) {
          ir[e] = !0;
          try {
            t();
          } catch (t) {
            y && z(`Error while instrumenting ${e}`, t);
          }
        }
      }
      function ar(e, t) {
        const n = e && rr[e];
        if (n)
          for (const r of n)
            try {
              r(t);
            } catch (t) {
              y &&
                z(
                  `Error while triggering instrumentation handler.\nType: ${e}\nName: ${we(r)}\nError:`,
                  t,
                );
            }
      }
      function cr() {
        "console" in f &&
          F.forEach(function (e) {
            e in f.console &&
              V(f.console, e, function (t) {
                return (
                  (N[e] = t),
                  function (...t) {
                    ar("console", { args: t, level: e });
                    const n = N[e];
                    n?.apply(f.console, t);
                  }
                );
              });
          });
      }
      function ur(e, t = !1) {
        (t &&
          !(function () {
            if ("string" == typeof EdgeRuntime) return !0;
            if (
              !(function () {
                if (!("fetch" in In)) return !1;
                try {
                  return (
                    new Headers(),
                    new Request("data:,"),
                    new Response(),
                    !0
                  );
                } catch {
                  return !1;
                }
              })()
            )
              return !1;
            if (Pn(In.fetch)) return !0;
            let e = !1;
            const t = In.document;
            if (t && "function" == typeof t.createElement)
              try {
                const n = t.createElement("iframe");
                ((n.hidden = !0),
                  t.head.appendChild(n),
                  n.contentWindow?.fetch && (e = Pn(n.contentWindow.fetch)),
                  t.head.removeChild(n));
              } catch (e) {
                y &&
                  U(
                    "Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ",
                    e,
                  );
              }
            return e;
          })()) ||
          V(f, "fetch", function (t) {
            return function (...n) {
              const r = new Error(),
                { method: i, url: o } = (function (e) {
                  if (0 === e.length) return { method: "GET", url: "" };
                  if (2 === e.length) {
                    const [t, n] = e;
                    return {
                      url: dr(t),
                      method: lr(n, "method")
                        ? String(n.method).toUpperCase()
                        : P(t) && lr(t, "method")
                          ? String(t.method).toUpperCase()
                          : "GET",
                    };
                  }
                  const t = e[0];
                  return {
                    url: dr(t),
                    method: lr(t, "method")
                      ? String(t.method).toUpperCase()
                      : "GET",
                  };
                })(n),
                s = {
                  args: n,
                  fetchData: { method: i, url: o },
                  startTimestamp: 1e3 * ae(),
                  virtualError: r,
                  headers: hr(n),
                };
              return (
                e || ar("fetch", { ...s }),
                t.apply(f, n).then(
                  async (t) => (
                    e
                      ? e(t)
                      : ar("fetch", {
                          ...s,
                          endTimestamp: 1e3 * ae(),
                          response: t,
                        }),
                    t
                  ),
                  (e) => {
                    if (
                      (ar("fetch", {
                        ...s,
                        endTimestamp: 1e3 * ae(),
                        error: e,
                      }),
                      b(e) &&
                        void 0 === e.stack &&
                        ((e.stack = r.stack), W(e, "framesToPop", 1)),
                      e instanceof TypeError &&
                        ("Failed to fetch" === e.message ||
                          "Load failed" === e.message ||
                          "NetworkError when attempting to fetch resource." ===
                            e.message))
                    )
                      try {
                        const t = new URL(s.fetchData.url);
                        e.message = `${e.message} (${t.host})`;
                      } catch {}
                    throw e;
                  },
                )
              );
            };
          });
      }
      function lr(e, t) {
        return !!e && "object" == typeof e && !!e[t];
      }
      function dr(e) {
        return "string" == typeof e
          ? e
          : e
            ? lr(e, "url")
              ? e.url
              : e.toString
                ? e.toString()
                : ""
            : "";
      }
      function hr(e) {
        const [t, n] = e;
        try {
          if ("object" == typeof n && null !== n && "headers" in n && n.headers)
            return new Headers(n.headers);
          if (P(t)) return new Headers(t.headers);
        } catch {}
      }
      const fr = 100;
      function pr(e, t) {
        const n = Fe(),
          r = De();
        if (!n) return;
        const { beforeBreadcrumb: i = null, maxBreadcrumbs: o = fr } =
          n.getOptions();
        if (o <= 0) return;
        const s = { timestamp: se(), ...e },
          a = i ? $(() => i(s, t)) : s;
        null !== a &&
          (n.emit && n.emit("beforeAddBreadcrumb", a, t),
          r.addBreadcrumb(a, o));
      }
      function mr(e) {
        return void 0 === e
          ? void 0
          : e >= 400 && e < 500
            ? "warning"
            : e >= 500
              ? "error"
              : void 0;
      }
      function gr(e) {
        if (!e) return {};
        const t = e.match(
          /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/,
        );
        if (!t) return {};
        const n = t[6] || "",
          r = t[8] || "";
        return {
          host: t[4],
          path: t[5],
          protocol: t[2],
          search: n,
          hash: r,
          relative: t[5] + n + r,
        };
      }
      let yr, vr, br;
      function wr() {
        if (!Mn.document) return;
        const e = ar.bind(null, "dom"),
          t = _r(e, !0);
        (Mn.document.addEventListener("click", t, !1),
          Mn.document.addEventListener("keypress", t, !1),
          ["EventTarget", "Node"].forEach((t) => {
            const n = Mn,
              r = n[t]?.prototype;
            r?.hasOwnProperty?.("addEventListener") &&
              (V(r, "addEventListener", function (t) {
                return function (n, r, i) {
                  if ("click" === n || "keypress" == n)
                    try {
                      const r = (this.__sentry_instrumentation_handlers__ =
                          this.__sentry_instrumentation_handlers__ || {}),
                        o = (r[n] = r[n] || { refCount: 0 });
                      if (!o.handler) {
                        const r = _r(e);
                        ((o.handler = r), t.call(this, n, r, i));
                      }
                      o.refCount++;
                    } catch {}
                  return t.call(this, n, r, i);
                };
              }),
              V(r, "removeEventListener", function (e) {
                return function (t, n, r) {
                  if ("click" === t || "keypress" == t)
                    try {
                      const n = this.__sentry_instrumentation_handlers__ || {},
                        i = n[t];
                      i &&
                        (i.refCount--,
                        i.refCount <= 0 &&
                          (e.call(this, t, i.handler, r),
                          (i.handler = void 0),
                          delete n[t]),
                        0 === Object.keys(n).length &&
                          delete this.__sentry_instrumentation_handlers__);
                    } catch {}
                  return e.call(this, t, n, r);
                };
              }));
          }));
      }
      function _r(e, t = !1) {
        return (n) => {
          if (!n || n._sentryCaptured) return;
          const r = (function (e) {
            try {
              return e.target;
            } catch {
              return null;
            }
          })(n);
          if (
            (function (e, t) {
              return (
                "keypress" === e &&
                (!t?.tagName ||
                  ("INPUT" !== t.tagName &&
                    "TEXTAREA" !== t.tagName &&
                    !t.isContentEditable))
              );
            })(n.type, r)
          )
            return;
          (W(n, "_sentryCaptured", !0),
            r && !r._sentryId && W(r, "_sentryId", ee()));
          const i = "keypress" === n.type ? "input" : n.type;
          ((function (e) {
            if (e.type !== vr) return !1;
            try {
              if (!e.target || e.target._sentryId !== br) return !1;
            } catch {}
            return !0;
          })(n) ||
            (e({ event: n, name: i, global: t }),
            (vr = n.type),
            (br = r ? r._sentryId : void 0)),
            clearTimeout(yr),
            (yr = Mn.setTimeout(() => {
              ((br = void 0), (vr = void 0));
            }, 1e3)));
        };
      }
      const kr = "__sentry_xhr_v3__";
      function xr() {
        if (!Mn.XMLHttpRequest) return;
        const e = XMLHttpRequest.prototype;
        ((e.open = new Proxy(e.open, {
          apply(e, t, n) {
            const r = new Error(),
              i = 1e3 * ae(),
              o = x(n[0]) ? n[0].toUpperCase() : void 0,
              s = (function (e) {
                if (x(e)) return e;
                try {
                  return e.toString();
                } catch {}
              })(n[1]);
            if (!o || !s) return e.apply(t, n);
            ((t[kr] = { method: o, url: s, request_headers: {} }),
              "POST" === o &&
                s.match(/sentry_key/) &&
                (t.__sentry_own_request__ = !0));
            const a = () => {
              const e = t[kr];
              if (e && 4 === t.readyState) {
                try {
                  e.status_code = t.status;
                } catch {}
                ar("xhr", {
                  endTimestamp: 1e3 * ae(),
                  startTimestamp: i,
                  xhr: t,
                  virtualError: r,
                });
              }
            };
            return (
              "onreadystatechange" in t &&
              "function" == typeof t.onreadystatechange
                ? (t.onreadystatechange = new Proxy(t.onreadystatechange, {
                    apply: (e, t, n) => (a(), e.apply(t, n)),
                  }))
                : t.addEventListener("readystatechange", a),
              (t.setRequestHeader = new Proxy(t.setRequestHeader, {
                apply(e, t, n) {
                  const [r, i] = n,
                    o = t[kr];
                  return (
                    o &&
                      x(r) &&
                      x(i) &&
                      (o.request_headers[r.toLowerCase()] = i),
                    e.apply(t, n)
                  );
                },
              })),
              e.apply(t, n)
            );
          },
        })),
          (e.send = new Proxy(e.send, {
            apply(e, t, n) {
              const r = t[kr];
              return r
                ? (void 0 !== n[0] && (r.body = n[0]),
                  ar("xhr", { startTimestamp: 1e3 * ae(), xhr: t }),
                  e.apply(t, n))
                : e.apply(t, n);
            },
          })));
      }
      let Er;
      function Sr(e) {
        const t = "history";
        (or(t, e), sr(t, jr));
      }
      function jr() {
        function e(e) {
          return function (...t) {
            const n = t.length > 2 ? t[2] : void 0;
            if (n) {
              const r = Er,
                i = (function (e) {
                  try {
                    return new URL(e, Mn.location.origin).toString();
                  } catch {
                    return e;
                  }
                })(String(n));
              if (((Er = i), r === i)) return e.apply(this, t);
              ar("history", { from: r, to: i });
            }
            return e.apply(this, t);
          };
        }
        (Mn.addEventListener("popstate", () => {
          const e = Mn.location.href,
            t = Er;
          ((Er = e), t !== e && ar("history", { from: t, to: e }));
        }),
          "history" in In &&
            In.history &&
            (V(Mn.history, "pushState", e), V(Mn.history, "replaceState", e)));
      }
      const Tr = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
        Cr = (e = {}) => {
          const t = {
            console: !0,
            dom: !0,
            fetch: !0,
            history: !0,
            sentry: !0,
            xhr: !0,
            ...e,
          };
          return {
            name: "Breadcrumbs",
            setup(e) {
              var n;
              (t.console &&
                (function (e) {
                  const t = "console";
                  (or(t, e), sr(t, cr));
                })(
                  (function (e) {
                    return function (t) {
                      if (Fe() !== e) return;
                      const n = {
                        category: "console",
                        data: { arguments: t.args, logger: "console" },
                        level:
                          ((r = t.level),
                          "warn" === r
                            ? "warning"
                            : [
                                  "fatal",
                                  "error",
                                  "warning",
                                  "log",
                                  "info",
                                  "debug",
                                ].includes(r)
                              ? r
                              : "log"),
                        message: Ee(t.args, " "),
                      };
                      var r;
                      if ("assert" === t.level) {
                        if (!1 !== t.args[0]) return;
                        ((n.message = `Assertion failed: ${Ee(t.args.slice(1), " ") || "console.assert"}`),
                          (n.data.arguments = t.args.slice(1)));
                      }
                      pr(n, { input: t.args, level: t.level });
                    };
                  })(e),
                ),
                t.dom &&
                  ((n = (function (e, t) {
                    return function (n) {
                      if (Fe() !== e) return;
                      let r,
                        i,
                        o =
                          "object" == typeof t ? t.serializeAttribute : void 0,
                        s =
                          "object" == typeof t &&
                          "number" == typeof t.maxStringLength
                            ? t.maxStringLength
                            : void 0;
                      (s &&
                        s > 1024 &&
                        (Tr &&
                          U(
                            `\`dom.maxStringLength\` cannot exceed 1024, but a value of ${s} was configured. Sentry will use 1024 instead.`,
                          ),
                        (s = 1024)),
                        "string" == typeof o && (o = [o]));
                      try {
                        const e = n.event,
                          t = (function (e) {
                            return !!e && !!e.target;
                          })(e)
                            ? e.target
                            : e;
                        ((r = M(t, { keyAttrs: o, maxStringLength: s })),
                          (i = (function (e) {
                            if (!A.HTMLElement) return null;
                            let t = e;
                            for (let e = 0; e < 5; e++) {
                              if (!t) return null;
                              if (t instanceof HTMLElement) {
                                if (t.dataset.sentryComponent)
                                  return t.dataset.sentryComponent;
                                if (t.dataset.sentryElement)
                                  return t.dataset.sentryElement;
                              }
                              t = t.parentNode;
                            }
                            return null;
                          })(t)));
                      } catch {
                        r = "<unknown>";
                      }
                      if (0 === r.length) return;
                      const a = { category: `ui.${n.name}`, message: r };
                      (i && (a.data = { "ui.component_name": i }),
                        pr(a, {
                          event: n.event,
                          name: n.name,
                          global: n.global,
                        }));
                    };
                  })(e, t.dom)),
                  or("dom", n),
                  sr("dom", wr)),
                t.xhr &&
                  (function (e) {
                    (or("xhr", e), sr("xhr", xr));
                  })(
                    (function (e) {
                      return function (t) {
                        if (Fe() !== e) return;
                        const { startTimestamp: n, endTimestamp: r } = t,
                          i = t.xhr[kr];
                        if (!n || !r || !i) return;
                        const {
                            method: o,
                            url: s,
                            status_code: a,
                            body: c,
                          } = i,
                          u = { method: o, url: s, status_code: a },
                          l = {
                            xhr: t.xhr,
                            input: c,
                            startTimestamp: n,
                            endTimestamp: r,
                          },
                          d = {
                            category: "xhr",
                            data: u,
                            type: "http",
                            level: mr(a),
                          };
                        (e.emit("beforeOutgoingRequestBreadcrumb", d, l),
                          pr(d, l));
                      };
                    })(e),
                  ),
                t.fetch &&
                  (function (e) {
                    const t = "fetch";
                    (or(t, e), sr(t, () => ur(void 0, undefined)));
                  })(
                    (function (e) {
                      return function (t) {
                        if (Fe() !== e) return;
                        const { startTimestamp: n, endTimestamp: r } = t;
                        if (
                          r &&
                          (!t.fetchData.url.match(/sentry_key/) ||
                            "POST" !== t.fetchData.method)
                        )
                          if ((t.fetchData.method, t.fetchData.url, t.error)) {
                            const i = t.fetchData,
                              o = {
                                data: t.error,
                                input: t.args,
                                startTimestamp: n,
                                endTimestamp: r,
                              },
                              s = {
                                category: "fetch",
                                data: i,
                                level: "error",
                                type: "http",
                              };
                            (e.emit("beforeOutgoingRequestBreadcrumb", s, o),
                              pr(s, o));
                          } else {
                            const i = t.response,
                              o = { ...t.fetchData, status_code: i?.status };
                            (t.fetchData.request_body_size,
                              t.fetchData.response_body_size);
                            const s = {
                                input: t.args,
                                response: i,
                                startTimestamp: n,
                                endTimestamp: r,
                              },
                              a = {
                                category: "fetch",
                                data: o,
                                type: "http",
                                level: mr(o.status_code),
                              };
                            (e.emit("beforeOutgoingRequestBreadcrumb", a, s),
                              pr(a, s));
                          }
                      };
                    })(e),
                  ),
                t.history &&
                  Sr(
                    (function (e) {
                      return function (t) {
                        if (Fe() !== e) return;
                        let n = t.from,
                          r = t.to;
                        const i = gr(Sn.location.href);
                        let o = n ? gr(n) : void 0;
                        const s = gr(r);
                        (o?.path || (o = i),
                          i.protocol === s.protocol &&
                            i.host === s.host &&
                            (r = s.relative),
                          i.protocol === o.protocol &&
                            i.host === o.host &&
                            (n = o.relative),
                          pr({
                            category: "navigation",
                            data: { from: n, to: r },
                          }));
                      };
                    })(e),
                  ),
                t.sentry &&
                  e.on(
                    "beforeSendEvent",
                    (function (e) {
                      return function (t) {
                        Fe() === e &&
                          pr(
                            {
                              category:
                                "sentry." +
                                ("transaction" === t.type
                                  ? "transaction"
                                  : "event"),
                              event_id: t.event_id,
                              level: t.level,
                              message: ne(t),
                            },
                            { event: t },
                          );
                      };
                    })(e),
                  ));
            },
          };
        },
        Or = [
          "EventTarget",
          "Window",
          "Node",
          "ApplicationCache",
          "AudioTrackList",
          "BroadcastChannel",
          "ChannelMergerNode",
          "CryptoOperation",
          "EventSource",
          "FileReader",
          "HTMLUnknownElement",
          "IDBDatabase",
          "IDBRequest",
          "IDBTransaction",
          "KeyOperation",
          "MediaController",
          "MessagePort",
          "ModalWindow",
          "Notification",
          "SVGElementInstance",
          "Screen",
          "SharedWorker",
          "TextTrack",
          "TextTrackCue",
          "TextTrackList",
          "WebSocket",
          "WebSocketWorker",
          "Worker",
          "XMLHttpRequest",
          "XMLHttpRequestEventTarget",
          "XMLHttpRequestUpload",
        ],
        Ir = (e = {}) => {
          const t = {
            XMLHttpRequest: !0,
            eventTarget: !0,
            requestAnimationFrame: !0,
            setInterval: !0,
            setTimeout: !0,
            unregisterOriginalCallbacks: !1,
            ...e,
          };
          return {
            name: "BrowserApiErrors",
            setupOnce() {
              (t.setTimeout && V(Sn, "setTimeout", Pr),
                t.setInterval && V(Sn, "setInterval", Pr),
                t.requestAnimationFrame && V(Sn, "requestAnimationFrame", Ar),
                t.XMLHttpRequest &&
                  "XMLHttpRequest" in Sn &&
                  V(XMLHttpRequest.prototype, "send", Mr));
              const e = t.eventTarget;
              e &&
                (Array.isArray(e) ? e : Or).forEach((e) =>
                  (function (e, t) {
                    const n = Sn,
                      r = n[e]?.prototype;
                    r?.hasOwnProperty?.("addEventListener") &&
                      (V(r, "addEventListener", function (n) {
                        return function (r, i, o) {
                          try {
                            "function" == typeof i.handleEvent &&
                              (i.handleEvent = Cn(i.handleEvent, {
                                mechanism: {
                                  data: { handler: we(i), target: e },
                                  handled: !1,
                                  type: "auto.browser.browserapierrors.handleEvent",
                                },
                              }));
                          } catch {}
                          return (
                            t.unregisterOriginalCallbacks &&
                              (function (e, t, n) {
                                e &&
                                  "object" == typeof e &&
                                  "removeEventListener" in e &&
                                  "function" == typeof e.removeEventListener &&
                                  e.removeEventListener(t, n);
                              })(this, r, i),
                            n.apply(this, [
                              r,
                              Cn(i, {
                                mechanism: {
                                  data: { handler: we(i), target: e },
                                  handled: !1,
                                  type: "auto.browser.browserapierrors.addEventListener",
                                },
                              }),
                              o,
                            ])
                          );
                        };
                      }),
                      V(r, "removeEventListener", function (e) {
                        return function (t, n, r) {
                          try {
                            const i = n.__sentry_wrapped__;
                            i && e.call(this, t, i, r);
                          } catch {}
                          return e.call(this, t, n, r);
                        };
                      }));
                  })(e, t),
                );
            },
          };
        };
      function Pr(e) {
        return function (...t) {
          const n = t[0];
          return (
            (t[0] = Cn(n, {
              mechanism: {
                handled: !1,
                type: `auto.browser.browserapierrors.${we(e)}`,
              },
            })),
            e.apply(this, t)
          );
        };
      }
      function Ar(e) {
        return function (t) {
          return e.apply(this, [
            Cn(t, {
              mechanism: {
                data: { handler: we(e) },
                handled: !1,
                type: "auto.browser.browserapierrors.requestAnimationFrame",
              },
            }),
          ]);
        };
      }
      function Mr(e) {
        return function (...t) {
          const n = this;
          return (
            ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(
              (e) => {
                e in n &&
                  "function" == typeof n[e] &&
                  V(n, e, function (t) {
                    const n = {
                        mechanism: {
                          data: { handler: we(t) },
                          handled: !1,
                          type: `auto.browser.browserapierrors.xhr.${e}`,
                        },
                      },
                      r = G(t);
                    return (r && (n.mechanism.data.handler = we(r)), Cn(t, n));
                  });
              },
            ),
            e.apply(this, t)
          );
        };
      }
      let Rr = null;
      function Dr() {
        ((Rr = f.onerror),
          (f.onerror = function (e, t, n, r, i) {
            return (
              ar("error", { column: r, error: i, line: n, msg: e, url: t }),
              !!Rr && Rr.apply(this, arguments)
            );
          }),
          (f.onerror.__SENTRY_INSTRUMENTED__ = !0));
      }
      let Fr = null;
      function Nr() {
        ((Fr = f.onunhandledrejection),
          (f.onunhandledrejection = function (e) {
            return (
              ar("unhandledrejection", e),
              !Fr || Fr.apply(this, arguments)
            );
          }),
          (f.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0));
      }
      const $r = (e = {}) => {
        const t = { onerror: !0, onunhandledrejection: !0, ...e };
        return {
          name: "GlobalHandlers",
          setupOnce() {
            Error.stackTraceLimit = 50;
          },
          setup(e) {
            (t.onerror &&
              ((function (e) {
                !(function () {
                  const t = "error";
                  (or(t, (t) => {
                    const { stackParser: n, attachStacktrace: r } = qr();
                    if (Fe() !== e || Tn()) return;
                    const { msg: i, url: o, line: s, column: a, error: c } = t,
                      u = (function (e, t, n, r) {
                        const i = (e.exception = e.exception || {}),
                          o = (i.values = i.values || []),
                          s = (o[0] = o[0] || {}),
                          a = (s.stacktrace = s.stacktrace || {}),
                          c = (a.frames = a.frames || []),
                          u = r,
                          l = n,
                          d =
                            (function (e) {
                              if (x(e) && 0 !== e.length) {
                                if (e.startsWith("data:")) {
                                  const t = e.match(/^data:([^;]+)/);
                                  return `<data:${t ? t[1] : "text/javascript"}${e.includes("base64,") ? ",base64" : ""}>`;
                                }
                                return e;
                              }
                            })(t) ?? D();
                        return (
                          0 === c.length &&
                            c.push({
                              colno: u,
                              filename: d,
                              function: me,
                              in_app: !0,
                              lineno: l,
                            }),
                          e
                        );
                      })(yn(n, c || i, void 0, r, !1), o, s, a);
                    ((u.level = "error"),
                      wn(u, {
                        originalException: c,
                        mechanism: {
                          handled: !1,
                          type: "auto.browser.global_handlers.onerror",
                        },
                      }));
                  }),
                    sr(t, Dr));
                })();
              })(e),
              Lr("onerror")),
              t.onunhandledrejection &&
                ((function (e) {
                  !(function () {
                    const t = "unhandledrejection";
                    (or(t, (t) => {
                      const { stackParser: n, attachStacktrace: r } = qr();
                      if (Fe() !== e || Tn()) return;
                      const i = (function (e) {
                          if (S(e)) return e;
                          try {
                            if ("reason" in e) return e.reason;
                            if ("detail" in e && "reason" in e.detail)
                              return e.detail.reason;
                          } catch {}
                          return e;
                        })(t),
                        o = S(i)
                          ? {
                              exception: {
                                values: [
                                  {
                                    type: "UnhandledRejection",
                                    value: `Non-Error promise rejection captured with value: ${String(i)}`,
                                  },
                                ],
                              },
                            }
                          : yn(n, i, void 0, r, !0);
                      ((o.level = "error"),
                        wn(o, {
                          originalException: i,
                          mechanism: {
                            handled: !1,
                            type: "auto.browser.global_handlers.onunhandledrejection",
                          },
                        }));
                    }),
                      sr(t, Nr));
                  })();
                })(e),
                Lr("onunhandledrejection")));
          },
        };
      };
      function Lr(e) {
        Tr && K(`Global Handler attached: ${e}`);
      }
      function qr() {
        const e = Fe();
        return (
          e?.getOptions() || { stackParser: () => [], attachStacktrace: !1 }
        );
      }
      function Br(e, t, n, r, i, o) {
        if (!i.exception?.values || !o || !O(o.originalException, Error))
          return;
        const s =
          i.exception.values.length > 0
            ? i.exception.values[i.exception.values.length - 1]
            : void 0;
        s &&
          (i.exception.values = Kr(
            e,
            t,
            r,
            o.originalException,
            n,
            i.exception.values,
            s,
            0,
          ));
      }
      function Kr(e, t, n, r, i, o, s, a) {
        if (o.length >= n + 1) return o;
        let c = [...o];
        if (O(r[i], Error)) {
          Ur(s, a);
          const o = e(t, r[i]),
            u = c.length;
          (zr(o, i, u, a), (c = Kr(e, t, n, r[i], i, [o, ...c], o, u)));
        }
        return (
          Array.isArray(r.errors) &&
            r.errors.forEach((r, o) => {
              if (O(r, Error)) {
                Ur(s, a);
                const u = e(t, r),
                  l = c.length;
                (zr(u, `errors[${o}]`, l, a),
                  (c = Kr(e, t, n, r, i, [u, ...c], u, l)));
              }
            }),
          c
        );
      }
      function Ur(e, t) {
        e.mechanism = {
          handled: !0,
          type: "auto.core.linked_errors",
          ...e.mechanism,
          ...("AggregateError" === e.type && { is_exception_group: !0 }),
          exception_id: t,
        };
      }
      function zr(e, t, n, r) {
        e.mechanism = {
          handled: !0,
          ...e.mechanism,
          type: "chained",
          source: t,
          exception_id: n,
          parent_id: r,
        };
      }
      const Vr = (e = {}) => {
        const t = e.limit || 5,
          n = e.key || "cause";
        return {
          name: "LinkedErrors",
          preprocessEvent(e, r, i) {
            Br(ln, i.getOptions().stackParser, n, t, e, r);
          },
        };
      };
      let Wr = null,
        Hr = null;
      function Gr() {
        return null !== Wr && null !== Hr;
      }
      function Yr() {
        return Hr;
      }
      class Xr {
        static addBreadcrumb(e, t, n, r) {
          if (!Gr()) return;
          const i = Yr();
          i &&
            i.addBreadcrumb({
              category: "logger",
              message: n,
              level: e,
              data: { source: t, ...r },
              timestamp: Date.now() / 1e3,
            });
        }
        static captureError(e, t) {
          if (!Gr()) return;
          const n = Yr(),
            r = Wr;
          if (!n || !r) return;
          const i = n.clone();
          (i.setClient(r),
            t?.source && i.setTag("source_module", t.source),
            t?.feature && i.setTag("feature", t.feature),
            t?.action && i.setTag("action", t.action),
            t?.examId && i.setTag("exam_id", t.examId),
            t?.sessionStartDate &&
              i.setTag("session_start", t.sessionStartDate),
            t?.userUuid && i.setUser({ id: t.userUuid }),
            t?.extra && i.setContext("additional", t.extra),
            "string" == typeof e
              ? i.captureMessage(e, "error")
              : i.captureException(e));
        }
      }
      const Qr = { enableSentry: !1 };
      function Jr() {
        return { ...Qr };
      }
      function Zr(e) {
        return e instanceof Error
          ? { errorName: e.name, errorMessage: e.message, errorStack: e.stack }
          : { errorName: "Error", errorMessage: String(e) };
      }
      class ei extends e {
        constructor(e = "CONTENT") {
          super(e);
        }
        debug(e, t) {
          (l.getLogger(this.context).debug(e, t ?? {}),
            Xr.addBreadcrumb("debug", this.context, e, t));
        }
        info(e, t) {
          (l.getLogger(this.context).info(e, t ?? {}),
            Xr.addBreadcrumb("info", this.context, e, t));
        }
        warn(e, t) {
          (l.getLogger(this.context).warn(e, t ?? {}),
            Xr.addBreadcrumb("warning", this.context, e, t));
        }
        error(e, t, n) {
          const r = t ? Zr(t) : {};
          (l.getLogger(this.context).error(e, { ...r, ...n }),
            Xr.addBreadcrumb("error", this.context, e, n));
          const { currentExamId: i, sessionStartDate: o, userUuid: s } = Jr();
          Xr.captureError(t ?? e, {
            source: this.context,
            feature: n?.feature,
            action: n?.action,
            extra: n,
            examId: n?.examId ?? i,
            sessionStartDate: o,
            userUuid: s,
          });
        }
      }
      const ti = new ei("CONTENT:relay");
      class ni {
        static subscribeEventMessages() {
          null === ni.messageListener &&
            ((ni.messageListener = (e) => {
              "event" === e.action && e.event && ni.relayEvent(e.event);
            }),
            chrome.runtime.onMessage.addListener(ni.messageListener));
        }
        static unsubscribeEventMessages() {
          null !== ni.messageListener &&
            (chrome.runtime.onMessage.removeListener(ni.messageListener),
            (ni.messageListener = null));
        }
        static relayEvent(e) {
          (ti.debug(`Relaying event: ${e.name}`),
            window.postMessage(
              { action: "lockdown-event", event: e },
              window.location.origin,
            ));
        }
      }
      ni.messageListener = null;
      class ri {
        async send(e) {
          (await chrome.tabs.sendMessage(e, {
            action: "event",
            event: { ...this },
          }),
            void 0 !== this.captionSequenceAction &&
              (await this.triggerScreenshot(e)));
        }
        relay() {
          ni.relayEvent(this);
        }
        async triggerScreenshot(e) {
          const t =
            "start" === this.captionSequenceAction
              ? "trigger-screenshot"
              : "stop-screenshot";
          await chrome.tabs.sendMessage(e, { action: t, event: { ...this } });
        }
      }
      class ii extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "focus-in"),
            (this.feature = "focus"),
            (this.captionSequenceAction = "stop"));
        }
      }
      class oi extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "focus-out"),
            (this.feature = "focus"),
            (this.captionSequenceAction = "start"));
        }
      }
      class si {
        constructor() {
          this.isStarted = !1;
        }
        async start(e) {
          if (this.isStarted) this.logger.info("Feature already started");
          else {
            ((this.isStarted = !0),
              void 0 !== e?.id && (this.examTabId = e.id),
              void 0 !== e?.windowId && (this.examWindowId = e.windowId));
            try {
              (await this.onStart(),
                this.logger.info("Feature started successfully"));
            } catch (e) {
              throw ((this.isStarted = !1), e);
            }
          }
        }
        async stop() {
          if (this.isStarted)
            try {
              await this.onStop();
            } finally {
              this.isStarted = !1;
            }
        }
      }
      const ai = {};
      function ci(e) {
        Object.assign(ai, e);
      }
      function ui() {
        return { ...ai };
      }
      function li(e) {
        ai.s3UploadPolicies = (ai.s3UploadPolicies ?? []).filter(
          (t) => t.examId !== e,
        );
      }
      function di(e) {
        (li(e.examId),
          (ai.s3UploadPolicies = ai.s3UploadPolicies ?? []),
          ai.s3UploadPolicies.push(e));
      }
      async function hi(e, t = {}, n = 3e4) {
        const r = new AbortController(),
          i = setTimeout(() => r.abort(), n);
        try {
          return await fetch(e, { ...t, signal: r.signal });
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name)
            throw new Error(`Request timeout after ${n}ms`);
          throw e;
        } finally {
          clearTimeout(i);
        }
      }
      function fi(e) {
        return new Promise((t) => setTimeout(t, e));
      }
      class pi {
        constructor() {
          this.logger = new t("BACKGROUND:s3-upload");
        }
        async getUploadPolicy(e) {
          let t = this.retrieveUploadPolicy(e);
          if (t?.forbidden)
            throw new Error("S3 upload policy is forbidden for this exam");
          if ((void 0 === t && (t = await this.refreshUploadPolicy(e)), !t))
            throw new Error("S3 upload policy could not be retrieved");
          return t;
        }
        async uploadFile(e, t, n, r = !1) {
          const i = n ?? e.name,
            o = `${t.prefix}/${i}`,
            s = new FormData();
          (s.append("key", o),
            Object.entries(t.fields).forEach(([e, t]) => {
              "key" !== e.toLowerCase() && s.append(e, t);
            }),
            s.append("file", e));
          try {
            const i = await hi(t.url, { method: "POST", body: s });
            if (!i.ok) {
              const o = await i.text();
              if (
                (this.logger.warn(`S3 upload error (${i.status}): ${o}`),
                !r && i.status >= 400 && i.status < 500)
              ) {
                (li(t.examId), await fi(2e3));
                const r = await this.getUploadPolicy(t.examId);
                return (
                  this.logger.debug("Retrying upload with refreshed policy"),
                  this.uploadFile(e, r, n, !0)
                );
              }
              throw new Error(`S3 upload error (code: ${i.status}): ${o}`);
            }
            return o;
          } catch (e) {
            throw new Error(
              `Upload failed: ${e instanceof Error ? e.message : String(e)}`,
            );
          }
        }
        async uploadSessionStartTimestamp(e = !1) {
          try {
            const e = await this.getUploadPolicy(),
              { sessionStartDate: t } = ui();
            if (!t) return;
            const n = new Date(t).getTime(),
              r = new File([n.toString()], "session_start.txt", {
                type: "text/plain",
              });
            (await this.uploadFile(r, e),
              this.logger.info(`Session start timestamp uploaded: ${n}`));
          } catch (t) {
            e
              ? this.logger.error("Error uploading session start timestamp", t)
              : await this.uploadSessionStartTimestamp(!0);
          }
        }
        async fetchUploadPolicy(e) {
          try {
            const { baseUrl: t } = ui();
            if (!t) throw new Error("baseUrl is not set in session context");
            const n = `${t}/s3/upload-policy`,
              r = await hi(n, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ examId: e }),
              });
            if (401 === r.status)
              throw new Error("User not authenticated (401)");
            if (!r.ok) {
              if (419 === r.status)
                throw (
                  this.storeForbiddenPolicy(e),
                  new Error(`Upload period for exam ${e} has expired`)
                );
              throw new Error(`Failed to get upload policy: ${r.status}`);
            }
            di(await r.json());
          } catch (e) {
            throw (this.logger.warn("Error fetching upload policy"), e);
          }
        }
        retrieveUploadPolicy(e) {
          const { s3UploadPolicies: t, currentExamId: n } = ui(),
            r = e ?? n;
          return t?.find((e) => e.examId === r);
        }
        storeForbiddenPolicy(e) {
          di({
            examId: e,
            forbidden: !0,
            url: "",
            fields: {},
            prefix: "",
            expiration: 0,
          });
        }
        async refreshUploadPolicy(e) {
          const { currentExamId: t } = ui(),
            n = e ?? t;
          if (void 0 !== n)
            return (
              this.logger.debug(`Refreshing policy for exam ${n}`),
              await this.fetchUploadPolicy(n),
              this.retrieveUploadPolicy(n)
            );
          this.logger.debug("No current exam ID, skipping policy refresh");
        }
      }
      var mi = n(744);
      const gi = Symbol.for("Dexie"),
        yi = globalThis[gi] || (globalThis[gi] = mi);
      if (mi.semVer !== yi.semVer)
        throw new Error(
          `Two different versions of Dexie loaded in the same app: ${mi.semVer} and ${yi.semVer}`,
        );
      const {
          liveQuery: vi,
          mergeRanges: bi,
          rangesOverlap: wi,
          RangeSet: _i,
          cmp: ki,
          Entity: xi,
          PropModification: Ei,
          replacePrefix: Si,
          add: ji,
          remove: Ti,
          DexieYProvider: Ci,
        } = yi,
        Oi = yi,
        Ii = "screenshot",
        Pi = "webcam",
        Ai = "audio",
        Mi = new (class extends Oi {
          constructor() {
            (super("lockdown-db"),
              this.version(1).stores({
                screenshot: "++id, examId, timestamp, retryCount",
                webcam: "++id, examId, timestamp, retryCount",
                audio: "++id, examId, timestamp, retryCount",
              }));
          }
        })();
      function Ri(e) {
        switch (e) {
          case Ii:
            return Mi.screenshot;
          case Pi:
            return Mi.webcam;
          case Ai:
            return Mi.audio;
          default:
            throw new Error(`Unknown store name: ${e}`);
        }
      }
      async function Di(e, t, n, r) {
        return Ri(e)
          .orderBy("timestamp")
          .filter((e) => e.examId === t && (e.retryCount ?? 0) < n)
          .limit(r)
          .toArray();
      }
      async function Fi(e, t, n) {
        return Ri(e)
          .orderBy("timestamp")
          .filter((e) => e.examId === t)
          .limit(n)
          .toArray();
      }
      async function Ni(e, t) {
        return Ri(e)
          .orderBy("timestamp")
          .filter((e) => e.examId !== t)
          .toArray();
      }
      async function $i(e, t) {
        const n = Ri(t);
        await n.delete(e);
      }
      class Li extends si {
        constructor() {
          (super(...arguments),
            (this.onMessageHandler = async (e) => {
              "media-save" === e.greeting &&
                e.feature === this.type &&
                e.data &&
                (async function (e, t) {
                  const n = await Ri(t)
                    .add(e)
                    .catch((e) => {
                      if (
                        "QuotaExceededError" === e.name ||
                        e.message.includes("QuotaExceededError")
                      )
                        throw new Error(
                          `IndexedDB storage error [${t}]: ${e.message}`,
                        );
                      throw e;
                    });
                  if (void 0 === n)
                    throw new Error("Failed to add media: no ID returned");
                  const r = ui();
                  return (
                    r.s3UploadQueueService &&
                      r.s3UploadQueueService.processQueue(),
                    n
                  );
                })(e.data, e.feature)
                  .then(async (t) => {
                    this.logger.info(`Saving ${e.feature} capture: ${t}`);
                  })
                  .catch((t) => {
                    this.logger.error(`Error saving ${e.feature} capture`, t, {
                      feature: e.feature,
                    });
                  });
            }));
        }
        async init() {
          const e = new pi();
          await e.getUploadPolicy();
        }
        async onStart() {
          chrome.runtime.onMessage.addListener(this.onMessageHandler);
        }
        async onStop() {
          chrome.runtime.onMessage.removeListener(this.onMessageHandler);
        }
      }
      class qi extends si {
        async check(e) {
          try {
            const t = await this.onCheck();
            e?.(t);
          } catch (t) {
            e?.({
              result: "error",
              message: `Check failed: ${t instanceof Error ? t.message : String(t)}`,
            });
          }
        }
        getFileName(e, t) {
          return `${e.join("_")}.${t}`;
        }
      }
      class Bi extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "screen-capture-bad-allowed"),
            (this.feature = "screencapture"));
        }
      }
      class Ki extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "screen-capture-not-allowed"),
            (this.feature = "screencapture"));
        }
      }
      class Ui extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "screen-capture-allowed"),
            (this.feature = "screencapture"));
        }
      }
      const zi = new ei("CONTENT:time");
      function Vi() {
        return (
          zi.debug(
            "Server time sync not initialized, falling back to Date.now()",
          ),
          Date.now()
        );
      }
      const Wi = {
        maxWidth: 1280,
        maxHeight: 720,
        quality: 0.5,
        smallResolutionQuality: 0.8,
      };
      function Hi(e, t, n = {}) {
        const {
          maxWidth: r,
          maxHeight: i,
          quality: o,
          smallResolutionQuality: s,
        } = { ...Wi, ...n };
        let a = e.videoWidth,
          c = e.videoHeight,
          u = o;
        if (a > r || c > i) {
          const e = Math.min(r / a, i / c);
          ((a = Math.round(a * e)), (c = Math.round(c * e)));
        } else u = s;
        ((t.width = a), (t.height = c));
        const l = t.getContext("2d");
        return l
          ? (l.drawImage(e, 0, 0, a, c), t.toDataURL("image/jpeg", u))
          : null;
      }
      class Gi extends ri {
        constructor(e = !1) {
          (super(),
            (this.skipAssessmentSessionWarning = e),
            (this.name = "fullscreen-out"),
            (this.feature = "fullscreen"),
            (this.captionSequenceAction = "start"));
        }
      }
      class Yi extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "fullscreen-in"),
            (this.feature = "fullscreen"));
        }
      }
      var Xi,
        Qi = "user-agent",
        Ji = "",
        Zi = "function",
        eo = "object",
        to = "string",
        no = "undefined",
        ro = "browser",
        io = "cpu",
        oo = "device",
        so = "engine",
        ao = "os",
        co = "result",
        uo = "name",
        lo = "type",
        ho = "vendor",
        fo = "version",
        po = "architecture",
        mo = "major",
        go = "model",
        yo = "console",
        vo = "mobile",
        bo = "tablet",
        wo = "smarttv",
        _o = "wearable",
        ko = "xr",
        xo = "embedded",
        Eo = "inapp",
        So = "brands",
        jo = "formFactors",
        To = "fullVersionList",
        Co = "platform",
        Oo = "platformVersion",
        Io = "bitness",
        Po = "sec-ch-ua",
        Ao = Po + "-full-version-list",
        Mo = Po + "-arch",
        Ro = Po + "-" + Io,
        Do = Po + "-form-factors",
        Fo = Po + "-" + vo,
        No = Po + "-" + go,
        $o = Po + "-" + Co,
        Lo = $o + "-version",
        qo = [So, To, vo, go, Co, Oo, po, jo, Io],
        Bo = "Amazon",
        Ko = "Apple",
        Uo = "ASUS",
        zo = "BlackBerry",
        Vo = "Google",
        Wo = "Huawei",
        Ho = "Lenovo",
        Go = "Honor",
        Yo = "LG",
        Xo = "Microsoft",
        Qo = "Motorola",
        Jo = "Nvidia",
        Zo = "OnePlus",
        es = "OPPO",
        ts = "Samsung",
        ns = "Sharp",
        rs = "Sony",
        is = "Xiaomi",
        os = "Zebra",
        ss = "Chrome",
        as = "Chromium",
        cs = "Chromecast",
        us = "Edge",
        ls = "Firefox",
        ds = "Opera",
        hs = "Facebook",
        fs = "Sogou",
        ps = "Mobile ",
        ms = " Browser",
        gs = "Windows",
        ys =
          typeof window !== no && window.navigator ? window.navigator : void 0,
        vs = ys && ys.userAgentData ? ys.userAgentData : void 0,
        bs = function (e) {
          for (var t = {}, n = 0; n < e.length; n++)
            t[e[n].toUpperCase()] = e[n];
          return t;
        },
        ws = function (e, t) {
          if (typeof e === eo && e.length > 0) {
            for (var n in e) if (Es(t) == Es(e[n])) return !0;
            return !1;
          }
          return !!ks(e) && Es(t) == Es(e);
        },
        _s = function (e, t) {
          for (var n in e)
            return (
              /^(browser|cpu|device|engine|os)$/.test(n) || (!!t && _s(e[n]))
            );
        },
        ks = function (e) {
          return typeof e === to;
        },
        xs = function (e) {
          if (e) {
            for (
              var t = [], n = Ts(/\\?\"/g, e).split(","), r = 0;
              r < n.length;
              r++
            )
              if (n[r].indexOf(";") > -1) {
                var i = Os(n[r]).split(";v=");
                t[r] = { brand: i[0], version: i[1] };
              } else t[r] = Os(n[r]);
            return t;
          }
        },
        Es = function (e) {
          return ks(e) ? e.toLowerCase() : e;
        },
        Ss = function (e) {
          return ks(e) ? Ts(/[^\d\.]/g, e).split(".")[0] : void 0;
        },
        js = function (e) {
          for (var t in e)
            if (e.hasOwnProperty(t)) {
              var n = e[t];
              typeof n == eo && 2 == n.length
                ? (this[n[0]] = n[1])
                : (this[n] = void 0);
            }
          return this;
        },
        Ts = function (e, t) {
          return ks(t) ? t.replace(e, Ji) : t;
        },
        Cs = function (e) {
          return Ts(/\\?\"/g, e);
        },
        Os = function (e, t) {
          return (
            (e = Ts(/^\s\s*/, String(e))),
            typeof t === no ? e : e.substring(0, t)
          );
        },
        Is = function (e, t) {
          if (e && t)
            for (var n, r, i, o, s, a, c = 0; c < t.length && !s; ) {
              var u = t[c],
                l = t[c + 1];
              for (n = r = 0; n < u.length && !s && u[n]; )
                if ((s = u[n++].exec(e)))
                  for (i = 0; i < l.length; i++)
                    ((a = s[++r]),
                      typeof (o = l[i]) === eo && o.length > 0
                        ? 2 === o.length
                          ? typeof o[1] == Zi
                            ? (this[o[0]] = o[1].call(this, a))
                            : (this[o[0]] = o[1])
                          : o.length >= 3 &&
                            (typeof o[1] !== Zi || (o[1].exec && o[1].test)
                              ? 3 == o.length
                                ? (this[o[0]] = a
                                    ? a.replace(o[1], o[2])
                                    : void 0)
                                : 4 == o.length
                                  ? (this[o[0]] = a
                                      ? o[3].call(this, a.replace(o[1], o[2]))
                                      : void 0)
                                  : o.length > 4 &&
                                    (this[o[0]] = a
                                      ? o[3].apply(
                                          this,
                                          [a.replace(o[1], o[2])].concat(
                                            o.slice(4),
                                          ),
                                        )
                                      : void 0)
                              : o.length > 3
                                ? (this[o[0]] = a
                                    ? o[1].apply(this, o.slice(2))
                                    : void 0)
                                : (this[o[0]] = a
                                    ? o[1].call(this, a, o[2])
                                    : void 0))
                        : (this[o] = a || void 0));
              c += 2;
            }
        },
        Ps = function (e, t) {
          for (var n in t)
            if (typeof t[n] === eo && t[n].length > 0) {
              for (var r = 0; r < t[n].length; r++)
                if (ws(t[n][r], e)) return "?" === n ? void 0 : n;
            } else if (ws(t[n], e)) return "?" === n ? void 0 : n;
          return t.hasOwnProperty("*") ? t["*"] : e;
        },
        As = {
          ME: "4.90",
          "NT 3.51": "3.51",
          "NT 4.0": "4.0",
          2e3: ["5.0", "5.01"],
          XP: ["5.1", "5.2"],
          Vista: "6.0",
          7: "6.1",
          8: "6.2",
          8.1: "6.3",
          10: ["6.4", "10.0"],
          NT: "",
        },
        Ms = {
          embedded: "Automotive",
          mobile: "Mobile",
          tablet: ["Tablet", "EInk"],
          smarttv: "TV",
          wearable: "Watch",
          xr: ["VR", "XR"],
          "?": ["Desktop", "Unknown"],
          "*": void 0,
        },
        Rs = {
          Chrome: "Google Chrome",
          Edge: "Microsoft Edge",
          "Edge WebView2": "Microsoft Edge WebView2",
          "Chrome WebView": "Android WebView",
          "Chrome Headless": "HeadlessChrome",
          "Huawei Browser": "HuaweiBrowser",
          "MIUI Browser": "Miui Browser",
          "Opera Mobi": "OperaMobile",
          Yandex: "YaBrowser",
        },
        Ds = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [fo, [uo, ps + "Chrome"]],
            [/webview.+edge\/([\w\.]+)/i],
            [fo, [uo, us + " WebView"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [fo, [uo, "Edge"]],
            [
              /(opera mini)\/([-\w\.]+)/i,
              /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
              /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i,
            ],
            [uo, fo],
            [/opios[\/ ]+([\w\.]+)/i],
            [fo, [uo, ds + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [fo, [uo, ds + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [fo, [uo, ds]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [fo, [uo, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [fo, [uo, "Maxthon"]],
            [
              /(kindle)\/([\w\.]+)/i,
              /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
              /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
              /(?:ms|\()(ie) ([\w\.]+)/i,
              /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:lg |qute)browser|palemoon)\/([-\w\.]+)/i,
              /(heytap|ovi|115|surf|qwant)browser\/([\d\.]+)/i,
              /(qwant)(?:ios|mobile)\/([\d\.]+)/i,
              /(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i,
            ],
            [uo, fo],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [fo, [uo, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [fo, [uo, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [fo, [uo, "UCBrowser"]],
            [
              /microm.+\bqbcore\/([\w\.]+)/i,
              /\bqbcore\/([\w\.]+).+microm/i,
              /micromessenger\/([\w\.]+)/i,
            ],
            [fo, [uo, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [fo, [uo, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [fo, [uo, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [fo, [uo, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [fo, [uo, "Smart " + Ho + ms]],
            [/(avast|avg)\/([\w\.]+)/i],
            [[uo, /(.+)/, "$1 Secure" + ms], fo],
            [/\bfocus\/([\w\.]+)/i],
            [fo, [uo, ls + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [fo, [uo, ds + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [fo, [uo, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [fo, [uo, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [fo, [uo, ds + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [fo, [uo, "MIUI" + ms]],
            [/fxios\/([\w\.-]+)/i],
            [fo, [uo, ps + ls]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [fo, [uo, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [[uo, /(.+)/, "$1Browser"], fo],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [[uo, /(.+)/, "$1" + ms], fo],
            [/samsungbrowser\/([\w\.]+)/i],
            [fo, [uo, ts + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [fo, [uo, fs + " Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [[uo, fs + " Mobile"], fo],
            [
              /(electron)\/([\w\.]+) safari/i,
              /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
              /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i,
            ],
            [uo, fo],
            [/(lbbrowser|rekonq)/i],
            [uo],
            [
              /ome\/([\w\.]+) \w* ?(iron) saf/i,
              /ome\/([\w\.]+).+qihu (360)[es]e/i,
            ],
            [fo, uo],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [[uo, hs], fo, [lo, Eo]],
            [
              /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
              /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
              /(daum)apps[\/ ]([\w\.]+)/i,
              /safari (line)\/([\w\.]+)/i,
              /\b(line)\/([\w\.]+)\/iab/i,
              /(alipay)client\/([\w\.]+)/i,
              /(twitter)(?:and| f.+e\/([\w\.]+))/i,
              /(bing)(?:web|sapphire)\/([\w\.]+)/i,
              /(instagram|snapchat|klarna)[\/ ]([-\w\.]+)/i,
            ],
            [uo, fo, [lo, Eo]],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [fo, [uo, "GSA"], [lo, Eo]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [fo, [uo, "TikTok"], [lo, Eo]],
            [/\[(linkedin)app\]/i],
            [uo, [lo, Eo]],
            [/(zalo(?:app)?)[\/\sa-z]*([\w\.-]+)/i],
            [[uo, /(.+)/, "Zalo"], fo, [lo, Eo]],
            [/(chromium)[\/ ]([-\w\.]+)/i],
            [uo, fo],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [fo, [uo, ss + " Headless"]],
            [/wv\).+chrome\/([\w\.]+).+edgw\//i],
            [fo, [uo, us + " WebView2"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [[uo, ss + " WebView"], fo],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [fo, [uo, "Android" + ms]],
            [/chrome\/([\w\.]+) mobile/i],
            [fo, [uo, ps + "Chrome"]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [uo, fo],
            [/version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i],
            [fo, [uo, ps + "Safari"]],
            [/iphone .*mobile(?:\/\w+ | ?)safari/i],
            [[uo, ps + "Safari"]],
            [/version\/([\w\.\,]+) .*(safari)/i],
            [fo, uo],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [uo, [fo, "1"]],
            [/(webkit|khtml)\/([\w\.]+)/i],
            [uo, fo],
            [/(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i],
            [[uo, ps + ls], fo],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [[uo, "Netscape"], fo],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [uo, fo],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [fo, [uo, ls + " Reality"]],
            [
              /ekiohf.+(flow)\/([\w\.]+)/i,
              /(swiftfox)/i,
              /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
              /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|basilisk|waterfox)\/([-\w\.]+)$/i,
              /(firefox)\/([\w\.]+)/i,
              /(mozilla)\/([\w\.]+(?= .+rv\:.+gecko\/\d+)|[0-4][\w\.]+(?!.+compatible))/i,
              /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
              /\b(links) \(([\w\.]+)/i,
            ],
            [uo, [fo, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [uo, [fo, /[^\d\.]+./, Ji]],
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [[po, "amd64"]],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [[po, "ia32"]],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [[po, "arm64"]],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [[po, "armhf"]],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [[po, "arm"]],
            [/ sun4\w[;\)]/i],
            [[po, "sparc"]],
            [
              /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i,
              /((ppc|powerpc)(64)?)( mac|;|\))/i,
              /(?:osf1|[freopnt]{3,4}bsd) (alpha)/i,
            ],
            [[po, /ower/, Ji, Es]],
            [/mc680.0/i],
            [[po, "68k"]],
            [/winnt.+\[axp/i],
            [[po, "alpha"]],
          ],
          device: [
            [
              /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i,
            ],
            [go, [ho, ts], [lo, bo]],
            [
              /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
              /samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
              /sec-(sgh\w+)/i,
            ],
            [go, [ho, ts], [lo, vo]],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)[\/\);]/i],
            [go, [ho, Ko], [lo, vo]],
            [
              /\b(?:ios|apple\w+)\/.+[\(\/](ipad)/i,
              /\b(ipad)[\d,]*[;\] ].+(mac |i(pad)?)os/i,
            ],
            [go, [ho, Ko], [lo, bo]],
            [/(macintosh);/i],
            [go, [ho, Ko]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [go, [ho, ns], [lo, vo]],
            [
              /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i,
            ],
            [go, [ho, Go], [lo, bo]],
            [/honor([-\w ]+)[;\)]/i],
            [go, [ho, Go], [lo, vo]],
            [
              /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i,
            ],
            [go, [ho, Wo], [lo, bo]],
            [
              /(?:huawei) ?([-\w ]+)[;\)]/i,
              /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][\dc][adnt]?)\b(?!.+d\/s)/i,
            ],
            [go, [ho, Wo], [lo, vo]],
            [
              /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
              /\b(?:xiao)?((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i,
            ],
            [
              [go, /_/g, " "],
              [ho, is],
              [lo, bo],
            ],
            [
              /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
              /\b; (\w+) build\/hm\1/i,
              /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
              /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
              /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
              /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note|max|cc)?[_ ]?(?:\d{0,2}\w?)[_ ]?(?:plus|se|lite|pro)?( 5g|lte)?)(?: bui|\))/i,
              / ([\w ]+) miui\/v?\d/i,
            ],
            [
              [go, /_/g, " "],
              [ho, is],
              [lo, vo],
            ],
            [
              /droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-k]\w[1m]10)\b/i,
              /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i,
            ],
            [go, [ho, Zo], [lo, vo]],
            [
              /; (\w+) bui.+ oppo/i,
              /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i,
            ],
            [go, [ho, es], [lo, vo]],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [
              go,
              [
                ho,
                Ps,
                {
                  OnePlus: ["203", "304", "403", "404", "413", "415"],
                  "*": es,
                },
              ],
              [lo, bo],
            ],
            [/(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i],
            [go, [ho, "BLU"], [lo, vo]],
            [/; vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [go, [ho, "Vivo"], [lo, vo]],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [go, [ho, "Realme"], [lo, vo]],
            [
              /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
              /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i,
            ],
            [go, [ho, Ho], [lo, bo]],
            [/lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i],
            [go, [ho, Ho], [lo, vo]],
            [
              /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
              /\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
              /((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i,
            ],
            [go, [ho, Qo], [lo, vo]],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [go, [ho, Qo], [lo, bo]],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [go, [ho, Yo], [lo, bo]],
            [
              /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
              /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
              /\blg-?([\d\w]+) bui/i,
            ],
            [go, [ho, Yo], [lo, vo]],
            [/(nokia) (t[12][01])/i],
            [ho, go, [lo, bo]],
            [
              /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
              /nokia[-_ ]?(([-\w\. ]*?))( bui|\)|;|\/)/i,
            ],
            [
              [go, /_/g, " "],
              [lo, vo],
              [ho, "Nokia"],
            ],
            [/(pixel (c|tablet))\b/i],
            [go, [ho, Vo], [lo, bo]],
            [
              /droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i,
            ],
            [go, [ho, Vo], [lo, vo]],
            [/(google) (pixelbook( go)?)/i],
            [ho, go],
            [
              /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i,
            ],
            [go, [ho, rs], [lo, vo]],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [go, "Xperia Tablet"],
              [ho, rs],
              [lo, bo],
            ],
            [
              /(alexa)webm/i,
              /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
              /(kf[a-z]+)( bui|\)).+silk\//i,
            ],
            [go, [ho, Bo], [lo, bo]],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [go, /(.+)/g, "Fire Phone $1"],
              [ho, Bo],
              [lo, vo],
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [go, ho, [lo, bo]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /(?:blackberry|\(bb10;) (\w+)/i],
            [go, [ho, zo], [lo, vo]],
            [
              /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i,
            ],
            [go, [ho, Uo], [lo, bo]],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [go, [ho, Uo], [lo, vo]],
            [/(nexus 9)/i],
            [go, [ho, "HTC"], [lo, bo]],
            [
              /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
              /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
              /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i,
            ],
            [ho, [go, /_/g, " "], [lo, vo]],
            [
              /tcl (xess p17aa)/i,
              /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i,
            ],
            [go, [ho, "TCL"], [lo, bo]],
            [
              /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i,
            ],
            [go, [ho, "TCL"], [lo, vo]],
            [/(itel) ((\w+))/i],
            [
              [ho, Es],
              go,
              [lo, Ps, { tablet: ["p10001l", "w7001"], "*": "mobile" }],
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [go, [ho, "Acer"], [lo, bo]],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [go, [ho, "Meizu"], [lo, vo]],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [go, [ho, "Ulefone"], [lo, vo]],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [go, [ho, "Energizer"], [lo, vo]],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [go, [ho, "Cat"], [lo, vo]],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [go, [ho, "Smartfren"], [lo, vo]],
            [/droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i],
            [go, [ho, "Nothing"], [lo, vo]],
            [
              /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
              /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i,
            ],
            [go, [ho, "Archos"], [lo, bo]],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [go, [ho, "Archos"], [lo, vo]],
            [/; (n159v)/i],
            [go, [ho, "HMD"], [lo, vo]],
            [
              /(imo) (tab \w+)/i,
              /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i,
            ],
            [ho, go, [lo, bo]],
            [
              /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
              /; (blu|hmd|imo|infinix|lava|oneplus|tcl|wiko)[_ ]([\w\+ ]+?)(?: bui|\)|; r)/i,
              /(hp) ([\w ]+\w)/i,
              /(microsoft); (lumia[\w ]+)/i,
              /(oppo) ?([\w ]+) bui/i,
              /(hisense) ([ehv][\w ]+)\)/i,
              /droid[^;]+; (philips)[_ ]([sv-x][\d]{3,4}[xz]?)/i,
            ],
            [ho, go, [lo, vo]],
            [
              /(kobo)\s(ereader|touch)/i,
              /(hp).+(touchpad(?!.+tablet)|tablet)/i,
              /(kindle)\/([\w\.]+)/i,
            ],
            [ho, go, [lo, bo]],
            [/(surface duo)/i],
            [go, [ho, Xo], [lo, bo]],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [go, [ho, "Fairphone"], [lo, vo]],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [go, [ho, Jo], [lo, bo]],
            [/(sprint) (\w+)/i],
            [ho, go, [lo, vo]],
            [/(kin\.[onetw]{3})/i],
            [
              [go, /\./g, " "],
              [ho, Xo],
              [lo, vo],
            ],
            [/droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [go, [ho, os], [lo, bo]],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [go, [ho, os], [lo, vo]],
            [/(philips)[\w ]+tv/i, /smart-tv.+(samsung)/i],
            [ho, [lo, wo]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [go, /^/, "SmartTV"],
              [ho, ts],
              [lo, wo],
            ],
            [/(vizio)(?: |.+model\/)(\w+-\w+)/i, /tcast.+(lg)e?. ([-\w]+)/i],
            [ho, go, [lo, wo]],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [ho, Yo],
              [lo, wo],
            ],
            [/(apple) ?tv/i],
            [ho, [go, Ko + " TV"], [lo, wo]],
            [/crkey.*devicetype\/chromecast/i],
            [
              [go, cs + " Third Generation"],
              [ho, Vo],
              [lo, wo],
            ],
            [/crkey.*devicetype\/([^/]*)/i],
            [
              [go, /^/, "Chromecast "],
              [ho, Vo],
              [lo, wo],
            ],
            [/fuchsia.*crkey/i],
            [
              [go, cs + " Nest Hub"],
              [ho, Vo],
              [lo, wo],
            ],
            [/crkey/i],
            [
              [go, cs],
              [ho, Vo],
              [lo, wo],
            ],
            [/(portaltv)/i],
            [go, [ho, hs], [lo, wo]],
            [/droid.+aft(\w+)( bui|\))/i],
            [go, [ho, Bo], [lo, wo]],
            [/(shield \w+ tv)/i],
            [go, [ho, Jo], [lo, wo]],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [go, [ho, ns], [lo, wo]],
            [/(bravia[\w ]+)( bui|\))/i],
            [go, [ho, rs], [lo, wo]],
            [/(mi(tv|box)-?\w+) bui/i],
            [go, [ho, is], [lo, wo]],
            [/Hbbtv.*(technisat) (.*);/i],
            [ho, go, [lo, wo]],
            [
              /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
              /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i,
            ],
            [
              [ho, /.+\/(\w+)/, "$1", Ps, { LG: "lge" }],
              [go, Os],
              [lo, wo],
            ],
            [/(playstation \w+)/i],
            [go, [ho, rs], [lo, yo]],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [go, [ho, Xo], [lo, yo]],
            [/(ouya)/i, /(nintendo) (\w+)/i, /(retroid) (pocket ([^\)]+))/i],
            [ho, go, [lo, yo]],
            [/droid.+; (shield)( bui|\))/i],
            [go, [ho, Jo], [lo, yo]],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [go, [ho, ts], [lo, _o]],
            [
              /((pebble))app/i,
              /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i,
            ],
            [ho, go, [lo, _o]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [go, [ho, es], [lo, _o]],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [go, [ho, Ko], [lo, _o]],
            [/(opwwe\d{3})/i],
            [go, [ho, Zo], [lo, _o]],
            [/(moto 360)/i],
            [go, [ho, Qo], [lo, _o]],
            [/(smartwatch 3)/i],
            [go, [ho, rs], [lo, _o]],
            [/(g watch r)/i],
            [go, [ho, Yo], [lo, _o]],
            [/droid.+; (wt63?0{2,3})\)/i],
            [go, [ho, os], [lo, _o]],
            [/droid.+; (glass) \d/i],
            [go, [ho, Vo], [lo, ko]],
            [/(pico) ([\w ]+) os\d/i],
            [ho, go, [lo, ko]],
            [/(quest( \d| pro)?s?).+vr/i],
            [go, [ho, hs], [lo, ko]],
            [/mobile vr; rv.+firefox/i],
            [[lo, ko]],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [ho, [lo, xo]],
            [/(aeobc)\b/i],
            [go, [ho, Bo], [lo, xo]],
            [/(homepod).+mac os/i],
            [go, [ho, Ko], [lo, xo]],
            [/windows iot/i],
            [[lo, xo]],
            [/droid.+; ([\w- ]+) (4k|android|smart|google)[- ]?tv/i],
            [go, [lo, wo]],
            [
              /\b((4k|android|smart|opera)[- ]?tv|tv; rv:|large screen[\w ]+safari)\b/i,
            ],
            [[lo, wo]],
            [
              /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew|; hmsc).+?(mobile|vr|\d) safari/i,
            ],
            [go, [lo, Ps, { mobile: "Mobile", xr: "VR", "*": bo }]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [[lo, bo]],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [[lo, vo]],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [go, [ho, "Generic"]],
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [fo, [uo, us + "HTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [uo, fo],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [fo, [uo, "Blink"]],
            [
              /(presto)\/([\w\.]+)/i,
              /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
              /ekioh(flow)\/([\w\.]+)/i,
              /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
              /(icab)[\/ ]([23]\.[\d\.]+)/i,
              /\b(libweb)/i,
            ],
            [uo, fo],
            [/ladybird\//i],
            [[uo, "LibWeb"]],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [fo, uo],
          ],
          os: [
            [/(windows nt) (6\.[23]); arm/i],
            [
              [uo, /N/, "R"],
              [fo, Ps, As],
            ],
            [
              /(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,
              /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i,
            ],
            [uo, fo],
            [
              /windows nt ?([\d\.\)]*)(?!.+xbox)/i,
              /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i,
            ],
            [
              [fo, /(;|\))/g, "", Ps, As],
              [uo, gs],
            ],
            [/(windows ce)\/?([\d\.]*)/i],
            [uo, fo],
            [
              /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
              /(?:ios;fbsv|ios(?=.+ip(?:ad|hone))|ip(?:ad|hone)(?: |.+i(?:pad)?)os)[\/ ]([\w\.]+)/i,
              /cfnetwork\/.+darwin/i,
            ],
            [
              [fo, /_/g, "."],
              [uo, "iOS"],
            ],
            [
              /(mac os x) ?([\w\. ]*)/i,
              /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i,
            ],
            [
              [uo, "macOS"],
              [fo, /_/g, "."],
            ],
            [/android ([\d\.]+).*crkey/i],
            [fo, [uo, cs + " Android"]],
            [/fuchsia.*crkey\/([\d\.]+)/i],
            [fo, [uo, cs + " Fuchsia"]],
            [/crkey\/([\d\.]+).*devicetype\/smartspeaker/i],
            [fo, [uo, cs + " SmartSpeaker"]],
            [/linux.*crkey\/([\d\.]+)/i],
            [fo, [uo, cs + " Linux"]],
            [/crkey\/([\d\.]+)/i],
            [fo, [uo, cs]],
            [/droid ([\w\.]+)\b.+(android[- ]x86)/i],
            [fo, uo],
            [/(ubuntu) ([\w\.]+) like android/i],
            [[uo, /(.+)/, "$1 Touch"], fo],
            [
              /(harmonyos)[\/ ]?([\d\.]*)/i,
              /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i,
            ],
            [uo, fo],
            [/\(bb(10);/i],
            [fo, [uo, zo]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [fo, [uo, "Symbian"]],
            [
              /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i,
            ],
            [fo, [uo, ls + " OS"]],
            [
              /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,
              /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i,
            ],
            [fo, [uo, "webOS"]],
            [/web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i],
            [
              [
                fo,
                Ps,
                {
                  25: "120",
                  24: "108",
                  23: "94",
                  22: "87",
                  6: "79",
                  5: "68",
                  4: "53",
                  3: "38",
                  2: "538",
                  1: "537",
                  "*": "TV",
                },
              ],
              [uo, "webOS"],
            ],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [fo, [uo, "watchOS"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [[uo, "Chrome OS"], fo],
            [
              /panasonic;(viera)/i,
              /(netrange)mmh/i,
              /(nettv)\/(\d+\.[\w\.]+)/i,
              /(nintendo|playstation) (\w+)/i,
              /(xbox); +xbox ([^\);]+)/i,
              /(pico) .+os([\w\.]+)/i,
              /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
              /linux.+(mint)[\/\(\) ]?([\w\.]*)/i,
              /(mageia|vectorlinux|fuchsia|arcaos|arch(?= ?linux))[;l ]([\d\.]*)/i,
              /([kxln]?ubuntu|debian|suse|opensuse|gentoo|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire|knoppix)(?: gnu[\/ ]linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
              /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
              /\b(aix)[; ]([1-9\.]{0,4})/i,
              /(hurd|linux|morphos)(?: (?:arm|x86|ppc)\w*| ?)([\w\.]*)/i,
              /(gnu) ?([\w\.]*)/i,
              /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
              /(haiku) ?(r\d)?/i,
            ],
            [uo, fo],
            [/(sunos) ?([\d\.]*)/i],
            [[uo, "Solaris"], fo],
            [
              /\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,
              /(unix) ?([\w\.]*)/i,
            ],
            [uo, fo],
          ],
        },
        Fs =
          (js.call(
            (Xi = { init: {}, isIgnore: {}, isIgnoreRgx: {}, toString: {} })
              .init,
            [
              [ro, [uo, fo, mo, lo]],
              [io, [po]],
              [oo, [lo, go, ho]],
              [so, [uo, fo]],
              [ao, [uo, fo]],
            ],
          ),
          js.call(Xi.isIgnore, [
            [ro, [fo, mo]],
            [so, [fo]],
            [ao, [fo]],
          ]),
          js.call(Xi.isIgnoreRgx, [
            [ro, / ?browser$/i],
            [ao, / ?os$/i],
          ]),
          js.call(Xi.toString, [
            [ro, [uo, fo]],
            [io, [po]],
            [oo, [ho, go]],
            [so, [uo, fo]],
            [ao, [uo, fo]],
          ]),
          Xi),
        Ns = function (e, t) {
          var n = Fs.init[t],
            r = Fs.isIgnore[t] || 0,
            i = Fs.isIgnoreRgx[t] || 0,
            o = Fs.toString[t] || 0;
          function s() {
            js.call(this, n);
          }
          return (
            (s.prototype.getItem = function () {
              return e;
            }),
            (s.prototype.withClientHints = function () {
              return vs
                ? vs.getHighEntropyValues(qo).then(function (t) {
                    return e.setCH(new $s(t, !1)).parseCH().get();
                  })
                : e.parseCH().get();
            }),
            (s.prototype.withFeatureCheck = function () {
              return e.detectFeature().get();
            }),
            t != co &&
              ((s.prototype.is = function (e) {
                var t = !1;
                for (var n in this)
                  if (
                    this.hasOwnProperty(n) &&
                    !ws(r, n) &&
                    Es(i ? Ts(i, this[n]) : this[n]) == Es(i ? Ts(i, e) : e)
                  ) {
                    if (((t = !0), e != no)) break;
                  } else if (e == no && t) {
                    t = !t;
                    break;
                  }
                return t;
              }),
              (s.prototype.toString = function () {
                var e = Ji;
                for (var t in o)
                  typeof this[o[t]] !== no &&
                    (e += (e ? " " : Ji) + this[o[t]]);
                return e || no;
              })),
            vs ||
              (s.prototype.then = function (e) {
                var t = this,
                  n = function () {
                    for (var e in t) t.hasOwnProperty(e) && (this[e] = t[e]);
                  };
                n.prototype = {
                  is: s.prototype.is,
                  toString: s.prototype.toString,
                };
                var r = new n();
                return (e(r), r);
              }),
            new s()
          );
        };
      function $s(e, t) {
        if (((e = e || {}), js.call(this, qo), t))
          js.call(this, [
            [So, xs(e[Po])],
            [To, xs(e[Ao])],
            [vo, /\?1/.test(e[Fo])],
            [go, Cs(e[No])],
            [Co, Cs(e[$o])],
            [Oo, Cs(e[Lo])],
            [po, Cs(e[Mo])],
            [jo, xs(e[Do])],
            [Io, Cs(e[Ro])],
          ]);
        else
          for (var n in e)
            this.hasOwnProperty(n) && typeof e[n] !== no && (this[n] = e[n]);
      }
      function Ls(e, t, n, r) {
        return (
          (this.get = function (e) {
            return e
              ? this.data.hasOwnProperty(e)
                ? this.data[e]
                : void 0
              : this.data;
          }),
          (this.set = function (e, t) {
            return ((this.data[e] = t), this);
          }),
          (this.setCH = function (e) {
            return ((this.uaCH = e), this);
          }),
          (this.detectFeature = function () {
            if (ys && ys.userAgent == this.ua)
              switch (this.itemType) {
                case ro:
                  ys.brave &&
                    typeof ys.brave.isBrave == Zi &&
                    this.set(uo, "Brave");
                  break;
                case oo:
                  (!this.get(lo) && vs && vs[vo] && this.set(lo, vo),
                    "Macintosh" == this.get(go) &&
                      ys &&
                      typeof ys.standalone !== no &&
                      ys.maxTouchPoints &&
                      ys.maxTouchPoints > 2 &&
                      this.set(go, "iPad").set(lo, bo));
                  break;
                case ao:
                  !this.get(uo) && vs && vs[Co] && this.set(uo, vs[Co]);
                  break;
                case co:
                  var e = this.data,
                    t = function (t) {
                      return e[t].getItem().detectFeature().get();
                    };
                  this.set(ro, t(ro))
                    .set(io, t(io))
                    .set(oo, t(oo))
                    .set(so, t(so))
                    .set(ao, t(ao));
              }
            return this;
          }),
          (this.parseUA = function () {
            switch (
              (this.itemType != co && Is.call(this.data, this.ua, this.rgxMap),
              this.itemType)
            ) {
              case ro:
                this.set(mo, Ss(this.get(fo)));
                break;
              case ao:
                if ("iOS" == this.get(uo) && "18.6" == this.get(fo)) {
                  var e = /\) Version\/([\d\.]+)/.exec(this.ua);
                  e &&
                    parseInt(e[1].substring(0, 2), 10) >= 26 &&
                    this.set(fo, e[1]);
                }
            }
            return this;
          }),
          (this.parseCH = function () {
            var e = this.uaCH,
              t = this.rgxMap;
            switch (this.itemType) {
              case ro:
              case so:
                var n,
                  r = e[To] || e[So];
                if (r)
                  for (var i = 0; i < r.length; i++) {
                    var o = r[i].brand || r[i],
                      s = r[i].version;
                    (this.itemType == ro &&
                      !/not.a.brand/i.test(o) &&
                      (!n ||
                        (/Chrom/.test(n) && o != as) ||
                        (n == us && /WebView2/.test(o))) &&
                      ((o = Ps(o, Rs)),
                      ((n = this.get(uo)) &&
                        !/Chrom/.test(n) &&
                        /Chrom/.test(o)) ||
                        this.set(uo, o).set(fo, s).set(mo, Ss(s)),
                      (n = o)),
                      this.itemType == so && o == as && this.set(fo, s));
                  }
                break;
              case io:
                var a = e[po];
                a &&
                  (a && "64" == e[Io] && (a += "64"),
                  Is.call(this.data, a + ";", t));
                break;
              case oo:
                if (
                  (e[vo] && this.set(lo, vo),
                  e[go] &&
                    (this.set(go, e[go]), !this.get(lo) || !this.get(ho)))
                ) {
                  var c = {};
                  (Is.call(c, "droid 9; " + e[go] + ")", t),
                    !this.get(lo) && c.type && this.set(lo, c.type),
                    !this.get(ho) && c.vendor && this.set(ho, c.vendor));
                }
                if (e[jo]) {
                  var u;
                  if ("string" != typeof e[jo])
                    for (var l = 0; !u && l < e[jo].length; )
                      u = Ps(e[jo][l++], Ms);
                  else u = Ps(e[jo], Ms);
                  this.set(lo, u);
                }
                break;
              case ao:
                var d = e[Co];
                if (d) {
                  var h = e[Oo];
                  (d == gs && (h = parseInt(Ss(h), 10) >= 13 ? "11" : "10"),
                    this.set(uo, d).set(fo, h));
                }
                this.get(uo) == gs &&
                  "Xbox" == e[go] &&
                  this.set(uo, "Xbox").set(fo, void 0);
                break;
              case co:
                var f = this.data,
                  p = function (t) {
                    return f[t].getItem().setCH(e).parseCH().get();
                  };
                this.set(ro, p(ro))
                  .set(io, p(io))
                  .set(oo, p(oo))
                  .set(so, p(so))
                  .set(ao, p(ao));
            }
            return this;
          }),
          js.call(this, [
            ["itemType", e],
            ["ua", t],
            ["uaCH", r],
            ["rgxMap", n],
            ["data", Ns(this, e)],
          ]),
          this
        );
      }
      function qs(e, t, n) {
        if (
          (typeof e === eo
            ? (_s(e, !0)
                ? (typeof t === eo && (n = t), (t = e))
                : ((n = e), (t = void 0)),
              (e = void 0))
            : typeof e !== to || _s(t, !0) || ((n = t), (t = void 0)),
          n)
        )
          if (typeof n.append === Zi) {
            var r = {};
            (n.forEach(function (e, t) {
              r[String(t).toLowerCase()] = e;
            }),
              (n = r));
          } else {
            var i = {};
            for (var o in n)
              n.hasOwnProperty(o) && (i[String(o).toLowerCase()] = n[o]);
            n = i;
          }
        if (!(this instanceof qs)) return new qs(e, t, n).getResult();
        var s =
            typeof e === to
              ? e
              : n && n[Qi]
                ? n[Qi]
                : ys && ys.userAgent
                  ? ys.userAgent
                  : Ji,
          a = new $s(n, !0),
          c = t
            ? (function (e, t) {
                var n = {},
                  r = t;
                if (!_s(t))
                  for (var i in ((r = {}), t))
                    for (var o in t[i]) r[o] = t[i][o].concat(r[o] ? r[o] : []);
                for (var s in e)
                  n[s] =
                    r[s] && r[s].length % 2 == 0 ? r[s].concat(e[s]) : e[s];
                return n;
              })(Ds, t)
            : Ds,
          u = function (e) {
            return e == co
              ? function () {
                  return new Ls(e, s, c, a)
                    .set("ua", s)
                    .set(ro, this.getBrowser())
                    .set(io, this.getCPU())
                    .set(oo, this.getDevice())
                    .set(so, this.getEngine())
                    .set(ao, this.getOS())
                    .get();
                }
              : function () {
                  return new Ls(e, s, c[e], a).parseUA().get();
                };
          };
        return (
          js
            .call(this, [
              ["getBrowser", u(ro)],
              ["getCPU", u(io)],
              ["getDevice", u(oo)],
              ["getEngine", u(so)],
              ["getOS", u(ao)],
              ["getResult", u(co)],
              [
                "getUA",
                function () {
                  return s;
                },
              ],
              [
                "setUA",
                function (e) {
                  return (ks(e) && (s = Os(e, 500)), this);
                },
              ],
            ])
            .setUA(s),
          this
        );
      }
      ((qs.VERSION = "2.0.6"),
        (qs.BROWSER = bs([uo, fo, mo, lo])),
        (qs.CPU = bs([po])),
        (qs.DEVICE = bs([go, ho, lo, yo, vo, wo, bo, _o, xo])),
        (qs.ENGINE = qs.OS = bs([uo, fo])));
      class Bs extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "webcam-not-allowed"),
            (this.feature = "webcam"));
        }
      }
      class Ks extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "webcam-allowed"),
            (this.feature = "webcam"));
        }
      }
      class Us extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "audio-allowed"),
            (this.feature = "audio"));
        }
      }
      class zs extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "audio-not-allowed"),
            (this.feature = "audio"));
        }
      }
      const Vs = "audio/mp4;codecs=opus";
      class Ws extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "extension-enabled"),
            (this.feature = "theiaExtension"));
        }
      }
      class Hs extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "extension-disabled"),
            (this.feature = "theiaExtension"));
        }
      }
      const Gs = new ei("CONTENT:feature-service");
      class Ys {
        static async startAllFeatures() {
          await Ys.startFeaturesList(Object.keys(ia));
        }
        static async startFeaturesList(e) {
          const t = e.map((e) => Ys.startFeatureByName(e));
          await Promise.all(t);
        }
        static async startFeatureByName(e) {
          const t = ia[e];
          t
            ? (t.background && (await Ys.handleFeature("start", e)),
              t.content && (await Ys.startContentFeature(e)))
            : Gs.warn(`Feature "${e}" non trouvée.`);
        }
        static async stopAllFeatures() {
          const e = Object.entries(ia).map(async ([e, t]) => {
            (t.content && (await Ys.stopContentFeature(e)),
              t.background && Ys.handleFeature("stop", e));
          });
          await Promise.all(e);
        }
        static checkAllAuthorizedFeatures() {
          const e = Object.entries(ia).map(([e, t]) => {
            if (t.authorisation)
              return Ys.checkAutorizationFeature(e).then(() =>
                t.background ? Ys.handleFeature("init", e) : void 0,
              );
          });
          return Promise.all(e);
        }
        static async handleFeature(e, t) {
          const n = { greeting: e, feature: t, sessionContext: Jr() },
            r = await new Promise((e) => {
              chrome.runtime.sendMessage(n, (t) => {
                e(t);
              });
            });
          r && "success" === r.result
            ? Gs.info(`${e} ${t} successfully`)
            : Gs.error(
                `Error ${e} ${t}: ${r?.message ?? "Unknown error"}`,
                r?.error
                  ? (function (e) {
                      const t = new Error(e.errorMessage);
                      return (
                        (t.name = e.errorName ?? "Error"),
                        e.errorStack && (t.stack = e.errorStack),
                        t
                      );
                    })(r.error)
                  : void 0,
                { feature: t, action: e },
              );
        }
        static async startContentFeature(e) {
          try {
            const t = this.getOrCreateContentFeatureInstance(e);
            await t.start();
          } catch (t) {
            Gs.error(`Error starting content feature ${e}`, t, {
              feature: e,
              action: "start",
            });
          }
        }
        static async stopContentFeature(e) {
          try {
            const t = ia[e];
            if (!t?.content)
              return void Gs.warn(`Content feature ${e} not found`);
            const n = Ys.contentFeatureInstances.get(e);
            if (!n) return void Gs.debug(`Content feature ${e} is not started`);
            (await n.stop(),
              Ys.contentFeatureInstances.delete(e),
              Gs.info(`Stopped content feature ${e} successfully`));
          } catch (t) {
            Gs.error(`Error stopping content feature ${e}`, t, {
              feature: e,
              action: "stop",
            });
          }
        }
        static async checkAutorizationFeature(e) {
          try {
            const t = this.getOrCreateContentFeatureInstance(e);
            if (!(t instanceof qi))
              return void Gs.debug(
                `Content feature ${e} don't need authorization`,
              );
            (await t.check(),
              Ys.contentFeatureInstances.set(e, t),
              Gs.info(`Check content feature ${e} successfully`));
          } catch (t) {
            Gs.error(`Error checking content feature ${e}`, t, {
              feature: e,
              action: "check",
            });
          }
        }
        static getOrCreateContentFeatureInstance(e) {
          const t = ia[e];
          if (!t?.content) throw new Error(`Content feature ${e} not found`);
          let n = Ys.contentFeatureInstances.get(e);
          return (
            n ||
              ((n = new (0, t.content)()),
              Ys.contentFeatureInstances.set(e, n)),
            n
          );
        }
      }
      let Xs;
      Ys.contentFeatureInstances = new Map();
      class Qs extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "no-blacklisted-extensions-detected"),
            (this.feature = "extensions"));
        }
      }
      class Js extends ri {
        constructor(e) {
          (super(),
            (this.extensions = e),
            (this.name = "blacklisted-extensions-detected"),
            (this.feature = "extensions"));
        }
      }
      const Zs = [
          "ofpnmcalabcbjgholdjcjblkibolbppb",
          "camppjleccjaphfdbohjdohecfnoikec",
          "difoiogjjojoaoomphldepapgpbgkhkb",
          "mhnlakgilnojmhinhkckjpncpbhabphi",
          "jgjaeacdkonaoafenlfkkkmbaopkbilf",
          "enidomlnjnmlajkpchdomplegmajegek",
          "jjdnakkfjnnbbckhifcfchagnpofjffo",
          "aalimjdlnoblcaijckblpolfdchlncfl",
          "jjmmmjpffkhgglibjemorbcjclkenplp",
          "fnmihdojmnkclgjpcoonokmkhjpjechg",
          "npphdmcakmfhllhblkealgkeefamebih",
          "cakobppopkpmmglabcdcklncbckjpkcl",
          "becfinhbfclcgokjlobojlnldbfillpf",
          "bmhcbmnbenmcecpmpepghooflbehcack",
          "dfbnddndcmilnhdfmmaolepiaefacnpo",
          "jcmcneaafjdnbcjgfjjagjhfjfaafknn",
          "kgagmflnaddppdilfjaametfimimkgjn",
          "hlgbcneanomplepojfcnclggenpcoldo",
          "bnaffjbjpgiagpondjlnneblepbdchol",
          "ddlbpiadoechcolndfeaonajmngmhblj",
          "kbfnbcaeplbcioakkpcpgfkobkghlhen",
          "iidnbdjijdkbmajdffnidomddglmieko",
          "nllcnknpjnininklegdoijpljgdjkijc",
          "fllgimdpbnjibpkhecncljdlhfjlkcln",
          "ljfoeinjpaedjfecbmggjgodbgkmjkjk",
          "cdjifpfganmhoojfclednjdnnpooaojb",
          "kadjdnfgjmboohjflabbgppdponlcjhl",
          "blillmbchncajnhkjfdnincfndboieik",
          "meeflhfgplgljdpncgdldcdhcopkcbgb",
          "pfndaklgcligfheioiligjplclmonecj",
          "giljefjelffjbokjcpinhagileehkmi",
          "mbniclmhobmnbnlknjgklejfclhfpfgp",
          "llimhhconnjiflfimocjggfjdlmlhblm",
          "fnpjjmcljgecbdkdepobajebnbnlaolh",
          "jbcjicadnkdbialddmdpcjanfnkokdme",
          "dmhokmejddnmdidhlfkmfopdmjndjnkk",
          "hpgjeojnkmmbhghmokgblagoaeclhfcd",
          "fjhklplbjgmecclcoedbjgbifijmniog",
          "jdnkcmhmkghbbljgkejnkfjnelkdlkci",
          "gmplifeipgjgcogjopbdkdlhjdmbgbcn",
          "eepbipegebghkbeegogiiihfmddcfgde",
          "jjagfggccjklmmojofjfmhpbiheddjmo",
          "kpeojjffclpclpmllfknjblbhnpkagaa",
          "iibninhmiggehlcdolcilmhacighjamp",
          "hfjbmagddngcpeloejdejnfgbamkjaeg",
          "hecbhjnimlpejfeocfjcconpiepianom",
          "klbibkeccnjlkjkiokjodocebajanakg",
          "igkmdkkhpfoohbkjbipdimajfbdfiboi",
          "meimoidfecamngeoanhnpdjjdcefoldn",
          "jffhmoicahekimgjcfkbkcbfhfolacbl",
          "gkocbhdoiplicmigbhhbionhbbfncjnc",
          "nnhgnopghnkckfgagkbimfgclmhgbjbo",
          "gknngnpdmjcoheeaebeaebgofibbcdfp",
          "clbijjdccfagomkofjbggpfejnhnfixb",
          "ldioefohkjniadmagbklfpnoefbgimgb",
          "omhjbdbkgjheajbidepdlmhfpigjboea",
          "aehpbjchceidjahglbbfcogbgiglaadj",
          "ggkklpjalcgnjobjkgookplgbhcodhka",
          "ionnbcbbbopbjcnlaimhbjhnlnkdpkhp",
          "edbeiialhnjhgdbolobhmeohhenmccjj",
          "plpoigfhfcaggjgdifoihnhbadkhjpko",
          "plfhjiffllimibjdgbalegifmfckkmco",
          "ldgogjlogbecagpdpfomiiebiaeilgpd",
          "fcoeoabgfenejglbffodgkkbkcdhcgfn",
          "bcfgmfmiokdnibodkkmjoenfceahiegj",
          "kbhaffhbhcfmogkkbfanilniagcefnhi",
          "lcddneccdkikacmghjagdfbkpefpdnjb",
          "pkpcekmmpgpaiedfchfdmcimogogbeje",
          "hafhkoalnlpoifpidohfjlmeemfifndi",
          "eanggfilgoajaocelnaflolkadkeghjp",
          "njggknpmkjapgklcfhaiigafiiebpchm",
          "kifiejfehenpclioppfgjeginkeiaheb",
          "ilgkcoockdhdpkikaakkjacblhpmdmeo",
          "bchkdkhfodkkpohjhabdgfhpgjkkgfhg",
          "pcidjibdjjfeigllnfkacaniapjkcejc",
          "hajphibbdloomfdkeoejchiikjggnaif",
          "kfnboibnjcpldbmeielppdepcpliogeb",
          "kmdgaoalcjcefbgaiookdaigjeepoldf",
          "aapbdbdomjkkjkaonfhkkikfgjllcleb",
          "onhiacboedfinnofagfgoaanfedhmfab",
          "noaijdpnepcgjemiklgfkcfbkokogabh",
          "cofdbpoegempjloogbagkncekinflcnj",
          "liecbddmkiiihnedobmlmillhodjkdmb",
          "nlipoenfbbikpbjkfpfillcgkoblgpmj",
          "bpconcjcammlapcogcnnelfmaeghhagj",
          "mbniclmhobmnbdlbpiphghaielnnpgdp",
          "lmbopdiikkamfphhgcckcjhojnokgfeo",
          "pmpbkcpplelpcphbapailejddbcebnmb",
          "npnbdojkgkbcdfdjlfdmplppdphlhhcf",
          "dmgkiikdlhmpikkhpiplldicbnicmboc",
          "oggldcoocphbgnghglmapepjnfhahkmj",
          "cobobjakclihkikihgiipckdhjolcepb",
        ],
        ea = /^[a-p]{32}$/;
      class ta extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "single-monitor"),
            (this.feature = "monitor"));
        }
      }
      class na extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "multiple-monitors"),
            (this.feature = "monitor"));
        }
      }
      class ra extends ri {
        constructor() {
          (super(...arguments),
            (this.name = "tab-change"),
            (this.feature = "tabs"),
            (this.captionSequenceAction = "start"));
        }
      }
      const ia = {
        fullscreen: {
          background: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new t("BACKGROUND:fullscreen")),
                (this.onMessageHandler = (e) => {
                  switch (e.greeting) {
                    case "fullscreen-in":
                      this.handleFullscreenInEvent().catch((e) => {
                        this.logger.error(
                          "Error handling fullscreen-in event",
                          e,
                        );
                      });
                      break;
                    case "fullscreen-out":
                      this.handleFullscreenOutEvent().catch((e) => {
                        this.logger.error(
                          "Error handling fullscreen-out event",
                          e,
                        );
                      });
                  }
                }),
                (this.enforceFullscreen = (e) => {
                  null != this.examTabId &&
                    null != this.examWindowId &&
                    e.id === this.examWindowId &&
                    this.isExamTabActive(e) &&
                    "fullscreen" !== e?.state &&
                    (this.logger.warn(
                      "Exit fullscreen detected. Enforce fullscreen mode",
                    ),
                    this.handleFullscreenOutEvent()
                      .then(() => this.requestFullscreen(e))
                      .catch((e) => {
                        this.logger.error(
                          "Error handling fullscreen-out event",
                          e,
                        );
                      }));
                }),
                (this.onIdleStateChanged = (e) => {
                  (this.logger.debug(`Idle state changed to: ${e}`),
                    "locked" === e && (this.isLocked = !0),
                    "active" === e &&
                      this.isLocked &&
                      (this.logger.info(
                        "System returned to active state (wake from sleep/unlock detected)",
                      ),
                      (this.isLocked = !1),
                      this.ensureFullscreen(),
                      this.logger.debug("Fullscreen ensured on wake")));
                }));
            }
            async onStart() {
              (this.startFullscreenWatch(), this.startWakeWatch());
            }
            async onStop() {
              if (this.examWindowId) {
                const e = await chrome.windows.get(this.examWindowId);
                await this.requestMaximized(e);
              }
              (chrome.windows.onBoundsChanged.removeListener(
                this.enforceFullscreen,
              ),
                chrome.idle.onStateChanged.removeListener(
                  this.onIdleStateChanged,
                ),
                chrome.runtime.onMessage.removeListener(this.onMessageHandler),
                (this.examTabId = void 0),
                (this.examWindowId = void 0),
                this.fullscreenInterval &&
                  (clearInterval(this.fullscreenInterval),
                  (this.fullscreenInterval = void 0)));
            }
            async handleFullscreenInEvent() {
              this.examTabId &&
                !this.isFullscreen &&
                (await new Yi().send(this.examTabId), this.setFullscreen(!0));
            }
            async handleFullscreenOutEvent() {
              this.examTabId &&
                (await new Gi(!this.isFullscreen).send(this.examTabId),
                this.setFullscreen(!1));
            }
            setFullscreen(e) {
              this.isFullscreen = e;
            }
            async requestMaximized(e) {
              e &&
                "fullscreen" === e.state &&
                e.id &&
                (this.logger.info("Deactivating fullscreen"),
                await chrome.windows.update(e.id, { state: "maximized" }));
            }
            isExamTabActive(e) {
              let t = !1;
              const n = e?.tabs?.find((e) => e.active);
              return (null != n?.id && (t = n.id === this.examTabId), t);
            }
            requestFullscreen(e) {
              e?.id &&
                (this.logger.debug(
                  "Requesting chrome.windows fullscreen state",
                ),
                chrome.windows
                  .update(e.id, { state: "fullscreen" })
                  .then(() => this.handleFullscreenInEvent())
                  .catch((e) => {
                    this.logger.error(
                      "Error requesting chrome.windows fullscreen state",
                      e,
                    );
                  }));
            }
            ensureFullscreen() {
              this.examWindowId
                ? chrome.windows.get(
                    this.examWindowId,
                    { populate: !0 },
                    (e) => {
                      e?.id &&
                        this.requestMaximized(e)
                          .then(() => {
                            setTimeout(() => {
                              this.requestFullscreen(e);
                            }, 200);
                          })
                          .catch((e) => {
                            this.logger.error(
                              "Error in ensureFullscreen when requestMaximized",
                              e,
                            );
                          });
                    },
                  )
                : this.logger.warn(
                    "No exam window ID set, cannot ensure fullscreen",
                  );
            }
            startFullscreenWatch() {
              (this.ensureFullscreen(),
                setTimeout(() => {
                  ((this.fullscreenInterval = setInterval(() => {
                    this.examWindowId &&
                      chrome.windows.get(
                        this.examWindowId,
                        { populate: !0 },
                        (e) => {
                          this.enforceFullscreen(e);
                        },
                      );
                  }, 1500)),
                    chrome.runtime.onMessage.addListener(this.onMessageHandler),
                    chrome.windows.onBoundsChanged.addListener(
                      this.enforceFullscreen,
                    ));
                }, 2e3));
            }
            startWakeWatch() {
              (chrome.idle.setDetectionInterval(15),
                chrome.idle.onStateChanged.addListener(this.onIdleStateChanged),
                this.logger.info(
                  "Wake detection started (using chrome.idle API)",
                ));
            }
          },
          content: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:fullscreen")),
                (this.checkTimeout = null),
                (this.checkFullScreen = () => {
                  const e = !this.isViewportMatchingScreen();
                  (this.logger.debug(
                    `FakeFullscreen check result mismatch : ${e}`,
                  ),
                    e
                      ? this.handleFullscreenOut()
                      : e || this.isFullScreen || this.handleFullscreenIn());
                }),
                (this.exitNativeFullscreen = async () => {
                  if (document.fullscreenElement) {
                    this.logger.debug("Native fullscreen detected, exiting...");
                    try {
                      (await document.exitFullscreen(),
                        this.logger.debug(
                          "Successfully exited native fullscreen",
                        ));
                    } catch (e) {
                      this.logger.error("Error exiting native fullscreen", e);
                    }
                  }
                }));
            }
            async onStart() {
              setTimeout(() => {
                (this.logger.info("Starting FakeFullscreen monitoring"),
                  (this.checkTimeout = setInterval(() => {
                    this.checkFullScreen();
                  }, 1500)),
                  window.addEventListener("resize", this.checkFullScreen),
                  document.addEventListener(
                    "fullscreenchange",
                    this.exitNativeFullscreen,
                  ));
              }, 1e3);
            }
            handleFullscreenOut() {
              (this.logger.warn("FakeFullscreen DETECTED"),
                chrome.runtime
                  .sendMessage({ greeting: "fullscreen-out" })
                  .catch((e) => {
                    this.logger.error(
                      'Error sending "fullscreen-out" message',
                      e,
                    );
                  }),
                (this.isFullScreen = !1));
            }
            handleFullscreenIn() {
              (this.logger.info("FakeFullscreen handle in"),
                chrome.runtime
                  .sendMessage({ greeting: "fullscreen-in" })
                  .catch((e) => {
                    this.logger.error(
                      'Error sending "fullscreen-in" message',
                      e,
                    );
                  }),
                (this.isFullScreen = !0));
            }
            async onStop() {
              (window.removeEventListener("resize", this.checkFullScreen),
                document.removeEventListener(
                  "fullscreenchange",
                  this.exitNativeFullscreen,
                ),
                this.checkTimeout &&
                  (clearInterval(this.checkTimeout),
                  (this.checkTimeout = null)));
            }
            isViewportMatchingScreen() {
              return (
                !this.isFakeFullscreen() && !this.isMobileEmulationActive()
              );
            }
            isFakeFullscreen() {
              const e =
                  "Mac OS" === new qs().getOS().name ||
                  "macOS" === new qs().getOS().name
                    ? 50
                    : 10,
                t = window.devicePixelRatio,
                n = window.screen.width - window.innerWidth * t,
                r = window.screen.height - window.innerHeight * t;
              return n > e || r > e;
            }
            isMobileEmulationActive() {
              return /Mobile|Android|CrKey|iPhone/i.test(navigator.userAgent);
            }
          },
        },
        screencapture: {
          background: class extends Li {
            constructor() {
              (super(...arguments),
                (this.type = Ii),
                (this.logger = new t("BACKGROUND:screencapture")));
            }
          },
          content: class extends qi {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:screencapture")),
                (this.remainingCaptures = 0),
                (this.isChecking = !1),
                (this.onMessageHandler = async (e) => {
                  if (this.isStarted && this.video && this.canvas)
                    switch (e.action) {
                      case "trigger-screenshot":
                        await this.handleTriggerScreenshot(e.event?.feature);
                        break;
                      case "stop-screenshot":
                        this.handleStopScreenshot(e.event?.feature);
                    }
                }));
            }
            async onStart() {
              (await this.startScreenCaption(),
                chrome.runtime.onMessage.addListener(this.onMessageHandler));
            }
            async onCheck() {
              if (this.isChecking) return { result: "pending" };
              this.isChecking = !0;
              try {
                if (this.stream)
                  return (
                    this.logger.debug("Screen sharing is already allowed"),
                    { result: "success" }
                  );
                if (
                  (this.logger.info("Starting check screen capture..."),
                  !navigator.mediaDevices?.getDisplayMedia)
                )
                  return {
                    result: "error",
                    message: "getDisplayMedia is not supported by this browser",
                  };
                const e = {
                  video: {
                    displaySurface: "monitor",
                    logicalSurface: !0,
                    cursor: "always",
                  },
                };
                this.stream = await navigator.mediaDevices.getDisplayMedia(e);
                const t = this.stream.getVideoTracks()[0],
                  n = t.getSettings(),
                  r = t.label || `Screen ${t.id}`;
                this.logger.info(
                  `Stream obtained: ${r} (${n.width}x${n.height})`,
                );
                const i = await this.bindStreamToVideo();
                return "error" === i.result
                  ? { result: "error", message: i.message }
                  : (t.addEventListener(
                      "ended",
                      () => {
                        (this.logger.warn("Screen sharing stopped by user."),
                          new Ki().relay(),
                          this.resetStream(),
                          (this.recoveryTimeout = setTimeout(() => {
                            ((this.recoveryTimeout = void 0),
                              this.logger.info(
                                "Requesting screen sharing again...",
                              ),
                              this.onCheck().catch((e) => {
                                this.logger.error(
                                  "Error during screen capture recovery check",
                                  e,
                                );
                              }));
                          }, 1e3)));
                      },
                      { once: !0 },
                    ),
                    "displaySurface" in n && "monitor" === n.displaySurface
                      ? (this.logger.info(
                          "Screen capture started successfully",
                        ),
                        new Ui().relay(),
                        { result: "success" })
                      : (this.logger.warn(
                          "User shared a tab instead of the full screen",
                        ),
                        new Bi().relay(),
                        this.resetStream(),
                        { result: "error" }));
              } catch (e) {
                return (
                  this.logger.warn("Screen sharing canceled or blocked"),
                  new Ki().relay(),
                  e instanceof DOMException &&
                    "NotAllowedError" === e.name &&
                    ((this.isChecking = !1),
                    await this.onCheck().catch((e) => {
                      this.logger.error(
                        "Error during screen capture recovery check",
                        e,
                      );
                    })),
                  {
                    result: "error",
                    message: `Failed to start screen capture: ${e}`,
                  }
                );
              } finally {
                this.isChecking = !1;
              }
            }
            async handleTriggerScreenshot(e) {
              ((this.remainingCaptures = 8),
                (this.eventSequenceType = e),
                await this.captureMultipleShots());
            }
            handleStopScreenshot(e) {
              e === this.eventSequenceType &&
                ((this.remainingCaptures = 2),
                this.captureMultipleShots()
                  .then(() => {
                    this.eventSequenceType = void 0;
                  })
                  .catch((e) => {
                    this.logger.error(
                      "Error capturing multiple shots on stop",
                      e,
                    );
                  }));
            }
            async captureMultipleShots() {
              for (; 0 < this.remainingCaptures; )
                (await this.captureOnce("event"),
                  this.remainingCaptures--,
                  0 < this.remainingCaptures && (await fi(2e3)));
            }
            async startScreenCaption() {
              for (
                this.logger.info("Starting periodic screen capture.");
                void 0 === this.stream;
              ) {
                const e = await this.onCheck();
                if ("pending" !== e.result && "success" !== e.result)
                  throw new Error(
                    "Screen capture not allowed or no stream available",
                  );
              }
              (await this.captureOnce(),
                (this.periodicInterval = setInterval(() => {
                  this.captureOnce().catch((e) => {
                    this.logger.error("Error during periodic capture", e);
                  });
                }, 3e5)));
            }
            async captureOnce(e = "periodic") {
              if (!this.stream || !this.video || !this.canvas)
                return void this.logger.info(
                  "Resources not available, skipping capture",
                );
              const t = Hi(this.video, this.canvas);
              if (!t) return;
              const n = Vi(),
                { currentExamId: r } = Jr(),
                i = this.getFileName(["screenshot", e, n], "jpg");
              (this.logger.info(`Shot capture named ${i}`),
                chrome.runtime
                  .sendMessage({
                    greeting: "media-save",
                    feature: Ii,
                    data: { name: i, examId: r, dataUrl: t, timestamp: n },
                  })
                  .catch((e) => {
                    this.logger.error(
                      'Error sending screencapture "media-save" message',
                      e,
                    );
                  }));
            }
            async bindStreamToVideo() {
              return this.stream
                ? ((this.video = document.createElement("video")),
                  (this.video.srcObject = this.stream),
                  (this.video.style.position = "fixed"),
                  (this.video.muted = !0),
                  (this.canvas = document.createElement("canvas")),
                  await this.video.play(),
                  { result: "success" })
                : { result: "error", message: "No screen stream available" };
            }
            async onStop() {
              (this.recoveryTimeout &&
                (clearTimeout(this.recoveryTimeout),
                (this.recoveryTimeout = void 0)),
                chrome.runtime.onMessage.removeListener(this.onMessageHandler),
                this.periodicInterval &&
                  (clearInterval(this.periodicInterval),
                  (this.periodicInterval = void 0)),
                this.resetStream(),
                (this.eventSequenceType = void 0),
                (this.remainingCaptures = 0));
            }
            resetStream() {
              (this.stream &&
                (this.stream.getTracks().forEach((e) => e.stop()),
                (this.stream = void 0)),
                this.video &&
                  ((this.video.srcObject = null),
                  this.video.remove(),
                  (this.video = void 0)),
                (this.canvas = void 0));
            }
          },
          authorisation: !0,
        },
        focus: {
          background: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new t("BACKGROUND:focus")),
                (this.isFocused = !0),
                (this.onMessageHandler = (e) => {
                  switch (e.greeting) {
                    case "focus-in":
                      this.handleFocusInEvent().catch((e) => {
                        this.logger.error("Error handling focus-in event", e);
                      });
                      break;
                    case "focus-out":
                      this.handleFocusOutEvent();
                  }
                }));
            }
            async onStart() {
              if (!this.examWindowId)
                throw Error(
                  "Failed to initialize focus monitoring: No valid window ID found",
                );
              this.startFocusMonitoring();
            }
            startFocusMonitoring() {
              (this.logger.info("Starting focus monitoring"),
                (this.focusCheckInterval = setInterval(async () => {
                  await this.enforceFocus();
                }, 500)),
                chrome.runtime.onMessage.addListener(this.onMessageHandler));
            }
            async handleFocusInEvent() {
              this.examTabId &&
                !this.isFocused &&
                (this.focusGraceTimeout &&
                  (clearTimeout(this.focusGraceTimeout),
                  (this.focusGraceTimeout = void 0)),
                this.toggleFocus(),
                await new ii().send(this.examTabId));
            }
            handleFocusOutEvent() {
              this.isFocused &&
                (this.toggleFocus(),
                (this.focusGraceTimeout = setTimeout(async () => {
                  this.examTabId &&
                    !this.isFocused &&
                    (await new oi().send(this.examTabId));
                }, 1e3)));
            }
            async enforceFocus() {
              if (!this.examWindowId) return;
              const e = await chrome.windows.get(this.examWindowId);
              if (void 0 !== this.examWindowId && !e?.focused) {
                this.handleFocusOutEvent();
                try {
                  (await chrome.windows.update(this.examWindowId, {
                    focused: !0,
                  }),
                    this.logger.warn(
                      "Lost focus detected. Enforce focus success.",
                    ));
                } catch (e) {
                  this.logger.error("Fail to enforce focus", e);
                }
              }
            }
            toggleFocus() {
              this.isFocused = !this.isFocused;
            }
            async onStop() {
              ((this.examTabId = void 0),
                (this.examWindowId = void 0),
                chrome.runtime.onMessage.removeListener(this.onMessageHandler),
                this.focusCheckInterval &&
                  (clearInterval(this.focusCheckInterval),
                  (this.focusCheckInterval = void 0)),
                this.focusGraceTimeout &&
                  (clearTimeout(this.focusGraceTimeout),
                  (this.focusGraceTimeout = void 0)));
            }
          },
          content: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:focus")),
                (this.mouseEnterTimeout = null),
                (this.mouseLeaveTimeout = null),
                (this.handleVisibility = () => {
                  document.hidden && this.handleMouseLeave();
                }),
                (this.handleMouseEnter = () => {
                  (this.clearTimeouts(),
                    (this.mouseEnterTimeout = setTimeout(() => {
                      chrome.runtime
                        .sendMessage({ greeting: "focus-in" })
                        .catch((e) => {
                          this.logger.error(
                            'Error sending "focus-in" message',
                            e,
                          );
                        });
                    }, 300)));
                }),
                (this.handleMouseLeave = () => {
                  (this.clearTimeouts(),
                    (this.mouseLeaveTimeout = setTimeout(() => {
                      chrome.runtime
                        .sendMessage({ greeting: "focus-out" })
                        .catch((e) => {
                          this.logger.error(
                            'Error sending "focus-out" message',
                            e,
                          );
                        });
                    }, 300)));
                }));
            }
            async onStart() {
              setTimeout(() => {
                (this.logger.info("Starting focus monitoring"),
                  document.body.addEventListener(
                    "mouseenter",
                    this.handleMouseEnter,
                  ),
                  document.body.addEventListener(
                    "mouseleave",
                    this.handleMouseLeave,
                  ),
                  document.body.addEventListener(
                    "visibilitychange",
                    this.handleVisibility,
                  ));
              }, 1e3);
            }
            clearTimeouts() {
              (this.mouseLeaveTimeout &&
                (clearTimeout(this.mouseLeaveTimeout),
                (this.mouseLeaveTimeout = null)),
                this.mouseEnterTimeout &&
                  (clearTimeout(this.mouseEnterTimeout),
                  (this.mouseEnterTimeout = null)));
            }
            async onStop() {
              (document.body.removeEventListener(
                "mouseenter",
                this.handleMouseEnter,
              ),
                document.body.removeEventListener(
                  "mouseleave",
                  this.handleMouseLeave,
                ),
                document.body.removeEventListener(
                  "visibilitychange",
                  this.handleVisibility,
                ),
                this.clearTimeouts());
            }
          },
        },
        theiaextension: {
          content: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:extension-enabled")),
                (this.checkInterval = null));
            }
            async onStart() {
              (this.logger.info("Starting theiaextension monitoring"),
                (this.checkInterval = setInterval(async () => {
                  await this.checkExtensionRuntime();
                }, 2e3)));
            }
            async checkExtensionRuntime() {
              chrome.runtime?.id
                ? this.setExtensionEnabled(!0)
                : (this.setExtensionEnabled(!1), await Ys.stopAllFeatures());
            }
            setExtensionEnabled(e) {
              if (e !== Xs) {
                Xs = e;
                const t = Xs
                    ? "Lockdown extension enabled"
                    : "Lockdown extension disabled",
                  n = Xs ? new Ws() : new Hs();
                (this.logger.info(t),
                  window.postMessage(
                    { action: "lockdown-event", event: n },
                    window.location.origin,
                  ));
              }
            }
            async onStop() {
              this.checkInterval &&
                (clearInterval(this.checkInterval),
                (this.checkInterval = null));
            }
          },
        },
        webcam: {
          background: class extends Li {
            constructor() {
              (super(...arguments),
                (this.type = Pi),
                (this.logger = new t("BACKGROUND:webcam")));
            }
          },
          content: class extends qi {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:webcam")),
                (this.isChecking = !1));
            }
            async onStart() {
              await this.startWebcamCapture();
            }
            async onCheck() {
              if (this.isChecking) return { result: "pending" };
              this.isChecking = !0;
              try {
                if (
                  (this.logger.info("Starting check webcam..."),
                  !navigator?.mediaDevices?.getUserMedia)
                )
                  return {
                    result: "error",
                    message: "getUserMedia is not supported by this browser",
                  };
                this.stream = await navigator.mediaDevices.getUserMedia({
                  video: !0,
                  audio: !1,
                });
                const e = this.stream.getVideoTracks()[0];
                e.addEventListener(
                  "ended",
                  () => {
                    (this.logger.warn(
                      "Webcam stream ended (device disconnected or permission revoked) - attempting recovery in 1s",
                    ),
                      new Bs().relay(),
                      this.resetStream(),
                      (this.recoveryTimeout = setTimeout(() => {
                        ((this.recoveryTimeout = void 0),
                          this.logger.info(
                            "Requesting webcam authorization again...",
                          ),
                          this.onCheck().catch((e) => {
                            this.logger.error(
                              "Error during webcam recovery check",
                              e,
                            );
                          }));
                      }, 1e3)));
                  },
                  { once: !0 },
                );
                const t = e?.label || `Camera ${e?.id}`;
                (this.logger.info(`Webcam access granted: ${t}`),
                  new Ks().relay());
                try {
                  await this.initializeVideoPlayback();
                } catch (e) {
                  return {
                    result: "error",
                    message: e instanceof Error ? e.message : String(e),
                  };
                }
                return { result: "success" };
              } catch (e) {
                return (
                  this.logger.warn("Webcam access denied or blocked"),
                  new Bs().relay(),
                  { result: "error", message: "Webcam permission not granted" }
                );
              } finally {
                this.isChecking = !1;
              }
            }
            async startWebcamCapture() {
              for (
                this.logger.info("Starting webcam capture.");
                void 0 === this.stream;
              ) {
                const e = await this.onCheck();
                if ("pending" !== e.result && "success" !== e.result)
                  throw new Error("Webcam not allowed or no stream available");
              }
              (await this.initializeVideoPlayback(),
                await this.captureOnce(),
                (this.periodicInterval = setInterval(() => {
                  this.captureOnce().catch((e) => {
                    this.logger.error(
                      "Error during periodic webcam capture",
                      e,
                    );
                  });
                }, 5e3)));
            }
            async captureOnce() {
              if (
                !(
                  this.stream &&
                  this.webcamVideo instanceof HTMLVideoElement &&
                  this.canvas
                )
              )
                return;
              const e = Hi(this.webcamVideo, this.canvas);
              if (!e) return;
              const t = Vi(),
                { currentExamId: n } = Jr(),
                r = this.getFileName(["webcam", "periodic", t], "jpg");
              (this.logger.info(`Webcam shot captured ${r}`),
                chrome.runtime
                  .sendMessage({
                    greeting: "media-save",
                    feature: Pi,
                    data: { name: r, examId: n, dataUrl: e, timestamp: t },
                  })
                  .catch((e) => {
                    this.logger.error(
                      'Error sending webcam "media-save" message',
                      e,
                    );
                  }));
            }
            async initializeVideoPlayback() {
              (await this.bindStreamToVideo(), await this.playVideo());
            }
            async bindStreamToVideo() {
              if (!this.stream) throw new Error("No webcam stream available");
              if (
                ((this.webcamVideo =
                  document.getElementById("webcamVideoPlayer") ??
                  document.getElementById("webcamVideo")),
                !(this.webcamVideo instanceof HTMLVideoElement))
              )
                throw new Error("Webcam video element not found");
              ((this.webcamVideo.srcObject = this.stream),
                (this.webcamVideo.style.display = "block"),
                (this.canvas = document.createElement("canvas")));
            }
            async playVideo() {
              if (!(this.webcamVideo instanceof HTMLVideoElement))
                throw new Error("Webcam video element not found");
              if (
                (await this.webcamVideo.play(),
                this.webcamVideo.readyState <
                  HTMLMediaElement.HAVE_CURRENT_DATA)
              ) {
                const e = this.webcamVideo,
                  t = new Promise((t) => {
                    e.addEventListener("loadeddata", () => t(), { once: !0 });
                  });
                let n;
                const r = new Promise((e, t) => {
                  n = setTimeout(
                    () =>
                      t(new Error("Timeout waiting for webcam first frame")),
                    3e3,
                  );
                });
                try {
                  await Promise.race([t, r]);
                } finally {
                  clearTimeout(n);
                }
              }
            }
            async onStop() {
              (this.recoveryTimeout &&
                (clearTimeout(this.recoveryTimeout),
                (this.recoveryTimeout = void 0)),
                this.periodicInterval &&
                  (clearInterval(this.periodicInterval),
                  (this.periodicInterval = void 0)),
                this.resetStream());
            }
            resetStream() {
              (this.stream?.getTracks().forEach((e) => e.stop()),
                (this.stream = void 0),
                (this.webcamVideo = void 0),
                (this.canvas = void 0));
            }
          },
          authorisation: !0,
        },
        audio: {
          background: class extends Li {
            constructor() {
              (super(...arguments),
                (this.type = Ai),
                (this.logger = new t("BACKGROUND:audio")));
            }
          },
          content: class extends qi {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:audio")),
                (this.isRecording = !1),
                (this.isChecking = !1));
            }
            async onStart() {
              await this.startAudioMonitoring();
            }
            async onCheck() {
              if (this.isChecking) return { result: "pending" };
              this.isChecking = !0;
              try {
                if (
                  (this.logger.info("Starting check microphone..."),
                  !navigator?.mediaDevices?.getUserMedia)
                )
                  return {
                    result: "error",
                    message: "getUserMedia is not supported by this browser",
                  };
                (MediaRecorder.isTypeSupported(Vs) ||
                  this.logger.error(
                    `Audio codec not supported: ${Vs} - monitoring continues without recording capability`,
                  ),
                  (this.stream = await navigator.mediaDevices.getUserMedia({
                    audio: !0,
                    video: !1,
                  })),
                  this.logger.info("Microphone access granted"),
                  new Us().relay());
                const e = this.stream.getAudioTracks()[0],
                  t = await this.bindStreamToAudio();
                return "error" === t.result
                  ? { result: "error", message: t.message }
                  : (e.addEventListener(
                      "ended",
                      () => {
                        (this.logger.warn(
                          "Microphone authorization stopped by user.",
                        ),
                          new zs().relay(),
                          this.resetStream(),
                          (this.recoveryTimeout = setTimeout(() => {
                            ((this.recoveryTimeout = void 0),
                              this.logger.info(
                                "Requesting microphone authorization again...",
                              ),
                              this.onCheck().catch((e) => {
                                this.logger.error(
                                  "Error during microphone recovery check",
                                  e,
                                );
                              }));
                          }, 1e3)));
                      },
                      { once: !0 },
                    ),
                    { result: "success" });
              } catch (e) {
                return (
                  this.logger.warn("Microphone access denied or blocked"),
                  new zs().relay(),
                  {
                    result: "error",
                    message: "Microphone permission not granted",
                  }
                );
              } finally {
                this.isChecking = !1;
              }
            }
            async startAudioMonitoring() {
              for (
                this.logger.info("Starting audio caption.");
                void 0 === this.stream;
              ) {
                const e = await this.onCheck();
                if ("pending" !== e.result && "success" !== e.result)
                  throw new Error(
                    "Microphone not allowed or no stream available",
                  );
              }
              this.startVolumeMonitoring();
            }
            async bindStreamToAudio() {
              if (!this.stream)
                return {
                  result: "error",
                  message: "No audio stream available",
                };
              this.audioContext = new AudioContext();
              const e = this.audioContext.createMediaStreamSource(this.stream);
              return (
                (this.analyser = this.audioContext.createAnalyser()),
                (this.analyser.fftSize = 256),
                (this.dataArray = new Uint8Array(
                  this.analyser.frequencyBinCount,
                )),
                e.connect(this.analyser),
                { result: "success" }
              );
            }
            startVolumeMonitoring() {
              this.volumeCheckInterval = setInterval(async () => {
                const e = this.detectVolumeAboveThreshold();
                !this.isRecording && e
                  ? await this.startRecording()
                  : this.isRecording &&
                    (e
                      ? this.silenceTimeout &&
                        (clearTimeout(this.silenceTimeout),
                        (this.silenceTimeout = void 0))
                      : this.silenceTimeout ||
                        (this.silenceTimeout = setTimeout(() => {
                          (this.stopRecording(),
                            (this.silenceTimeout = void 0));
                        }, 1e3)));
              }, 100);
            }
            detectVolumeAboveThreshold() {
              return (
                !(!this.analyser || !this.dataArray) &&
                (this.analyser.getByteFrequencyData(this.dataArray),
                this.dataArray.reduce((e, t) => e + t, 0) /
                  this.dataArray.length /
                  255 >
                  0.1)
              );
            }
            createMonoStream() {
              if (!this.stream) throw new Error("No audio stream available");
              ((this.monoAudioContext = new AudioContext()),
                (this.monoSource =
                  this.monoAudioContext.createMediaStreamSource(this.stream)),
                (this.monoChannelMerger =
                  this.monoAudioContext.createChannelMerger(1)),
                this.monoSource.connect(this.monoChannelMerger));
              const e = this.monoAudioContext.createMediaStreamDestination();
              return (this.monoChannelMerger.connect(e), e.stream);
            }
            async startRecording() {
              if (this.stream && !this.isRecording)
                try {
                  this.isRecording = !0;
                  const e = Vi();
                  this.logger.debug(
                    "Starting audio recording (threshold exceeded: 10%)",
                  );
                  const t = this.createMonoStream();
                  this.mediaRecorder = new MediaRecorder(t, {
                    mimeType: Vs,
                    audioBitsPerSecond: 64e3,
                  });
                  const n = [];
                  let r;
                  ((this.mediaRecorder.ondataavailable = (e) => {
                    e.data.size > 0 && n.push(e.data);
                  }),
                    (this.recordingCompletePromise = new Promise((e) => {
                      r = e;
                    })),
                    (this.mediaRecorder.onstop = async () => {
                      try {
                        await this.postStopRecording(e, n);
                      } catch (e) {
                        this.logger.error("Error in postStopRecording", e);
                      } finally {
                        r();
                      }
                    }),
                    this.mediaRecorder.start(),
                    (this.recordingTimeout = setTimeout(() => {
                      this.mediaRecorder &&
                      "recording" === this.mediaRecorder.state
                        ? (this.logger.debug(
                            "Maximum recording duration reached (10000ms), stopping",
                          ),
                          this.mediaRecorder.stop())
                        : this.logger.warn(
                            "Cannot stop recording - MediaRecorder not in recording state",
                          );
                    }, 1e4)));
                } catch (e) {
                  (this.logger.error("Error starting recording", e),
                    (this.isRecording = !1));
                }
            }
            stopRecording() {
              this.isRecording &&
                this.mediaRecorder &&
                (this.logger.debug(
                  "Stopping recording (volume below threshold: 10%)",
                ),
                this.recordingTimeout &&
                  (clearTimeout(this.recordingTimeout),
                  (this.recordingTimeout = void 0)),
                "recording" === this.mediaRecorder.state &&
                  this.mediaRecorder.stop());
            }
            async postStopRecording(e, t) {
              this.isRecording = !1;
              const n = Vi() - e;
              if (
                (this.logger.debug(`Recording stopped after ${n}ms`),
                this.resetTimeouts(),
                this.cleanupRecordingResources(),
                0 === t.length)
              )
                return void this.logger.debug("No audio data recorded");
              if (n < 3e3)
                return void this.logger.debug(
                  `Recording too short (${n}ms), not saving`,
                );
              const r = new Blob(t, { type: Vs });
              await this.saveAudioCapture(r, n, e);
            }
            resetTimeouts() {
              (this.recordingTimeout &&
                (clearTimeout(this.recordingTimeout),
                (this.recordingTimeout = void 0)),
                this.silenceTimeout &&
                  (clearTimeout(this.silenceTimeout),
                  (this.silenceTimeout = void 0)));
            }
            cleanupRecordingResources() {
              (this.monoSource &&
                (this.monoSource.disconnect(), (this.monoSource = void 0)),
                this.monoChannelMerger &&
                  (this.monoChannelMerger.disconnect(),
                  (this.monoChannelMerger = void 0)),
                this.monoAudioContext &&
                  (this.monoAudioContext.close().catch((e) => {
                    this.logger.error("Error closing monoAudioContext", e);
                  }),
                  (this.monoAudioContext = void 0)),
                (this.mediaRecorder = void 0));
            }
            async saveAudioCapture(e, t, n) {
              this.logger.debug(
                `Processing audio: ${Math.round(e.size / 1024)}KB, ${t}ms`,
              );
              try {
                const r = await this.blobToBase64(e),
                  { currentExamId: i } = Jr(),
                  o = this.getFileName(["audio", "event", n], "mp4");
                (this.logger.info(
                  `Audio captured: ${o} (${Math.round(r.length / 1024)}KB base64)`,
                ),
                  await chrome.runtime.sendMessage({
                    greeting: "media-save",
                    feature: Ai,
                    data: {
                      name: o,
                      examId: i,
                      dataUrl: r,
                      timestamp: n,
                      duration: t,
                    },
                  }));
              } catch (e) {
                this.logger.error(
                  'Error sending audio "media-save" message',
                  e,
                );
              }
            }
            blobToBase64(e) {
              return new Promise((t, n) => {
                const r = new FileReader();
                ((r.onloadend = () => {
                  "string" == typeof r.result
                    ? t(r.result)
                    : n(new Error("FileReader did not return a string"));
                }),
                  (r.onerror = n),
                  r.readAsDataURL(e));
              });
            }
            async onStop() {
              (this.mediaRecorder &&
                "recording" === this.mediaRecorder.state &&
                (this.logger.debug("Stopping recording due to stop feature"),
                this.mediaRecorder.stop(),
                this.recordingCompletePromise &&
                  (await this.recordingCompletePromise)),
                this.recoveryTimeout &&
                  (clearTimeout(this.recoveryTimeout),
                  (this.recoveryTimeout = void 0)),
                this.resetTimeouts(),
                this.volumeCheckInterval &&
                  (clearInterval(this.volumeCheckInterval),
                  (this.volumeCheckInterval = void 0)),
                this.mediaRecorder &&
                  "recording" === this.mediaRecorder.state &&
                  this.mediaRecorder.stop(),
                this.cleanupRecordingResources(),
                this.resetStream());
            }
            resetStream() {
              (this.stream &&
                (this.stream.getTracks().forEach((e) => e.stop()),
                (this.stream = void 0)),
                this.audioContext &&
                  (this.audioContext.close().catch((e) => {
                    this.logger.error("Error closing audioContext", e);
                  }),
                  (this.audioContext = void 0)),
                (this.analyser = void 0),
                (this.dataArray = void 0),
                (this.isRecording = !1),
                (this.recordingCompletePromise = void 0));
            }
          },
          authorisation: !0,
        },
        extensions: {
          background: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new t("BACKGROUND:extensions")),
                (this.onMessage = (e, t, n) => {
                  if ("open-extension-page" === e.greeting) {
                    let t = "chrome://extensions/";
                    return (
                      "string" == typeof e.id &&
                        ea.test(e.id) &&
                        (t += `?id=${e.id}`),
                      chrome.tabs
                        .create({ url: t })
                        .then(() => {
                          (this.logger.debug(`Extensions page opened: ${t}`),
                            n({ result: "success" }));
                        })
                        .catch((e) => {
                          (this.logger.error(
                            `Failed to open extensions page: ${t}`,
                            e,
                          ),
                            n({
                              result: "error",
                              message: `Failed to open extensions page: ${e}`,
                            }));
                        }),
                      !0
                    );
                  }
                  return !1;
                }),
                (this.checkAllExtensions = async () => {
                  if (void 0 !== this.examTabId)
                    try {
                      const e = await chrome.management.getAll(),
                        t = [];
                      for (const n of e)
                        if (
                          n.id !== chrome.runtime.id &&
                          n.enabled &&
                          this.isBlacklisted(n.id)
                        ) {
                          const e = n.name;
                          (this.logger.warn(
                            `Blacklisted extension detected: "${e}" (${n.id}) - Enabled: ${n.enabled}`,
                          ),
                            t.push({ id: n.id, name: n.name }));
                        }
                      if (t.length > 0) {
                        const e = new Js(t);
                        (await e.send(this.examTabId),
                          this.logger.warn(
                            `${t.length} extension(s) detected at startup`,
                          ));
                      } else {
                        const e = new Qs();
                        (await e.send(this.examTabId),
                          this.logger.info(
                            "No blacklisted extensions detected at startup",
                          ));
                      }
                    } catch (e) {
                      this.logger.error("Error checking extensions", e);
                    }
                  else
                    this.logger.debug(
                      "Cannot check extensions: examTabId is undefined",
                    );
                }));
            }
            async onStart() {
              (await this.startExtensionsWatch(),
                this.logger.info(
                  "Extensions started (live monitoring active)",
                ));
            }
            async startExtensionsWatch() {
              (await this.checkAllExtensions(),
                chrome.management.onEnabled.addListener(
                  this.checkAllExtensions,
                ),
                chrome.management.onDisabled.addListener(
                  this.checkAllExtensions,
                ),
                chrome.runtime.onMessage.addListener(this.onMessage));
            }
            async onStop() {
              (chrome.management.onEnabled.removeListener(
                this.checkAllExtensions,
              ),
                chrome.management.onDisabled.removeListener(
                  this.checkAllExtensions,
                ),
                chrome.runtime.onMessage.removeListener(this.onMessage));
            }
            isBlacklisted(e) {
              return Zs.includes(e);
            }
          },
          content: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new ei("CONTENT:extensions")),
                (this.handleMessage = (e) => {
                  e.origin === window.location.origin &&
                    "open-extension-page" === e.data?.action &&
                    (this.logger.debug(
                      "Forwarding open-extension-page to background",
                    ),
                    chrome.runtime
                      .sendMessage({
                        greeting: "open-extension-page",
                        id: e.data?.id,
                      })
                      .catch((e) => {
                        this.logger.error(
                          'Error forwarding "open-extension-page" message',
                          e,
                        );
                      }));
                }));
            }
            async onStart() {
              (this.logger.info("Starting extensions feature"),
                window.addEventListener("message", this.handleMessage));
            }
            async onStop() {
              window.removeEventListener("message", this.handleMessage);
            }
          },
        },
        monitor: {
          background: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new t("BACKGROUND:monitor")),
                (this.checkMonitorCount = async () => {
                  if (this.examTabId)
                    try {
                      const e = (await chrome.system.display.getInfo()).length;
                      (this.logger.debug(`Detected ${e} monitor(s)`),
                        e > 1
                          ? (await new na().send(this.examTabId),
                            this.logger.warn("Multiple monitors detected"))
                          : (await new ta().send(this.examTabId),
                            this.logger.info("Single monitor detected")));
                    } catch (e) {
                      this.logger.error("Error checking monitors count", e);
                    }
                }));
            }
            async onStart() {
              await this.startMonitorDetection();
            }
            async startMonitorDetection() {
              (this.logger.info("Starting multi monitor detector"),
                await this.checkMonitorCount(),
                chrome.system.display.onDisplayChanged.addListener(
                  this.checkMonitorCount,
                ));
            }
            async onStop() {
              (chrome.system.display.onDisplayChanged.removeListener(
                this.checkMonitorCount,
              ),
                (this.examTabId = void 0));
            }
          },
        },
        tabs: {
          background: class extends si {
            constructor() {
              (super(...arguments),
                (this.logger = new t("BACKGROUND:tabs")),
                (this.onTabActivated = (e) => {
                  this.examTabId &&
                    e &&
                    e.tabId !== this.examTabId &&
                    (this.logger.warn(
                      `Tab switch detected. Redirecting back to exam tab ${this.examTabId}`,
                    ),
                    chrome.tabs
                      .update(this.examTabId, { active: !0 })
                      .then(() => {
                        this.logger.debug(
                          `Redirected to exam tab ${this.examTabId}`,
                        );
                      })
                      .catch((e) => {
                        this.logger.error("Failed to redirect to exam tab", e);
                      }),
                    new ra().send(this.examTabId).catch((e) => {
                      this.logger.error("Error sending tab change event", e);
                    }));
                }));
            }
            async onStart() {
              (chrome.tabs.onActivated.addListener(this.onTabActivated),
                this.logger.info("Tab management started"));
            }
            async onStop() {
              (chrome.tabs.onActivated.removeListener(this.onTabActivated),
                (this.examTabId = void 0));
            }
          },
        },
      };
      class oa {
        constructor() {
          this.features = new Map();
        }
        static getInstance() {
          return (oa.instance || (oa.instance = new oa()), oa.instance);
        }
        initializeFeatures() {
          Object.entries(ia).forEach(([e, t]) => {
            t.background && this.registerFeature(e, t.background);
          });
        }
        registerFeature(e, t) {
          this.features.set(e, { factory: () => new t() });
        }
        getFeature(e) {
          const t = this.features.get(e);
          return t
            ? (t.instance || (t.instance = t.factory()), t.instance)
            : null;
        }
        hasFeature(e) {
          return this.features.has(e);
        }
      }
      const sa = new t("BACKGROUND:heartbeat");
      let aa,
        ca = !1;
      async function ua() {
        await chrome.storage.local.set({
          "last-heartbeat": new Date().getTime(),
        });
      }
      const la = [Ii, Pi, Ai],
        da = "BACKGROUND",
        ha = new t(da);
      ha.info("Extension loaded");
      const fa = new Map(),
        pa = new (class {
          constructor() {
            ((this.logger = new t("BACKGROUND:s3-queue")),
              (this.isProcessing = !1),
              (this.isCleaningUp = !1),
              (this.uploadService = new pi()));
          }
          start() {
            const { s3UploadQueueService: e } = ui();
            (void 0 === e &&
              (this.logger.info("S3UploadQueueService initialized"),
              ci({ s3UploadQueueService: this })),
              this.uploadService.uploadSessionStartTimestamp());
          }
          stop() {
            this.processQueue(!0);
          }
          async cleanupOldExams() {
            if (this.isCleaningUp)
              return void this.logger.debug("Already cleaning up, skipping");
            this.isCleaningUp = !0;
            const e = ui().currentExamId;
            if (!e)
              return (
                this.logger.debug(
                  "No current exam ID, skipping old exams cleanup",
                ),
                void (this.isCleaningUp = !1)
              );
            this.logger.info(
              `Starting cleanup of old exams (current exam: ${e})`,
            );
            try {
              for (const t of la) {
                let n;
                try {
                  n = await Ni(t, e);
                } catch (e) {
                  this.logger.error(`Error retrieving old media from ${t}`, e);
                  continue;
                }
                if (0 !== n.length) {
                  this.logger.debug(
                    `Found ${n.length} old media in ${t}, attempting upload before deletion`,
                  );
                  for (const e of n) await this.uploadMedia(e, t, !0);
                  this.logger.info(
                    `Cleaned up ${n.length} old media from ${t}`,
                  );
                } else this.logger.debug(`No old media found in ${t}`);
              }
              this.logger.info("Old exams cleanup completed");
            } finally {
              this.isCleaningUp = !1;
            }
          }
          async processQueue(e = !1) {
            if (this.isProcessing)
              return void this.logger.debug(
                "Already processing, skipping this cycle",
              );
            this.isProcessing = !0;
            const t = ui().currentExamId;
            if (!t)
              return (
                this.logger.debug(
                  "No current exam ID, skipping queue processing",
                ),
                void (this.isProcessing = !1)
              );
            e &&
              this.logger.info(
                "Final attempt: processing ALL media and deleting failed ones",
              );
            try {
              for (const n of la) {
                let r;
                try {
                  r = e ? await Fi(n, t, 100) : await Di(n, t, 10, 100);
                } catch (e) {
                  this.logger.error(`Error getting pending media from ${n}`, e);
                  continue;
                }
                for (const t of r) await this.uploadMedia(t, n, e);
              }
            } catch (e) {
              this.logger.error("Error processing queue", e);
            } finally {
              (this.logger.info("Queue processing cycle completed"),
                (this.isProcessing = !1));
            }
          }
          async uploadMedia(e, t, n = !1) {
            if (!e.id)
              return void this.logger.warn("Media has no ID, skipping");
            const r = e.id,
              i = e.retryCount ?? 0;
            try {
              this.logger.debug(
                `Uploading media ${r} from ${t} (attempt ${i + 1}/10)`,
              );
              const n = await this.dataUrlToFile(e.dataUrl, e.name),
                o = await this.uploadService.getUploadPolicy(e.examId),
                s = await this.uploadService.uploadFile(n, o, e.name);
              (this.logger.info(`Successfully uploaded media ${r} to S3: ${s}`),
                await $i(r, t));
            } catch (o) {
              this.logger.error(
                `Error uploading media ${r} (attempt ${i + 1}/10)`,
                o,
              );
              try {
                n
                  ? (this.logger.warn(
                      `Deleting failed media ${r} (final attempt)`,
                    ),
                    await $i(r, t))
                  : ((e.retryCount = i + 1),
                    await (async function (e, t) {
                      if (!e.id)
                        throw new Error("Cannot update media without an id");
                      await Ri(t).put(e);
                    })(e, t));
              } catch (e) {
                this.logger.error(
                  `Error updating media ${r} after upload failure`,
                  e,
                );
              }
            }
          }
          async dataUrlToFile(e, t) {
            const n = await fetch(e),
              r = await n.blob(),
              i = e.split(",")[0].split(":")[1].split(";")[0];
            return new File([r], t, { type: i });
          }
        })(),
        ma = oa.getInstance();
      ma.initializeFeatures();
      let ga = null,
        ya = null;
      chrome.runtime.onMessage.addListener((e, t, n) => {
        if (void 0 !== e.feature) {
          try {
            e.sessionContext?.enableSentry &&
              !Gr() &&
              (function (e) {
                if (e.enabled)
                  if (e.dsn)
                    try {
                      const t = chrome.runtime.getManifest(),
                        n = t.version;
                      ((Wr = new On({
                        dsn: e.dsn,
                        environment: e.environment,
                        release: `lockdown-extension@${n}`,
                        transport: Dn,
                        stackParser: Un,
                        integrations: [
                          Hn(),
                          Jn(),
                          Ir(),
                          Cr(),
                          $r(),
                          Vr(),
                          Zn(),
                          {
                            name: "HttpContext",
                            preprocessEvent(e) {
                              if (!Sn.navigator && !Sn.location && !Sn.document)
                                return;
                              const t = (function () {
                                  const e = D(),
                                    { referrer: t } = Sn.document || {},
                                    { userAgent: n } = Sn.navigator || {};
                                  return {
                                    url: e,
                                    headers: {
                                      ...(t && { Referer: t }),
                                      ...(n && { "User-Agent": n }),
                                    },
                                  };
                                })(),
                                n = { ...t.headers, ...e.request?.headers };
                              e.request = { ...t, ...e.request, headers: n };
                            },
                          },
                          {
                            name: "BrowserSession",
                            setupOnce() {
                              void 0 !== Sn.document
                                ? (_n({ ignoreDuration: !0 }),
                                  En(),
                                  Sr(({ from: e, to: t }) => {
                                    void 0 !== e &&
                                      e !== t &&
                                      (_n({ ignoreDuration: !0 }), En());
                                  }))
                                : Tr &&
                                  U(
                                    "Using the `browserSessionIntegration` in non-browser environments is not supported.",
                                  );
                            },
                          },
                        ].filter(
                          (e) =>
                            ![
                              "BrowserApiErrors",
                              "Breadcrumbs",
                              "GlobalHandlers",
                            ].includes(e.name),
                        ),
                        maxBreadcrumbs: 50,
                        ignoreErrors: [
                          "ResizeObserver loop limit exceeded",
                          "ResizeObserver loop completed with undelivered notifications",
                          "Non-Error promise rejection captured",
                          "Extension context invalidated",
                          "NetworkError",
                          "Could not establish connection",
                          "The message port closed before a response was received",
                        ],
                        beforeSend: (e) => (a.SENTRY_SEND_EVENTS ? e : null),
                      })),
                        (Hr = new Te()),
                        Hr.setClient(Wr),
                        Hr.setTags({
                          "extension.context": e.context,
                          "extension.version": n,
                          "extension.name": t.name,
                          browser: "chrome",
                        }),
                        Wr.init(),
                        e.target.addEventListener("error", (t) => {
                          Xr.captureError(t.error || t.message, {
                            source: e.context,
                            action: "unhandled_error",
                            extra: {
                              filename: t.filename,
                              lineno: t.lineno,
                              colno: t.colno,
                            },
                          });
                        }),
                        e.target.addEventListener("unhandledrejection", (t) => {
                          Xr.captureError(
                            t.reason instanceof Error
                              ? t.reason
                              : String(t.reason),
                            {
                              source: e.context,
                              action: "unhandled_rejection",
                            },
                          );
                        }),
                        console.info(
                          `[Sentry] Initialized in ${e.context} context (release: ${n})`,
                        ));
                    } catch (e) {
                      console.error("[Sentry] Failed to initialize:", e);
                    }
                  else
                    console.info(
                      "[Sentry] Error DSN not set, skipping initialization.",
                    );
                else console.info("[Sentry] Tracking disabled");
              })({
                dsn: a.SENTRY_DSN,
                environment: a.NODE_ENV,
                enabled: a.ENABLE_ERROR_TRACKING,
                context: da,
                target: self,
              });
            const r = e.feature,
              i = ma.getFeature(r);
            if (null === i)
              return (
                n({ result: "error", message: `Unknown feature: ${r}` }),
                !1
              );
            void 0 !== e.sessionContext && ci(e.sessionContext);
            const o = (t) => {
                if (i instanceof Li) {
                  const n = e.sessionContext?.currentExamId;
                  (t || (n && n !== ga)) && (pa.start(), n && (ga = n));
                }
                t &&
                  (void 0 !== aa || ca
                    ? sa.debug("Heartbeat already running, skipping")
                    : ((ca = !0),
                      sa.info("Starting heartbeat"),
                      ua()
                        .then(() => {
                          ((aa = setInterval(() => {
                            ua().catch((e) => {
                              sa.error("Heartbeat tick failed", e);
                            });
                          }, 2e4)),
                            sa.debug("Heartbeat interval started"));
                        })
                        .catch((e) => {
                          (sa.error("Failed to start heartbeat", e), (ca = !1));
                        })));
              },
              s = () => {
                0 === fa.size &&
                  (i instanceof Li && pa.stop(),
                  sa.info("Stopping heartbeat"),
                  clearInterval(aa),
                  (aa = void 0),
                  (ca = !1));
              },
              c = () => {
                const t = e.sessionContext?.currentExamId;
                t &&
                  t !== ya &&
                  pa
                    .cleanupOldExams()
                    .then(() => {
                      ya = t;
                    })
                    .catch((e) => {
                      ha.error("Failed to cleanup old exams", e);
                    });
              };
            switch (e.greeting) {
              case "start": {
                if (void 0 === t.tab?.id)
                  throw Error(
                    "Failed to initialize exam tab: No valid tab found",
                  );
                const e = 0 === fa.size;
                (fa.set(r, i),
                  o(e),
                  i
                    .start(t.tab)
                    .then(() => {
                      n({ result: "success" });
                    })
                    .catch((e) => {
                      (fa.delete(r),
                        n({
                          result: "error",
                          message: `Failed to start feature ${r}`,
                          error: Zr(e),
                        }));
                    }));
                break;
              }
              case "stop":
                i.stop()
                  .then(() => {
                    (fa.delete(r), s(), n({ result: "success" }));
                  })
                  .catch((e) => {
                    n({
                      result: "error",
                      message: `Failed to stop feature ${r}`,
                      error: Zr(e),
                    });
                  });
                break;
              case "init":
                if (!(i instanceof Li))
                  throw new Error(`Init is not available for feature: ${r}`);
                (c(),
                  i
                    .init()
                    .then(() => {
                      n({ result: "success" });
                    })
                    .catch((e) => {
                      n({
                        result: "error",
                        message: `Failed to init feature ${r}`,
                        error: Zr(e),
                      });
                    }));
                break;
              default:
                n({
                  result: "error",
                  message: `Unknown action: ${e.greeting}`,
                });
            }
          } catch (e) {
            n({
              result: "error",
              message: `Error handling message: ${e instanceof Error ? e.message : String(e)}`,
            });
          }
          return !0;
        }
      });
    })());
})();
