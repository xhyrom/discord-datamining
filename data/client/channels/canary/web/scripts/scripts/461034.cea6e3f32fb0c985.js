(this.webpackChunkdiscord_app = this.webpackChunkdiscord_app || []).push([
  [461034],
  {
    445647(e, r, t) {
      e.exports = t(435558).difference;
    },
    695751(e, r, t) {
      e.exports = t(435558).shuffle;
    },
    501036(e, r, t) {
      e.exports = t(435558).uniqBy;
    },
    653922(e, r, t) {
      "use strict";
      var a = t(998280),
        n = t(531651),
        s = t(618027);
      t.d(
        r,
        {},
        {
          A: function (e, r) {
            (0, s.A)(2, arguments);
            var t = (0, a.A)(r);
            return (0, n.A)(e, 1e3 * t);
          },
        },
      );
    },
    41575(e, r, t) {
      "use strict";
      var a = t(257943),
        n = t(4940),
        s = t(231977);
      e.exports = function (e, r, t) {
        a ? n.f(e, r, s(0, t)) : (e[r] = t);
      };
    },
    150088(e, r, t) {
      "use strict";
      var a,
        n,
        s,
        c,
        o = t(860511),
        i = t(53132),
        u = t(772805),
        f = o.structuredClone,
        l = o.ArrayBuffer,
        p = o.MessageChannel,
        y = !1;
      if (u)
        y = function (e) {
          f(e, { transfer: [e] });
        };
      else if (l)
        try {
          !p && (a = i("worker_threads")) && (p = a.MessageChannel),
            p &&
              ((n = new p()),
              (s = new l(2)),
              (c = function (e) {
                n.port1.postMessage(null, [e]);
              }),
              2 === s.byteLength && (c(s), 0 === s.byteLength && (y = c)));
        } catch (e) {}
      e.exports = y;
    },
    604400(e, r, t) {
      "use strict";
      var a = t(503628),
        n = t(231977);
      e.exports = !a(function () {
        var e = Error("a");
        return (
          !("stack" in e) ||
          (Object.defineProperty(e, "stack", n(1, 7)), 7 !== e.stack)
        );
      });
    },
    53132(e, r, t) {
      "use strict";
      var a = t(860511),
        n = t(13570);
      e.exports = function (e) {
        if (n) {
          try {
            return a.process.getBuiltinModule(e);
          } catch (e) {}
          try {
            return Function('return require("' + e + '")')();
          } catch (e) {}
        }
      };
    },
    331336(e, r, t) {
      "use strict";
      var a = t(324988),
        n = t(95959),
        s = t(652320),
        c = t(70670),
        o = t(380744)("iterator");
      e.exports = function (e) {
        if (!s(e)) return n(e, o) || n(e, "@@iterator") || c[a(e)];
      };
    },
    327036(e, r, t) {
      "use strict";
      var a = t(446474),
        n = t(514575),
        s = t(101968),
        c = t(406208),
        o = t(331336),
        i = TypeError;
      e.exports = function (e, r) {
        var t = arguments.length < 2 ? o(e) : r;
        if (n(t)) return s(a(t, e));
        throw new i(c(e) + " is not iterable");
      };
    },
    151860(e, r, t) {
      "use strict";
      var a = t(380744),
        n = t(70670),
        s = a("iterator"),
        c = Array.prototype;
      e.exports = function (e) {
        return void 0 !== e && (n.Array === e || c[s] === e);
      };
    },
    43452(e, r, t) {
      "use strict";
      var a = t(410323),
        n = t(503628),
        s = t(339626),
        c = t(324988),
        o = t(230606),
        i = t(997159),
        u = function () {},
        f = o("Reflect", "construct"),
        l = /^\s*(?:class|function)\b/,
        p = a(l.exec),
        y = !l.test(u),
        h = function (e) {
          if (!s(e)) return !1;
          try {
            return f(u, [], e), !0;
          } catch (e) {
            return !1;
          }
        },
        d = function (e) {
          if (!s(e)) return !1;
          switch (c(e)) {
            case "AsyncFunction":
            case "GeneratorFunction":
            case "AsyncGeneratorFunction":
              return !1;
          }
          try {
            return y || !!p(l, i(e));
          } catch (e) {
            return !0;
          }
        };
      (d.sham = !0),
        (e.exports =
          !f ||
          n(function () {
            var e;
            return (
              h(h.call) ||
              !h(Object) ||
              !h(function () {
                e = !0;
              }) ||
              e
            );
          })
            ? d
            : h);
    },
    639438(e, r, t) {
      "use strict";
      var a = t(446474);
      e.exports = function (e, r, t) {
        for (
          var n, s, c = t ? e : e.iterator, o = e.next;
          !(n = a(o, c)).done;

        )
          if (void 0 !== (s = r(n.value))) return s;
      };
    },
    2871(e, r, t) {
      "use strict";
      var a = t(221015),
        n = t(446474),
        s = t(101968),
        c = t(406208),
        o = t(151860),
        i = t(503199),
        u = t(524152),
        f = t(327036),
        l = t(331336),
        p = t(350714),
        y = TypeError,
        h = function (e, r) {
          (this.stopped = e), (this.result = r);
        },
        d = h.prototype;
      e.exports = function (e, r, t) {
        var b,
          w,
          g,
          v,
          m,
          k,
          A,
          x = t && t.that,
          E = !!(t && t.AS_ENTRIES),
          O = !!(t && t.IS_RECORD),
          S = !!(t && t.IS_ITERATOR),
          D = !!(t && t.INTERRUPTED),
          M = a(r, x),
          R = function (e) {
            return b && p(b, "normal", e), new h(!0, e);
          },
          B = function (e) {
            return E
              ? (s(e), D ? M(e[0], e[1], R) : M(e[0], e[1]))
              : D
                ? M(e, R)
                : M(e);
          };
        if (O) b = e.iterator;
        else if (S) b = e;
        else {
          if (!(w = l(e))) throw new y(c(e) + " is not iterable");
          if (o(w)) {
            for (g = 0, v = i(e); v > g; g++)
              if ((m = B(e[g])) && u(d, m)) return m;
            return new h(!1);
          }
          b = f(e, w);
        }
        for (k = O ? e.next : b.next; !(A = n(k, b)).done; ) {
          try {
            m = B(A.value);
          } catch (e) {
            p(b, "throw", e);
          }
          if ("object" == typeof m && m && u(d, m)) return m;
        }
        return new h(!1);
      };
    },
    350714(e, r, t) {
      "use strict";
      var a = t(446474),
        n = t(101968),
        s = t(95959);
      e.exports = function (e, r, t) {
        var c, o;
        n(e);
        try {
          if (!(c = s(e, "return"))) {
            if ("throw" === r) throw t;
            return t;
          }
          c = a(c, e);
        } catch (e) {
          (o = !0), (c = e);
        }
        if ("throw" === r) throw t;
        if (o) throw c;
        return n(c), t;
      };
    },
    70670(e) {
      "use strict";
      e.exports = {};
    },
    19319(e, r, t) {
      "use strict";
      var a = t(410323),
        n = Map.prototype;
      e.exports = {
        Map: Map,
        set: a(n.set),
        get: a(n.get),
        has: a(n.has),
        remove: a(n.delete),
        proto: n,
      };
    },
    565079(e, r, t) {
      "use strict";
      var a = t(446474),
        n = t(210140),
        s = t(524152),
        c = t(693510),
        o = RegExp.prototype;
      e.exports = function (e) {
        var r = e.flags;
        return !(void 0 === r && !("flags" in o) && !n(e, "flags") && s(o, e))
          ? r
          : a(c, e);
      };
    },
    139257(e, r, t) {
      "use strict";
      var a = t(410323),
        n = Set.prototype;
      e.exports = {
        Set: Set,
        add: a(n.add),
        has: a(n.has),
        remove: a(n.delete),
        proto: n,
      };
    },
    373458(e, r, t) {
      "use strict";
      var a = t(410323),
        n = t(639438),
        s = t(139257),
        c = s.Set,
        o = s.proto,
        i = a(o.forEach),
        u = a(o.keys),
        f = u(new c()).next;
      e.exports = function (e, r, t) {
        return t ? n({ iterator: u(e), next: f }, r) : i(e, r);
      };
    },
    772805(e, r, t) {
      "use strict";
      var a = t(860511),
        n = t(503628),
        s = t(123166),
        c = t(676528),
        o = a.structuredClone;
      e.exports =
        !!o &&
        !n(function () {
          if (
            ("DENO" === c && s > 92) ||
            ("NODE" === c && s > 94) ||
            ("BROWSER" === c && s > 97)
          )
            return !1;
          var e = new ArrayBuffer(8),
            r = o(e, { transfer: [e] });
          return 0 !== e.byteLength || 8 !== r.byteLength;
        });
    },
    775859(e, r, t) {
      "use strict";
      var a = t(105712),
        n = t(557939),
        s = t(860511),
        c = t(230606),
        o = t(410323),
        i = t(503628),
        u = t(753891),
        f = t(339626),
        l = t(43452),
        p = t(652320),
        y = t(598349),
        h = t(837082),
        d = t(2871),
        b = t(101968),
        w = t(324988),
        g = t(210140),
        v = t(41575),
        m = t(706938),
        k = t(503199),
        A = t(627),
        x = t(565079),
        E = t(19319),
        O = t(139257),
        S = t(373458),
        D = t(150088),
        M = t(604400),
        R = t(772805),
        B = s.Object,
        C = s.Array,
        T = s.Date,
        I = s.Error,
        F = s.TypeError,
        U = s.PerformanceMark,
        L = c("DOMException"),
        P = E.Map,
        j = E.has,
        W = E.get,
        _ = E.set,
        N = O.Set,
        V = O.add,
        G = O.has,
        H = c("Object", "keys"),
        q = o([].push),
        z = o((!0).valueOf),
        Q = o((1).valueOf),
        K = o("".valueOf),
        J = o(T.prototype.getTime),
        X = u("structuredClone"),
        Y = "DataCloneError",
        Z = "Transferring",
        $ = function (e) {
          return (
            !i(function () {
              var r = new s.Set([7]),
                t = e(r),
                a = e(B(7));
              return t === r || !t.has(7) || !y(a) || 7 != +a;
            }) && e
          );
        },
        ee = function (e, r) {
          return !i(function () {
            var t = new r(),
              a = e({ a: t, b: t });
            return !(
              a &&
              a.a === a.b &&
              a.a instanceof r &&
              a.a.stack === t.stack
            );
          });
        },
        er = s.structuredClone,
        et =
          a ||
          !ee(er, I) ||
          !ee(er, L) ||
          !!i(function () {
            var e = er(new s.AggregateError([1], X, { cause: 3 }));
            return (
              "AggregateError" !== e.name ||
              1 !== e.errors[0] ||
              e.message !== X ||
              3 !== e.cause
            );
          }),
        ea =
          !er &&
          $(function (e) {
            return new U(X, { detail: e }).detail;
          }),
        en = $(er) || ea,
        es = function (e) {
          throw new L("Uncloneable type: " + e, Y);
        },
        ec = function (e, r) {
          throw new L(
            (r || "Cloning") +
              " of " +
              e +
              " cannot be properly polyfilled in this engine",
            Y,
          );
        },
        eo = function (e, r) {
          return en || ec(r), en(e);
        },
        ei = function () {
          var e;
          try {
            e = new s.DataTransfer();
          } catch (r) {
            try {
              e = new s.ClipboardEvent("").clipboardData;
            } catch (e) {}
          }
          return e && e.items && e.files ? e : null;
        },
        eu = function (e, r, t) {
          if (j(r, e)) return W(r, e);
          if ("SharedArrayBuffer" === (t || w(e))) a = en ? en(e) : e;
          else {
            var a,
              n,
              c,
              o,
              i,
              u,
              l = s.DataView;
            l || f(e.slice) || ec("ArrayBuffer");
            try {
              if (f(e.slice) && !e.resizable) a = e.slice(0);
              else
                for (
                  n = e.byteLength,
                    c =
                      ("maxByteLength" in e)
                        ? { maxByteLength: e.maxByteLength }
                        : void 0,
                    a = new ArrayBuffer(n, c),
                    o = new l(e),
                    i = new l(a),
                    u = 0;
                  u < n;
                  u++
                )
                  i.setUint8(u, o.getUint8(u));
            } catch (e) {
              throw new L("ArrayBuffer is detached", Y);
            }
          }
          return _(r, e, a), a;
        },
        ef = function (e, r, t, a, n) {
          var c = s[r];
          return y(c) || ec(r), new c(eu(e.buffer, n), t, a);
        },
        el = function (e, r) {
          if ((h(e) && es("Symbol"), !y(e))) return e;
          if (r) {
            if (j(r, e)) return W(r, e);
          } else r = new P();
          var t,
            a,
            n,
            o,
            i,
            u,
            l,
            p,
            d = w(e);
          switch (d) {
            case "Array":
              n = C(k(e));
              break;
            case "Object":
              n = {};
              break;
            case "Map":
              n = new P();
              break;
            case "Set":
              n = new N();
              break;
            case "RegExp":
              n = new RegExp(e.source, x(e));
              break;
            case "Error":
              switch ((a = e.name)) {
                case "AggregateError":
                  n = new (c(a))([]);
                  break;
                case "EvalError":
                case "RangeError":
                case "ReferenceError":
                case "SuppressedError":
                case "SyntaxError":
                case "TypeError":
                case "URIError":
                  n = new (c(a))();
                  break;
                case "CompileError":
                case "LinkError":
                case "RuntimeError":
                  n = new (c("WebAssembly", a))();
                  break;
                default:
                  n = new I();
              }
              break;
            case "DOMException":
              n = new L(e.message, e.name);
              break;
            case "ArrayBuffer":
            case "SharedArrayBuffer":
              n = eu(e, r, d);
              break;
            case "DataView":
            case "Int8Array":
            case "Uint8Array":
            case "Uint8ClampedArray":
            case "Int16Array":
            case "Uint16Array":
            case "Int32Array":
            case "Uint32Array":
            case "Float16Array":
            case "Float32Array":
            case "Float64Array":
            case "BigInt64Array":
            case "BigUint64Array":
              (u = "DataView" === d ? e.byteLength : e.length),
                (n = ef(e, d, e.byteOffset, u, r));
              break;
            case "DOMQuad":
              try {
                n = new DOMQuad(
                  el(e.p1, r),
                  el(e.p2, r),
                  el(e.p3, r),
                  el(e.p4, r),
                );
              } catch (r) {
                n = eo(e, d);
              }
              break;
            case "File":
              if (en)
                try {
                  (n = en(e)), w(n) !== d && (n = void 0);
                } catch (e) {}
              if (!n)
                try {
                  n = new File([e], e.name, e);
                } catch (e) {}
              n || ec(d);
              break;
            case "FileList":
              if ((o = ei())) {
                for (i = 0, u = k(e); i < u; i++) o.items.add(el(e[i], r));
                n = o.files;
              } else n = eo(e, d);
              break;
            case "ImageData":
              try {
                n = new ImageData(el(e.data, r), e.width, e.height, {
                  colorSpace: e.colorSpace,
                });
              } catch (r) {
                n = eo(e, d);
              }
              break;
            default:
              if (en) n = en(e);
              else
                switch (d) {
                  case "BigInt":
                    n = B(e.valueOf());
                    break;
                  case "Boolean":
                    n = B(z(e));
                    break;
                  case "Number":
                    n = B(Q(e));
                    break;
                  case "String":
                    n = B(K(e));
                    break;
                  case "Date":
                    n = new T(J(e));
                    break;
                  case "Blob":
                    try {
                      n = e.slice(0, e.size, e.type);
                    } catch (e) {
                      ec(d);
                    }
                    break;
                  case "DOMPoint":
                  case "DOMPointReadOnly":
                    t = s[d];
                    try {
                      n = t.fromPoint
                        ? t.fromPoint(e)
                        : new t(e.x, e.y, e.z, e.w);
                    } catch (e) {
                      ec(d);
                    }
                    break;
                  case "DOMRect":
                  case "DOMRectReadOnly":
                    t = s[d];
                    try {
                      n = t.fromRect
                        ? t.fromRect(e)
                        : new t(e.x, e.y, e.width, e.height);
                    } catch (e) {
                      ec(d);
                    }
                    break;
                  case "DOMMatrix":
                  case "DOMMatrixReadOnly":
                    t = s[d];
                    try {
                      n = t.fromMatrix ? t.fromMatrix(e) : new t(e);
                    } catch (e) {
                      ec(d);
                    }
                    break;
                  case "AudioData":
                  case "VideoFrame":
                    f(e.clone) || ec(d);
                    try {
                      n = e.clone();
                    } catch (e) {
                      es(d);
                    }
                    break;
                  case "CropTarget":
                  case "CryptoKey":
                  case "FileSystemDirectoryHandle":
                  case "FileSystemFileHandle":
                  case "FileSystemHandle":
                  case "GPUCompilationInfo":
                  case "GPUCompilationMessage":
                  case "ImageBitmap":
                  case "RTCCertificate":
                  case "WebAssembly.Module":
                    ec(d);
                  default:
                    es(d);
                }
          }
          switch ((_(r, e, n), d)) {
            case "Array":
            case "Object":
              for (i = 0, u = k((l = H(e))); i < u; i++)
                (p = l[i]), v(n, p, el(e[p], r));
              break;
            case "Map":
              e.forEach(function (e, t) {
                _(n, el(t, r), el(e, r));
              });
              break;
            case "Set":
              e.forEach(function (e) {
                V(n, el(e, r));
              });
              break;
            case "Error":
              m(n, "message", el(e.message, r)),
                g(e, "cause") && m(n, "cause", el(e.cause, r)),
                "AggregateError" === a
                  ? (n.errors = el(e.errors, r))
                  : "SuppressedError" === a &&
                    ((n.error = el(e.error, r)),
                    (n.suppressed = el(e.suppressed, r)));
            case "DOMException":
              M && m(n, "stack", el(e.stack, r));
          }
          return n;
        },
        ep = function (e, r) {
          if (!y(e))
            throw new F("Transfer option cannot be converted to a sequence");
          var t,
            a,
            n,
            c,
            o,
            i = [];
          d(e, function (e) {
            q(i, b(e));
          });
          for (var u = 0, p = k(i), h = new N(); u < p; ) {
            if ("ArrayBuffer" === (a = w((t = i[u++]))) ? G(h, t) : j(r, t))
              throw new L("Duplicate transferable", Y);
            if ("ArrayBuffer" === a) {
              V(h, t);
              continue;
            }
            if (R) c = er(t, { transfer: [t] });
            else
              switch (a) {
                case "ImageBitmap":
                  l((n = s.OffscreenCanvas)) || ec(a, Z);
                  try {
                    (o = new n(t.width, t.height))
                      .getContext("bitmaprenderer")
                      .transferFromImageBitmap(t),
                      (c = o.transferToImageBitmap());
                  } catch (e) {}
                  break;
                case "AudioData":
                case "VideoFrame":
                  (f(t.clone) && f(t.close)) || ec(a, Z);
                  try {
                    (c = t.clone()), t.close();
                  } catch (e) {}
                  break;
                case "MediaSourceHandle":
                case "MessagePort":
                case "MIDIAccess":
                case "OffscreenCanvas":
                case "ReadableStream":
                case "RTCDataChannel":
                case "TransformStream":
                case "WebTransportReceiveStream":
                case "WebTransportSendStream":
                case "WritableStream":
                  ec(a, Z);
              }
            if (void 0 === c)
              throw new L("This object cannot be transferred: " + a, Y);
            _(r, t, c);
          }
          return h;
        },
        ey = function (e) {
          S(e, function (e) {
            R
              ? en(e, { transfer: [e] })
              : f(e.transfer)
                ? e.transfer()
                : D
                  ? D(e)
                  : ec("ArrayBuffer", Z);
          });
        };
      n(
        { global: !0, enumerable: !0, sham: !R, forced: et },
        {
          structuredClone: function (e) {
            var r,
              t,
              a =
                A(arguments.length, 1) > 1 && !p(arguments[1])
                  ? b(arguments[1])
                  : void 0,
              n = a ? a.transfer : void 0;
            void 0 !== n && (t = ep(n, (r = new P())));
            var s = el(e, r);
            return t && ey(t), s;
          },
        },
      );
    },
  },
]);
//# sourceMappingURL=461034.cea6e3f32fb0c985.js.map
