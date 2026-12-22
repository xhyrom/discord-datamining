(() => {
  "use strict";
  var e,
    t,
    n,
    r,
    _,
    i,
    o,
    a,
    c,
    u,
    s,
    l,
    f = {
      841873(e, t, n) {
        let r;
        n(393431),
          n(532706),
          n(42231),
          n(232424),
          n(949626),
          n(767709),
          n(65162),
          n(321073),
          (e = n.hmd(e));
        let _ = 0,
          i = null;
        function o() {
          return (
            (null === i || 0 === i.byteLength) &&
              (i = new Uint8Array(r.memory.buffer)),
            i
          );
        }
        let a = new (
            "u" < typeof TextEncoder
              ? (0, e.require)("util").TextEncoder
              : TextEncoder
          )("utf-8"),
          c =
            "function" == typeof a.encodeInto
              ? function (e, t) {
                  return a.encodeInto(e, t);
                }
              : function (e, t) {
                  let n = a.encode(e);
                  return t.set(n), { read: e.length, written: n.length };
                };
        function u(e, t, n) {
          if (void 0 === n) {
            let n = a.encode(e),
              r = t(n.length, 1) >>> 0;
            return (
              o()
                .subarray(r, r + n.length)
                .set(n),
              (_ = n.length),
              r
            );
          }
          let r = e.length,
            i = t(r, 1) >>> 0,
            u = o(),
            s = 0;
          for (; s < r; s++) {
            let t = e.charCodeAt(s);
            if (t > 127) break;
            u[i + s] = t;
          }
          if (s !== r) {
            0 !== s && (e = e.slice(s)),
              (i = n(i, r, (r = s + 3 * e.length), 1) >>> 0);
            let t = c(e, o().subarray(i + s, i + r));
            (s += t.written), (i = n(i, r, s, 1) >>> 0);
          }
          return (_ = s), i;
        }
        let s = null;
        function l() {
          return (
            (null === s ||
              !0 === s.buffer.detached ||
              (void 0 === s.buffer.detached && s.buffer !== r.memory.buffer)) &&
              (s = new DataView(r.memory.buffer)),
            s
          );
        }
        let f = new (
          "u" < typeof TextDecoder
            ? (0, e.require)("util").TextDecoder
            : TextDecoder
        )("utf-8", { ignoreBOM: !0, fatal: !0 });
        function b(e, t) {
          return (e >>>= 0), f.decode(o().subarray(e, e + t));
        }
        function d(e) {
          let t = r.__externref_table_alloc();
          return r.__wbindgen_export_4.set(t, e), t;
        }
        function g(e, t) {
          try {
            return e.apply(this, t);
          } catch (t) {
            let e = d(t);
            r.__wbindgen_exn_store(e);
          }
        }
        function w(e) {
          return null == e;
        }
        f.decode();
        let h =
          "u" < typeof FinalizationRegistry
            ? { register: () => {}, unregister: () => {} }
            : new FinalizationRegistry((e) => {
                r.__wbindgen_export_5.get(e.dtor)(e.a, e.b);
              });
        function p(e, t, n, _) {
          let i = { a: e, b: t, cnt: 1, dtor: n },
            o = function () {
              for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
                t[n] = arguments[n];
              i.cnt++;
              let o = i.a;
              i.a = 0;
              try {
                return _(o, i.b, ...t);
              } finally {
                0 == --i.cnt
                  ? (r.__wbindgen_export_5.get(i.dtor)(o, i.b), h.unregister(i))
                  : (i.a = o);
              }
            };
          return (o.original = i), h.register(o, i, i), o;
        }
        function y(e) {
          let t = r.__wbindgen_export_4.get(e);
          return r.__externref_table_dealloc(e), t;
        }
        function m(e, t) {
          r._dyn_core_d6f3ac10fd0c253a___ops__function__FnMut_____Output______as_wasm_bindgen_b5a67499f31b2329___closure__WasmClosure___describe__invoke______(
            e,
            t,
          );
        }
        function v(e, t) {
          r._dyn_core_d6f3ac10fd0c253a___ops__function__FnMut_____Output______as_wasm_bindgen_b5a67499f31b2329___closure__WasmClosure___describe__invoke______10(
            e,
            t,
          );
        }
        function x(e, t, n) {
          r.closure736_externref_shim(e, t, n);
        }
        let k = ["bytes"],
          R = ["omit", "same-origin", "include"],
          T = ["same-origin", "no-cors", "cors", "navigate"],
          F =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_apexlaunchlatch_free(e >>> 0, 1),
                ),
          S =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_blockeddomainsstore_free(e >>> 0, 1),
                ),
          A =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_experimentcacher_free(e >>> 0, 1),
                ),
          O =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_fluxapi_free(e >>> 0, 1),
                ),
          E =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_intounderlyingbytesource_free(e >>> 0, 1),
                ),
          j =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_intounderlyingsink_free(e >>> 0, 1),
                ),
          I =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_intounderlyingsource_free(e >>> 0, 1),
                ),
          P =
            "u" < typeof FinalizationRegistry
              ? { register: () => {}, unregister: () => {} }
              : new FinalizationRegistry((e) =>
                  r.__wbg_wasmcacheableexperimentconfig_free(e >>> 0, 1),
                );
        class C {
          static __wrap(e) {
            e >>>= 0;
            let t = Object.create(C.prototype);
            return (t.__wbg_ptr = e), P.register(t, t.__wbg_ptr, t), t;
          }
          __destroy_into_raw() {
            let e = this.__wbg_ptr;
            return (this.__wbg_ptr = 0), P.unregister(this), e;
          }
          free() {
            let e = this.__destroy_into_raw();
            r.__wbg_wasmcacheableexperimentconfig_free(e, 0);
          }
          get treatmentId() {
            return r.__wbg_get_wasmcacheableexperimentconfig_treatmentId(
              this.__wbg_ptr,
            );
          }
          set treatmentId(e) {
            r.__wbg_set_wasmcacheableexperimentconfig_treatmentId(
              this.__wbg_ptr,
              e,
            );
          }
        }
        n.d(
          t,
          {},
          {
            BF: function (e, t) {
              e.mode = T[t];
            },
            CF: function (e) {
              return e.signal;
            },
            CI: function (e, t) {
              console.warn(b(e, t));
            },
            DS: function (e, t) {
              return setTimeout(e, t);
            },
            Dn: function () {
              return g(function (e) {
                return e.next();
              }, arguments);
            },
            E1: function (e, t, n) {
              return e.put(t, n);
            },
            EH: function () {
              return g(function (e, t) {
                return new Response(e, t);
              }, arguments);
            },
            FH: function (e) {
              return e.buffer;
            },
            FP: function (e, t) {
              return e[t];
            },
            Fs: function (e) {
              let t;
              try {
                t = e instanceof Cache;
              } catch (e) {
                t = !1;
              }
              return t;
            },
            GQ: function (e, t) {
              return e.then(t);
            },
            GZ: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), O.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_fluxapi_free(e, 0);
              }
              connectStore(e) {
                let t = r.fluxapi_connectStore(this.__wbg_ptr, e);
                if (t[2]) throw y(t[1]);
                return y(t[0]);
              }
              dispatchAction(e, t) {
                let n = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  i = _;
                return r.fluxapi_dispatchAction(this.__wbg_ptr, n, i, t);
              }
              flushReplicationStates() {
                return r.fluxapi_flushReplicationStates(this.__wbg_ptr);
              }
              getRegisteredActionTypes() {
                return r.fluxapi_getRegisteredActionTypes(this.__wbg_ptr);
              }
              findStoresThatCanHandleActionType(e) {
                let t = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  n = _;
                return r.fluxapi_findStoresThatCanHandleActionType(
                  this.__wbg_ptr,
                  t,
                  n,
                );
              }
              constructor() {
                let e = r.fluxapi_new();
                return (
                  (this.__wbg_ptr = e >>> 0),
                  O.register(this, this.__wbg_ptr, this),
                  this
                );
              }
            },
            Gu: function (e) {
              return "string" == typeof e;
            },
            HB: function (e, t, n) {
              e.set(t, n >>> 0);
            },
            HS: function () {
              return g(function (e, t) {
                return Reflect.has(e, t);
              }, arguments);
            },
            Hz: function (e) {
              let t;
              try {
                t = e instanceof Response;
              } catch (e) {
                t = !1;
              }
              return t;
            },
            Jp: function (e) {
              let t = e.byobRequest;
              return w(t) ? 0 : d(t);
            },
            LC: function (e) {
              let t = e.original;
              return 1 == t.cnt-- && ((t.a = 0), !0);
            },
            LM: function (e) {
              return e.value;
            },
            M2: function () {
              return [];
            },
            Mo: function (e) {
              return e.headers;
            },
            N8: function (e) {
              return e;
            },
            ND: function (e) {
              return clearTimeout(e);
            },
            NG: function () {
              return g(function (e, t) {
                return setTimeout(e, t);
              }, arguments);
            },
            NJ: function (e, t, n) {
              e[t] = n;
            },
            Ng: function (e) {
              let t = e.view;
              return w(t) ? 0 : d(t);
            },
            Nh: function (e, t) {
              e.body = t;
            },
            O$: function (e, t) {
              return e.delete(t);
            },
            Oy: function (e, t) {
              let n = u(String(t), r.__wbindgen_malloc, r.__wbindgen_realloc),
                i = _;
              l().setInt32(e + 4, i, !0), l().setInt32(e + 0, n, !0);
            },
            PJ: function (e, t) {
              e.headers = t;
            },
            PR: function (e) {
              return "function" == typeof e;
            },
            Ph: function () {
              return r.initLibdiscore();
            },
            Po: function (e, t, n) {
              return p(e, t, 737, x);
            },
            Py: function () {
              return r.memory;
            },
            QH: function () {
              return g(function (e, t) {
                e.enqueue(t);
              }, arguments);
            },
            QR: function (e) {
              return null === e;
            },
            Qg: function (e) {
              return BigInt.asUintN(64, e);
            },
            Qn: function (e, t) {
              throw Error(b(e, t));
            },
            RG: function () {
              return g(function () {
                return new AbortController();
              }, arguments);
            },
            RK: function (e, t) {
              return e[t >>> 0];
            },
            RR: function () {
              return g(function () {
                return new Headers();
              }, arguments);
            },
            RX: function (e) {
              return fetch(e);
            },
            Rj: function (e, t) {
              return Error(b(e, t));
            },
            Ry: function (e) {
              return e.length;
            },
            SJ: function (e) {
              let t;
              try {
                t = e instanceof Uint8Array;
              } catch (e) {
                t = !1;
              }
              return t;
            },
            Tb: function () {
              return g(function (e, t, n, r, _) {
                e.append(b(t, n), b(r, _));
              }, arguments);
            },
            Tp: function (e, t) {
              let n = u(t.url, r.__wbindgen_malloc, r.__wbindgen_realloc),
                i = _;
              l().setInt32(e + 4, i, !0), l().setInt32(e + 0, n, !0);
            },
            U8: function (e, t) {
              return e == t;
            },
            Ux: function (e) {
              return clearTimeout(e);
            },
            Vr: function (e, t) {
              return Function(b(e, t));
            },
            Xb: function (e) {
              return e.done;
            },
            Xc: function () {
              return g(function (e) {
                return e.caches;
              }, arguments);
            },
            Y6: function () {
              return g(function (e) {
                return JSON.stringify(e);
              }, arguments);
            },
            YN: function (e, t) {
              return e.match(t);
            },
            ZA: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), I.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_intounderlyingsource_free(e, 0);
              }
              pull(e) {
                return r.intounderlyingsource_pull(this.__wbg_ptr, e);
              }
              cancel() {
                let e = this.__destroy_into_raw();
                r.intounderlyingsource_cancel(e);
              }
            },
            ZJ: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), E.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_intounderlyingbytesource_free(e, 0);
              }
              get autoAllocateChunkSize() {
                return (
                  r.intounderlyingbytesource_autoAllocateChunkSize(
                    this.__wbg_ptr,
                  ) >>> 0
                );
              }
              pull(e) {
                return r.intounderlyingbytesource_pull(this.__wbg_ptr, e);
              }
              start(e) {
                r.intounderlyingbytesource_start(this.__wbg_ptr, e);
              }
              get type() {
                return k[r.intounderlyingbytesource_type(this.__wbg_ptr)];
              }
              cancel() {
                let e = this.__destroy_into_raw();
                r.intounderlyingbytesource_cancel(e);
              }
            },
            _U: function (e) {
              return e.buffer;
            },
            _h: function (e, t, n) {
              e.method = b(t, n);
            },
            _i: function () {
              return g(function (e) {
                return e.arrayBuffer();
              }, arguments);
            },
            _m: function (e) {
              queueMicrotask(e);
            },
            aI: function () {
              return new Map();
            },
            bL: function () {
              let e = r.__wbindgen_export_4,
                t = e.grow(4);
              e.set(0, void 0),
                e.set(t + 0, void 0),
                e.set(t + 1, null),
                e.set(t + 2, !0),
                e.set(t + 3, !1);
            },
            c6: function (e, t) {
              try {
                var n = { a: e, b: t };
                return new Promise((e, t) => {
                  let _ = n.a;
                  n.a = 0;
                  try {
                    var i;
                    return (
                      (i = n.b), void r.closure776_externref_shim(_, i, e, t)
                    );
                  } finally {
                    n.a = _;
                  }
                });
              } finally {
                n.a = n.b = 0;
              }
            },
            cV: C,
            ce: function (e) {
              return e;
            },
            cy: function (e) {
              return e.byteOffset;
            },
            dS: function () {
              return g(function (e, t) {
                e.respond(t >>> 0);
              }, arguments);
            },
            dz: function () {
              return g(function (e, t) {
                return Reflect.get(e, t);
              }, arguments);
            },
            eF: function (e) {
              return "boolean" == typeof e ? +!!e : 2;
            },
            eI: function (e) {
              return e.length;
            },
            eT: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), A.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_experimentcacher_free(e, 0);
              }
              static getConfig(e) {
                let t = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  n = _,
                  i = r.experimentcacher_getConfig(t, n);
                if (i[2]) throw y(i[1]);
                return 0 === i[0] ? void 0 : C.__wrap(i[0]);
              }
              static clearCache() {
                let e = r.experimentcacher_clearCache();
                if (e[1]) throw y(e[0]);
              }
              static flushToCache(e) {
                let t = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  n = _,
                  i = r.experimentcacher_flushToCache(t, n);
                if (i[1]) throw y(i[0]);
              }
            },
            eW: function () {
              return Symbol.iterator;
            },
            el: function (e, t, n) {
              return p(e, t, 560, m);
            },
            fb: function () {
              let e = "u" < typeof self ? null : self;
              return w(e) ? 0 : d(e);
            },
            gG: function (e) {
              let t;
              try {
                t = e instanceof ArrayBuffer;
              } catch (e) {
                t = !1;
              }
              return t;
            },
            gL: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), F.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_apexlaunchlatch_free(e, 0);
              }
              static command(e) {
                let t, n;
                try {
                  let a = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                    c = _,
                    s = r.apexlaunchlatch_command(a, c);
                  var i = s[0],
                    o = s[1];
                  if (s[3]) throw ((i = 0), (o = 0), y(s[2]));
                  return (t = i), (n = o), b(i, o);
                } finally {
                  r.__wbindgen_free(t, n, 1);
                }
              }
            },
            gM: function (e) {
              e.abort();
            },
            gR: function (e, t) {
              return e.fetch(t);
            },
            hI: function (e, t, n) {
              return new Uint8Array(e, t >>> 0, n >>> 0);
            },
            he: function () {
              return g(function (e, t, n) {
                return new Request(b(e, t), n);
              }, arguments);
            },
            iA: function (e, t, n) {
              return e.set(t, n);
            },
            ii: function () {
              let e = void 0 === n.g ? null : n.g;
              return w(e) ? 0 : d(e);
            },
            j1: function (e, t, n) {
              return e.open(b(t, n));
            },
            jn: function (e) {
              let t = e.performance;
              return w(t) ? 0 : d(t);
            },
            ju: function () {
              return g(function (e, t, n, r, _) {
                e.set(b(t, n), b(r, _));
              }, arguments);
            },
            k2: function (e) {
              return e.queueMicrotask;
            },
            k4: function () {
              return g(function (e) {
                return new Blob(e);
              }, arguments);
            },
            kK: function (e) {
              return e.status;
            },
            l0: function (e, t) {
              e.signal = t;
            },
            lI: function (e) {
              r = e;
            },
            n8: function (e, t) {
              e.abort(t);
            },
            nx: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), S.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_blockeddomainsstore_free(e, 0);
              }
              static isBlockedDomain(e) {
                let t,
                  n = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  i = _,
                  o = r.blockeddomainsstore_isBlockedDomain(n, i);
                if (o[3]) throw y(o[2]);
                return (
                  0 !== o[0] &&
                    ((t = b(o[0], o[1]).slice()),
                    r.__wbindgen_free(o[0], +o[1], 1)),
                  t
                );
              }
              static startFetchingBlockedDomains(e) {
                let t = u(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
                  n = _,
                  i = r.blockeddomainsstore_startFetchingBlockedDomains(t, n);
                if (i[1]) throw y(i[0]);
              }
            },
            o: function () {
              return g(function (e) {
                e.close();
              }, arguments);
            },
            p8: function (e, t, n) {
              e[t >>> 0] = n;
            },
            pD: function (e) {
              return e.now();
            },
            qN: function (e, t) {
              let n = "string" == typeof t ? t : void 0;
              var i = w(n)
                  ? 0
                  : u(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
                o = _;
              l().setInt32(e + 4, o, !0), l().setInt32(e + 0, i, !0);
            },
            qv: function (e) {
              return "object" == typeof e && null !== e;
            },
            rf: function (e, t, n, _, i) {
              r.installLogCallback(e, t, n, _, i);
            },
            rk: function (e, t) {
              e.headers = t;
            },
            rl: function (e, t) {
              let n = u(
                  (function e(t) {
                    let n,
                      r = typeof t;
                    if ("number" == r || "boolean" == r || null == t)
                      return `${t}`;
                    if ("string" == r) return `"${t}"`;
                    if ("symbol" == r) {
                      let e = t.description;
                      return null == e ? "Symbol" : `Symbol(${e})`;
                    }
                    if ("function" == r) {
                      let e = t.name;
                      return "string" == typeof e && e.length > 0
                        ? `Function(${e})`
                        : "Function";
                    }
                    if (Array.isArray(t)) {
                      let n = t.length,
                        r = "[";
                      n > 0 && (r += e(t[0]));
                      for (let _ = 1; _ < n; _++) r += ", " + e(t[_]);
                      return r + "]";
                    }
                    let _ = /\[object ([^\]]+)\]/.exec(toString.call(t));
                    if (!_ || !(_.length > 1)) return toString.call(t);
                    if ("Object" == (n = _[1]))
                      try {
                        return "Object(" + JSON.stringify(t) + ")";
                      } catch (e) {
                        return "Object";
                      }
                    return t instanceof Error
                      ? `${t.name}: ${t.message}
${t.stack}`
                      : n;
                  })(t),
                  r.__wbindgen_malloc,
                  r.__wbindgen_realloc,
                ),
                i = _;
              l().setInt32(e + 4, i, !0), l().setInt32(e + 0, n, !0);
            },
            s5: function () {
              return g(function (e, t) {
                var n;
                globalThis.crypto.getRandomValues(
                  ((n = e >>> 0), o().subarray(n / 1, n / 1 + t)),
                );
              }, arguments);
            },
            sQ: function () {
              return g(function (e) {
                e.close();
              }, arguments);
            },
            sW: function (e, t) {
              let n = "number" == typeof t ? t : void 0;
              l().setFloat64(e + 8, w(n) ? 0 : n, !0),
                l().setInt32(e + 0, !w(n), !0);
            },
            ss: function (e, t) {
              e.status = t;
            },
            t7: function (e, t) {
              return r.rustMultiply(e, t);
            },
            tC: function (e, t, n) {
              return p(e, t, 608, v);
            },
            tZ: function (e, t) {
              return e.push(t);
            },
            uo: function (e) {
              return Array.isArray(e);
            },
            uw: function (e, t) {
              e.credentials = R[t];
            },
            v: function () {
              return {};
            },
            v2: class {
              __destroy_into_raw() {
                let e = this.__wbg_ptr;
                return (this.__wbg_ptr = 0), j.unregister(this), e;
              }
              free() {
                let e = this.__destroy_into_raw();
                r.__wbg_intounderlyingsink_free(e, 0);
              }
              abort(e) {
                let t = this.__destroy_into_raw();
                return r.intounderlyingsink_abort(t, e);
              }
              close() {
                let e = this.__destroy_into_raw();
                return r.intounderlyingsink_close(e);
              }
              write(e) {
                return r.intounderlyingsink_write(this.__wbg_ptr, e);
              }
            },
            vF: function (e) {
              let t;
              try {
                t = e instanceof Window;
              } catch (e) {
                t = !1;
              }
              return t;
            },
            vU: function (e) {
              return void 0 === e;
            },
            vV: function (e) {
              return new Uint8Array(e);
            },
            vb: function () {
              r.crash();
            },
            w2: function () {
              return g(function (e, t, n) {
                return Reflect.set(e, t, n);
              }, arguments);
            },
            w6: function () {
              let e = "u" < typeof globalThis ? null : globalThis;
              return w(e) ? 0 : d(e);
            },
            w9: function () {
              return g(function (e, t, n) {
                return e.call(t, n);
              }, arguments);
            },
            wH: function () {
              return g(function (e, t) {
                return e.call(t);
              }, arguments);
            },
            wJ: function (e) {
              return Promise.resolve(e);
            },
            wd: function (e, t) {
              return Error(b(e, t));
            },
            x0: function () {
              let e = "u" < typeof window ? null : window;
              return w(e) ? 0 : d(e);
            },
            x6: function (e) {
              return e.byteLength;
            },
            xV: function (e, t, n) {
              return e.then(t, n);
            },
            xy: function (e) {
              let t, n;
              try {
                let _ = r.generateLaunchSignature(e);
                return (t = _[0]), (n = _[1]), b(_[0], _[1]);
              } finally {
                r.__wbindgen_free(t, n, 1);
              }
            },
            yc: function (e, t) {
              return b(e, t);
            },
            yq: function (e) {
              return e.next;
            },
            zE: function (e, t) {
              return e in t;
            },
          },
        );
      },
      349627(e, t, n) {
        class r {
          min;
          max;
          jitter;
          _current;
          _timeoutId;
          _callback;
          _fails = 0;
          constructor(e = 500, t = null, n = !0) {
            if (e <= 0)
              throw Error(
                "Backoff min value must be greater than zero or backoff will never back-off.",
              );
            (this.min = e),
              (this.max = null != t ? t : 10 * e),
              (this.jitter = n),
              (this._current = e);
          }
          get fails() {
            return this._fails;
          }
          get current() {
            return this._current;
          }
          get pending() {
            return null != this._timeoutId;
          }
          succeed() {
            this.cancel(), (this._fails = 0), (this._current = this.min);
          }
          fail(e, t) {
            this._fails += 1;
            let n = 2 * this._current;
            this.jitter && (n *= Math.random()),
              (this._current = Math.min(this._current + n, this.max));
            let r = null != t && t > this._current ? t : this._current;
            if (null != e) {
              if (null != this._timeoutId)
                if (this._callback !== e)
                  throw Error("callback already pending");
                else this.cancel();
              (this._callback = e),
                (this._timeoutId = setTimeout(() => {
                  try {
                    null != e && e();
                  } finally {
                    this.cancel();
                  }
                }, r));
            }
            return r;
          }
          failAsync(e) {
            return new Promise((t) => {
              this.fail(() => t(), e);
            });
          }
          cancel() {
            (this._callback = null),
              null != this._timeoutId &&
                (clearTimeout(this._timeoutId), (this._timeoutId = null));
          }
        }
        function _(e) {
          return void 0 !== e.reason
            ? e.reason
            : Error("The retry was aborted");
        }
        function i(e) {
          if (e?.aborted === !0) throw _(e);
        }
        function o(e, t) {
          i(e);
          try {
            return t();
          } catch (t) {
            throw (i(e), t);
          }
        }
        function a(e, t) {
          let n = o(e, t);
          return i(e), n;
        }
        function c(e, t) {
          return null == t
            ? e
            : new Promise((n, r) => {
                let i = () => r(_(t));
                (e.then(
                  (e) => {
                    t.removeEventListener("abort", i), n(e);
                  },
                  (e) => {
                    t.removeEventListener("abort", i), r(e);
                  },
                ),
                t.aborted)
                  ? i()
                  : t.addEventListener("abort", i, { once: !0 });
              });
        }
        function u(e) {
          console.warn(`[libdiscore] ${e}`);
        }
        __OVERLAY__ ||
          (function () {
            let e = window._libdiscoreInitPromise ?? null;
            if (null != e) return e;
            {
              var t;
              let e = (async () => {
                var e;
                await (async function () {
                  let e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : 3,
                    t =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : 500,
                    r = null,
                    _ = e;
                  for (;;)
                    try {
                      await Promise.resolve().then(n.bind(n, 797916));
                      return;
                    } catch (e) {
                      if (
                        e instanceof ReferenceError ||
                        e instanceof WebAssembly.CompileError
                      ) {
                        var i;
                        throw (
                          ((i = !0),
                          (window._libdiscoreUnsupportedBrowser = i),
                          u(
                            `Unsupported browser, skipping libdiscore, error: [${e.name}] ${e.message}`,
                          ),
                          e)
                        );
                      }
                      if (((r = e), delete n.c[797916], 0 == --_)) throw r;
                      u(
                        `Failed to import libdiscore-wasm, retrying... (${_} attempts left), ${r.name}: ${r.message}`,
                      ),
                        await (function (e) {
                          return new Promise((t) => setTimeout(t, e));
                        })(t);
                    }
                })(),
                  (e = await (function (e) {
                    let { createPromise: t, webpackId: u, name: s } = e;
                    return (async function (e, t) {
                      let {
                        maxAttempts: n,
                        isRetryable: u,
                        retryAfterMs: s,
                        onRetry: l,
                        beforeRetry: f,
                        signal: b,
                      } = t;
                      if (!(n >= 1))
                        throw Error(
                          `retryAsync maxAttempts must be at least 1, got ${n}`,
                        );
                      let d = (function (e) {
                        if (null != e.delayMs) return e.delayMs;
                        let t = new r(e.min, e.max, e.jitter);
                        return () => t.fail();
                      })(t);
                      for (let t = 1; ; t++) {
                        i(b);
                        try {
                          return await c(Promise.resolve(e(t)), b);
                        } catch (h) {
                          let e = null == u || a(b, () => u(h, t));
                          if ((i(b), !e || t >= n)) throw h;
                          let r = a(b, () => d(t)),
                            g = a(b, () => s?.(h)),
                            w =
                              null != g && Number.isFinite(g) && g > r ? g : r;
                          a(b, () => l?.(h, { attempt: t, delayMs: w })),
                            await (function (e, t) {
                              return new Promise(
                                null == t
                                  ? (t) => setTimeout(t, e)
                                  : (n, r) => {
                                      if (t.aborted) return void r(_(t));
                                      let i = () => {
                                          clearTimeout(o), r(_(t));
                                        },
                                        o = setTimeout(() => {
                                          t.removeEventListener("abort", i),
                                            n();
                                        }, e);
                                      t.addEventListener("abort", i, {
                                        once: !0,
                                      });
                                    },
                              );
                            })(w, b),
                            null != f &&
                              (await c(
                                Promise.resolve(o(b, () => f(h, t))),
                                b,
                              ));
                        }
                      }
                    })(
                      () => (
                        performance.mark("importWithRetry:start", {
                          detail: { webpackId: u, name: s },
                        }),
                        t()
                      ),
                      {
                        maxAttempts: 51,
                        delayMs: (e) => Math.min(5e3, 500 * 2 ** (e - 1)),
                        isRetryable: (e) => (
                          console.log(e),
                          !(u in n.c) ||
                            (console.log(
                              "Module was found in webpack cache so it has loaded from the network and webpack will not retry",
                            ),
                            !1)
                        ),
                        beforeRetry: () => Promise.resolve(),
                      },
                    );
                  })({
                    createPromise: () => n.e(914575).then(n.bind(n, 811059)),
                    webpackId: 811059,
                  })),
                  (window._libdiscoreWasm = e);
              })();
              return (t = e), (window._libdiscoreInitPromise = t), e;
            }
          })().catch((e) => {
            console.error("Failed to import libdiscore-wasm", e);
          });
      },
      797916(e, t, n) {
        var r = n(841873);
        e.exports = n.v(t, "2e860a05fc884e66.module.wasm", {
          "./libdiscore_wasm_bg.js": {
            __wbindgen_is_undefined: r.vU,
            __wbindgen_string_new: r.yc,
            __wbg_warn_2159aed0435b2f46: r.CI,
            __wbindgen_number_new: r.N8,
            __wbindgen_is_string: r.Gu,
            __wbindgen_is_null: r.QR,
            __wbindgen_error_new: r.Rj,
            __wbindgen_string_get: r.qN,
            __wbindgen_is_object: r.qv,
            __wbindgen_in: r.zE,
            __wbg_set_3f1d0b984ed272ed: r.NJ,
            __wbindgen_jsval_loose_eq: r.U8,
            __wbindgen_boolean_get: r.eF,
            __wbindgen_number_get: r.sW,
            __wbg_getwithrefkey_1dc361bd10053bfe: r.FP,
            __wbg_String_8f0eb39a4a4c2f66: r.Oy,
            __wbindgen_bigint_from_i64: r.ce,
            __wbindgen_bigint_from_u64: r.Qg,
            __wbg_getRandomValues_38097e921c2494c3: r.s5,
            __wbindgen_cb_drop: r.LC,
            __wbg_setTimeout_db2dbaeefb6f39c7: r.NG,
            __wbg_clearTimeout_5a54f8841c30079a: r.Ux,
            __wbg_fetch_d36a73832f0a45e8: r.RX,
            __wbg_setTimeout_2e707715f8cc9497: r.DS,
            __wbg_clearTimeout_86721db0036bea98: r.ND,
            __wbg_performance_c185c0cdc2766575: r.jn,
            __wbg_caches_550bbbcd16e33488: r.Xc,
            __wbg_instanceof_Window_def73ea0955fc569: r.vF,
            __wbg_fetch_509096533071c657: r.gR,
            __wbg_signal_aaf9ad74119f20a4: r.CF,
            __wbg_byobRequest_77d9adf63337edfb: r.Jp,
            __wbg_new_e25e5aab09ff45db: r.RG,
            __wbg_close_304cc1fef3466669: r.o,
            __wbg_abort_775ef1d17fc65868: r.gM,
            __wbg_close_5ce03e29be453811: r.sQ,
            __wbg_abort_410ec47a64ac6117: r.n8,
            __wbg_enqueue_bb16ba72f537dc9e: r.QH,
            __wbg_delete_8d7d048660be060f: r.O$,
            __wbg_match_5b6cb6a9ae1700aa: r.YN,
            __wbg_now_d18023d54d4e5500: r.pD,
            __wbg_put_75886410036f9ae5: r.E1,
            __wbg_instanceof_Cache_68839760b07b7088: r.Fs,
            __wbg_new_018dcc2d6c8c2f6a: r.RR,
            __wbg_append_8c7dd8d641a5f01b: r.Tb,
            __wbg_open_97e7dd08648f7ba8: r.j1,
            __wbg_set_11cd83f45504cedf: r.ju,
            __wbg_newwithstrandinit_06c535e0a867c635: r.he,
            __wbg_setcredentials_c3a22f1cd105a2c6: r.uw,
            __wbg_setbody_5923b78a95eedf29: r.Nh,
            __wbg_setmode_5dc300b865044b65: r.BF,
            __wbg_setmethod_3c5280fe5d890842: r._h,
            __wbg_setsignal_75b21ef3a81de905: r.l0,
            __wbg_setheaders_834c0bdb6a8949ad: r.rk,
            __wbg_setstatus_51b4fc011091cbb3: r.ss,
            __wbg_setheaders_3b47c898e8de6d44: r.PJ,
            __wbg_view_fd8a56e8983f448d: r.Ng,
            __wbg_respond_1f279fa9f8edcb1c: r.dS,
            __wbg_url_ae10c34ca209681d: r.Tp,
            __wbg_status_f6360336ca686bf0: r.kK,
            __wbg_newwithu8arraysequence_1e24f242a67f6fdd: r.k4,
            __wbg_headers_9cb51cfd2ac780a4: r.Mo,
            __wbg_newwithoptblobandinit_813b17381b1c8c7d: r.EH,
            __wbg_arrayBuffer_d1b44c4390db422f: r._i,
            __wbg_instanceof_Response_f2cc20d9f7dfd644: r.Hz,
            __wbg_queueMicrotask_d3219def82552485: r.k2,
            __wbindgen_is_function: r.PR,
            __wbg_queueMicrotask_97d92b4fcc8a61c5: r._m,
            __wbg_iterator_9a24c88df860dc65: r.eW,
            __wbg_get_67b2ba62fc30de12: r.dz,
            __wbg_call_672a4d21634d4a24: r.wH,
            __wbg_next_25feadfc0913fea9: r.yq,
            __wbg_push_737cfc8c1432c2c6: r.tZ,
            __wbg_new_78feb108b6472713: r.M2,
            __wbg_get_b9b93047fe3cf45b: r.RK,
            __wbg_set_37837023f3d740e8: r.p8,
            __wbg_isArray_a1eab7e0d067391b: r.uo,
            __wbg_length_e2d2a49132c1b256: r.Ry,
            __wbg_new_c68d7209be747379: r.wd,
            __wbg_new_5e0be73521bc8c17: r.aI,
            __wbg_set_8fc6bf8a5b1071d1: r.iA,
            __wbg_newnoargs_105ed471475aaf50: r.Vr,
            __wbg_call_7cccdd69e0791ae2: r.w9,
            __wbg_next_6574e1a8a62d1055: r.Dn,
            __wbg_done_769e5ede4b31c67b: r.Xb,
            __wbg_value_cd1ffa7b1ab794f1: r.LM,
            __wbg_new_405e22f390576ce2: r.v,
            __wbg_buffer_609cc3eee51ed158: r.FH,
            __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a: r.hI,
            __wbg_length_a446193dc22c12f8: r.eI,
            __wbg_new_a12002a7f91c75be: r.vV,
            __wbg_set_65595bdd868b3009: r.HB,
            __wbg_new_23a2665fac83c611: r.c6,
            __wbg_resolve_4851785c9c5f573d: r.wJ,
            __wbg_then_44b73946d2fb3e7d: r.GQ,
            __wbg_then_48b406749878a531: r.xV,
            __wbg_buffer_09165b52af8c5237: r._U,
            __wbg_byteLength_e674b853d9c77e1d: r.x6,
            __wbg_byteOffset_fd862df290ef848d: r.cy,
            __wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0: r.w6,
            __wbg_static_accessor_SELF_37c5d418e4bf5819: r.fb,
            __wbg_static_accessor_GLOBAL_88a902d13a557d07: r.ii,
            __wbg_static_accessor_WINDOW_5de37043a91a9c40: r.x0,
            __wbg_instanceof_Uint8Array_17156bcf118086a9: r.SJ,
            __wbg_instanceof_ArrayBuffer_e14585432e3737fc: r.gG,
            __wbg_stringify_f7ed6987935b4a24: r.Y6,
            __wbg_has_a5ea9117f258a0ec: r.HS,
            __wbg_set_bb8cecf6a62b9f46: r.w2,
            __wbindgen_memory: r.Py,
            __wbindgen_throw: r.Qn,
            __wbindgen_debug_string: r.rl,
            __wbindgen_closure_wrapper1815: r.el,
            __wbindgen_closure_wrapper1915: r.tC,
            __wbindgen_closure_wrapper2713: r.Po,
            __wbindgen_init_externref_table: r.bL,
          },
        });
      },
    },
    b = {};
  function d(e) {
    var t = b[e];
    if (void 0 !== t) return t.exports;
    var n = (b[e] = { id: e, exports: {} });
    return f[e].call(n.exports, n, n.exports, d), n.exports;
  }
  (d.m = f),
    (d.c = b),
    (t = (e = "function" == typeof Symbol)
      ? Symbol("rspack queues")
      : "__rspack_queues"),
    (n = d.aE = e ? Symbol("rspack exports") : "__webpack_exports__"),
    (r = e ? Symbol("rspack error") : "__rspack_error"),
    (_ = e ? Symbol("rspack done") : "__rspack_done"),
    (i = d.zS = e ? Symbol("rspack defer") : "__rspack_defer"),
    (d.zT = (e) => {
      if (
        e.some((e) => {
          var t = d.c[e];
          return !t || !1 === t[_];
        })
      )
        return { then: (t, n) => Promise.all(e.map(d)).then(t, n) };
    }),
    (o = (e) => {
      e &&
        e.d < 1 &&
        ((e.d = 1),
        e.forEach((e) => e.r--),
        e.forEach((e) => (e.r-- ? e.r++ : e())));
    }),
    (d.a = (e, a, c, u) => {
      c && ((s = []).d = -1);
      var s,
        l,
        f,
        b,
        g = new Set(),
        w = e.exports,
        h = new Promise((e, t) => {
          (b = t), (f = e);
        });
      (h[n] = w),
        (h[t] = (e) => {
          s && e(s), g.forEach(e), h.catch(() => {});
        }),
        (e.exports = h);
      var p = e;
      u && ((p = Object.create(e)).exports = w),
        a(
          (e) => {
            l = e.map((e) => {
              if (null !== e && "object" == typeof e) {
                if (!e[t] && e[i]) {
                  var _ = d.zT(e[i]);
                  if (!_) return e;
                  var a = e;
                  e = {
                    then(e, t) {
                      _.then(() => e(a), t);
                    },
                  };
                }
                if (e[t]) return e;
                if (e.then) {
                  var c = [];
                  (c.d = 0),
                    e.then(
                      (e) => {
                        (u[n] = e), o(c);
                      },
                      (e) => {
                        (u[r] = e), o(c);
                      },
                    );
                  var u = {};
                  return (u[i] = !1), (u[t] = (e) => e(c)), u;
                }
              }
              var s = {};
              return (s[t] = () => {}), (s[n] = e), s;
            });
            var _,
              a = () =>
                l.map((e) => {
                  if (e[i]) return e;
                  if (e[r]) throw e[r];
                  return e[n];
                }),
              c = new Promise((e) => {
                (_ = () => e(a)).r = 0;
                var n = (e) =>
                  e !== s &&
                  !g.has(e) &&
                  (g.add(e), e && !e.d && (_.r++, e.push(_)));
                l.map((e) => e[i] || e[t](n));
              });
            return _.r ? c : a();
          },
          (e) => (
            e ? b((h[r] = e)) : (u && (w = h[n] = p.exports), f(w)),
            o(s),
            (h[_] = !0)
          ),
          p,
        ),
        s && s.d < 0 && (s.d = 0);
    }),
    (d.n = (e) => {
      var t = e && e.__esModule ? () => e.default : () => e;
      return d.d(t, { a: t }), t;
    }),
    (d.d = (e, t, n) => {
      var r = (t, n) => {
        for (var r in t)
          d.o(t, r) &&
            !d.o(e, r) &&
            Object.defineProperty(e, r, { enumerable: !0, [n]: t[r] });
      };
      r(t, "get"), r(n, "value");
    }),
    (d.f = {}),
    (d.e = (e) =>
      Promise.all(Object.keys(d.f).reduce((t, n) => (d.f[n](e, t), t), []))),
    (d.hmd = (e) => (
      (e = Object.create(e)).children || (e.children = []),
      Object.defineProperty(e, "exports", {
        enumerable: !0,
        set: () => {
          throw Error(
            "ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " +
              e.id,
          );
        },
      }),
      e
    )),
    (d.u = (e) => "8f340255ad1a25f7.js"),
    (d.g = (() => {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (d.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (a = {}),
    (d.l = function (e, t, n, r) {
      if (a[e]) return void a[e].push(t);
      if (void 0 !== n)
        for (
          var _, i, o = document.getElementsByTagName("script"), c = 0;
          c < o.length;
          c++
        ) {
          var u = o[c];
          if (
            u.getAttribute("src") == e ||
            u.getAttribute("data-rspack") == "discord_app:" + n
          ) {
            _ = u;
            break;
          }
        }
      _ ||
        ((i = !0),
        ((_ = document.createElement("script")).timeout = 120),
        d.nc && _.setAttribute("nonce", d.nc),
        _.setAttribute("data-rspack", "discord_app:" + n),
        (_.src = e)),
        (a[e] = [t]);
      var s = function (t, n) {
          (_.onerror = _.onload = null), clearTimeout(l);
          var r = a[e];
          if (
            (delete a[e],
            _.parentNode && _.parentNode.removeChild(_),
            r &&
              r.forEach(function (e) {
                return e(n);
              }),
            t)
          )
            return t(n);
        },
        l = setTimeout(
          s.bind(null, void 0, { type: "timeout", target: _ }),
          12e4,
        );
      (_.onerror = s.bind(null, _.onerror)),
        (_.onload = s.bind(null, _.onload)),
        i && document.head.appendChild(_);
    }),
    (d.r = (e) => {
      "u" > typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 });
    }),
    (c = []),
    (d.O = (e, t, n, r) => {
      if (t) {
        r = r || 0;
        for (var _ = c.length; _ > 0 && c[_ - 1][2] > r; _--) c[_] = c[_ - 1];
        c[_] = [t, n, r];
        return;
      }
      for (var i = 1 / 0, _ = 0; _ < c.length; _++) {
        for (var [t, n, r] = c[_], o = !0, a = 0; a < t.length; a++)
          (!1 & r || i >= r) && Object.keys(d.O).every((e) => d.O[e](t[a]))
            ? t.splice(a--, 1)
            : ((o = !1), r < i && (i = r));
        if (o) {
          c.splice(_--, 1);
          var u = n();
          void 0 !== u && (e = u);
        }
      }
      return e;
    }),
    (d.p = "/assets/");
  var g = d.u,
    w = d.e,
    h = {},
    p = {};
  (d.u = function (e) {
    return g(e) + (h.hasOwnProperty(e) ? "?" + h[e] : "");
  }),
    (d.e = function (e) {
      return w(e).catch(function (t) {
        var n = p.hasOwnProperty(e) ? p[e] : 3;
        if (n < 1)
          throw (
            ((t.message = "Loading chunk " + e + " failed after 3 retries."), t)
          );
        return new Promise(function (t) {
          var r = 3 - n + 1;
          setTimeout(function () {
            (h[e] = "error=true&r=" + r), (p[e] = n - 1), t(d.e(e));
          }, 150);
        });
      });
    }),
    (d.v = function (e, t, n) {
      var r = fetch(d.p + t),
        _ = function () {
          return r
            .then(function (e) {
              return e.arrayBuffer();
            })
            .then(function (e) {
              return WebAssembly.instantiate(e, n);
            })
            .then(function (t) {
              return Object.assign(e, t.instance.exports);
            });
        };
      return r.then(function (t) {
        return "function" == typeof WebAssembly.instantiateStreaming
          ? WebAssembly.instantiateStreaming(t, n).then(
              function (t) {
                return Object.assign(e, t.instance.exports);
              },
              function (e) {
                if ("application/wasm" !== t.headers.get("Content-Type"))
                  return (
                    console.warn(
                      "`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",
                      e,
                    ),
                    _()
                  );
                throw e;
              },
            )
          : _();
      });
    }),
    (u = { 738190: 0 }),
    (d.f.j = function (e, t) {
      var n = d.o(u, e) ? u[e] : void 0;
      if (0 !== n)
        if (n) t.push(n[2]);
        else {
          var r = new Promise((t, r) => (n = u[e] = [t, r]));
          t.push((n[2] = r));
          var _ = d.p + d.u(e),
            i = Error();
          d.l(
            _,
            function (t) {
              if (d.o(u, e) && (0 !== (n = u[e]) && (u[e] = void 0), n)) {
                var r = t && ("load" === t.type ? "missing" : t.type),
                  _ = t && t.target && t.target.src;
                (i.message =
                  "Loading chunk " + e + " failed.\n(" + r + ": " + _ + ")"),
                  (i.name = "ChunkLoadError"),
                  (i.type = r),
                  (i.request = _),
                  n[1](i);
              }
            },
            "chunk-" + e,
            e,
          );
        }
    }),
    (d.O.j = (e) => 0 === u[e]),
    (s = (e, t) => {
      var n,
        r,
        [_, i, o] = t,
        a = 0;
      if (_.some((e) => 0 !== u[e])) {
        for (n in i) d.o(i, n) && (d.m[n] = i[n]);
        if (o) var c = o(d);
      }
      for (e && e(t); a < _.length; a++)
        (r = _[a]), d.o(u, r) && u[r] && u[r][0](), (u[r] = 0);
      return d.O(c);
    }),
    (l = this.webpackChunkdiscord_app =
      this.webpackChunkdiscord_app || []).forEach(s.bind(null, 0)),
    (l.push = s.bind(null, l.push.bind(l)));
  var y = d.O(void 0, ["533077", "868001", "536004"], () => d(349627));
  y = d.O(y);
})();
//# sourceMappingURL=libdiscore-wasm-fetch.458b8acbb66d81a4.js.map
