(this.webpackChunkdiscord_app = this.webpackChunkdiscord_app || []).push([
  [650627],
  {
    85526(t, e) {
      "use strict";
      e.iI = function (t) {
        for (
          var e, n = t.length, s = n % 3, i = [], o = 0, a = n - s;
          o < a;
          o += 16383
        )
          i.push(
            (function (t, e, n) {
              for (var s, i = [], o = e; o < n; o += 3)
                (s =
                  ((t[o] << 16) & 0xff0000) +
                  ((t[o + 1] << 8) & 65280) +
                  (255 & t[o + 2])),
                  i.push(
                    r[(s >> 18) & 63] +
                      r[(s >> 12) & 63] +
                      r[(s >> 6) & 63] +
                      r[63 & s],
                  );
              return i.join("");
            })(t, o, o + 16383 > a ? a : o + 16383),
          );
        return (
          1 === s
            ? i.push(r[(e = t[n - 1]) >> 2] + r[(e << 4) & 63] + "==")
            : 2 === s &&
              i.push(
                r[(e = (t[n - 2] << 8) + t[n - 1]) >> 10] +
                  r[(e >> 4) & 63] +
                  r[(e << 2) & 63] +
                  "=",
              ),
          i.join("")
        );
      };
      for (
        var r = [],
          n = [],
          s =
            ("u" > typeof Uint8Array && Uint8Array,
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"),
          i = 0,
          o = s.length;
        i < o;
        ++i
      )
        (r[i] = s[i]), (n[s.charCodeAt(i)] = i);
      (n[45] = 62), (n[95] = 63);
    },
    41875(t, e, r) {
      "use strict";
      r.d(e, { tb: () => i });
      var n = r(273739),
        s = r(916784),
        i = (function () {
          function t(t) {
            if (0 == arguments.length)
              throw TypeError(
                "Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.",
              );
            if ("function" != typeof t)
              throw TypeError(
                "Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.",
              );
            n.J.connect(this, t);
          }
          return (
            (t.prototype.observe = function (t, e) {
              if (0 == arguments.length)
                throw TypeError(
                  "Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.",
                );
              if (!(0, s.vq)(t))
                throw TypeError(
                  "Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element",
                );
              n.J.observe(this, t, e);
            }),
            (t.prototype.unobserve = function (t) {
              if (0 == arguments.length)
                throw TypeError(
                  "Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.",
                );
              if (!(0, s.vq)(t))
                throw TypeError(
                  "Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element",
                );
              n.J.unobserve(this, t);
            }),
            (t.prototype.disconnect = function () {
              n.J.disconnect(this);
            }),
            (t.toString = function () {
              return "function ResizeObserver () { [polyfill code] }";
            }),
            t
          );
        })();
      r(522816), r(162563);
    },
    877413(t) {
      "use strict";
      t.exports = function (t) {
        return ((t = String(t || "")), n.test(t))
          ? "rtl"
          : s.test(t)
            ? "ltr"
            : "neutral";
      };
      var e = "\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC",
        r =
          "A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF",
        n = RegExp("^[^" + r + "]*[" + e + "]"),
        s = RegExp("^[^" + e + "]*[" + r + "]");
    },
    445199(t, e, r) {
      "use strict";
      var n = "u" > typeof Float32Array ? Float32Array : Array,
        s = Math.PI / 180;
      r.d(
        e,
        { tb: () => n },
        {
          DF: function (t) {
            return t * s;
          },
          p8: 1e-6,
        },
      );
    },
    205524(t, e, r) {
      "use strict";
      var n = r(445199);
      r.d(
        e,
        {},
        {
          B8: function (t, e) {
            var r = e[0],
              n = e[1],
              s = e[2],
              i = e[3],
              o = e[4],
              a = e[5],
              h = e[6],
              l = e[7],
              u = e[8],
              c = e[9],
              f = e[10],
              p = e[11],
              d = e[12],
              x = e[13],
              y = e[14],
              g = e[15],
              b = r * a - n * o,
              v = r * h - s * o,
              m = r * l - i * o,
              w = n * h - s * a,
              A = n * l - i * a,
              L = s * l - i * h,
              E = u * x - c * d,
              k = u * y - f * d,
              j = u * g - p * d,
              U = c * y - f * x,
              H = c * g - p * x,
              I = f * g - p * y,
              C = b * I - v * H + m * U + w * j - A * k + L * E;
            return C
              ? ((C = 1 / C),
                (t[0] = (a * I - h * H + l * U) * C),
                (t[1] = (s * H - n * I - i * U) * C),
                (t[2] = (x * L - y * A + g * w) * C),
                (t[3] = (f * A - c * L - p * w) * C),
                (t[4] = (h * j - o * I - l * k) * C),
                (t[5] = (r * I - s * j + i * k) * C),
                (t[6] = (y * m - d * L - g * v) * C),
                (t[7] = (u * L - f * m + p * v) * C),
                (t[8] = (o * H - a * j + l * E) * C),
                (t[9] = (n * j - r * H - i * E) * C),
                (t[10] = (d * A - x * m + g * b) * C),
                (t[11] = (c * m - u * A - p * b) * C),
                (t[12] = (a * k - o * U - h * E) * C),
                (t[13] = (r * U - n * k + s * E) * C),
                (t[14] = (x * v - d * w - y * b) * C),
                (t[15] = (u * w - c * v + f * b) * C),
                t)
              : null;
          },
          Z8: function (t, e, r) {
            var n = Math.sin(r),
              s = Math.cos(r),
              i = e[0],
              o = e[1],
              a = e[2],
              h = e[3],
              l = e[8],
              u = e[9],
              c = e[10],
              f = e[11];
            return (
              e !== t &&
                ((t[4] = e[4]),
                (t[5] = e[5]),
                (t[6] = e[6]),
                (t[7] = e[7]),
                (t[12] = e[12]),
                (t[13] = e[13]),
                (t[14] = e[14]),
                (t[15] = e[15])),
              (t[0] = i * s - l * n),
              (t[1] = o * s - u * n),
              (t[2] = a * s - c * n),
              (t[3] = h * s - f * n),
              (t[8] = i * n + l * s),
              (t[9] = o * n + u * s),
              (t[10] = a * n + c * s),
              (t[11] = h * n + f * s),
              t
            );
          },
          eL: function (t, e, r) {
            var n = Math.sin(r),
              s = Math.cos(r),
              i = e[4],
              o = e[5],
              a = e[6],
              h = e[7],
              l = e[8],
              u = e[9],
              c = e[10],
              f = e[11];
            return (
              e !== t &&
                ((t[0] = e[0]),
                (t[1] = e[1]),
                (t[2] = e[2]),
                (t[3] = e[3]),
                (t[12] = e[12]),
                (t[13] = e[13]),
                (t[14] = e[14]),
                (t[15] = e[15])),
              (t[4] = i * s + l * n),
              (t[5] = o * s + u * n),
              (t[6] = a * s + c * n),
              (t[7] = h * s + f * n),
              (t[8] = l * s - i * n),
              (t[9] = u * s - o * n),
              (t[10] = c * s - a * n),
              (t[11] = f * s - h * n),
              t
            );
          },
          fN: function (t, e, r, n, s) {
            var i = 1 / Math.tan(e / 2);
            if (
              ((t[0] = i / r),
              (t[1] = 0),
              (t[2] = 0),
              (t[3] = 0),
              (t[4] = 0),
              (t[5] = i),
              (t[6] = 0),
              (t[7] = 0),
              (t[8] = 0),
              (t[9] = 0),
              (t[11] = -1),
              (t[12] = 0),
              (t[13] = 0),
              (t[15] = 0),
              null != s && 1 / 0 !== s)
            ) {
              var o = 1 / (n - s);
              (t[10] = (s + n) * o), (t[14] = 2 * s * n * o);
            } else (t[10] = -1), (t[14] = -2 * n);
            return t;
          },
          lw: function (t, e, r) {
            var n = e[0],
              s = e[1],
              i = e[2],
              o = e[3],
              a = e[4],
              h = e[5],
              l = e[6],
              u = e[7],
              c = e[8],
              f = e[9],
              p = e[10],
              d = e[11],
              x = e[12],
              y = e[13],
              g = e[14],
              b = e[15],
              v = r[0],
              m = r[1],
              w = r[2],
              A = r[3];
            return (
              (t[0] = v * n + m * a + w * c + A * x),
              (t[1] = v * s + m * h + w * f + A * y),
              (t[2] = v * i + m * l + w * p + A * g),
              (t[3] = v * o + m * u + w * d + A * b),
              (v = r[4]),
              (m = r[5]),
              (w = r[6]),
              (A = r[7]),
              (t[4] = v * n + m * a + w * c + A * x),
              (t[5] = v * s + m * h + w * f + A * y),
              (t[6] = v * i + m * l + w * p + A * g),
              (t[7] = v * o + m * u + w * d + A * b),
              (v = r[8]),
              (m = r[9]),
              (w = r[10]),
              (A = r[11]),
              (t[8] = v * n + m * a + w * c + A * x),
              (t[9] = v * s + m * h + w * f + A * y),
              (t[10] = v * i + m * l + w * p + A * g),
              (t[11] = v * o + m * u + w * d + A * b),
              (v = r[12]),
              (m = r[13]),
              (w = r[14]),
              (A = r[15]),
              (t[12] = v * n + m * a + w * c + A * x),
              (t[13] = v * s + m * h + w * f + A * y),
              (t[14] = v * i + m * l + w * p + A * g),
              (t[15] = v * o + m * u + w * d + A * b),
              t
            );
          },
          mg: function (t, e) {
            if (t === e) {
              var r = e[1],
                n = e[2],
                s = e[3],
                i = e[6],
                o = e[7],
                a = e[11];
              (t[1] = e[4]),
                (t[2] = e[8]),
                (t[3] = e[12]),
                (t[4] = r),
                (t[6] = e[9]),
                (t[7] = e[13]),
                (t[8] = n),
                (t[9] = i),
                (t[11] = e[14]),
                (t[12] = s),
                (t[13] = o),
                (t[14] = a);
            } else
              (t[0] = e[0]),
                (t[1] = e[4]),
                (t[2] = e[8]),
                (t[3] = e[12]),
                (t[4] = e[1]),
                (t[5] = e[5]),
                (t[6] = e[9]),
                (t[7] = e[13]),
                (t[8] = e[2]),
                (t[9] = e[6]),
                (t[10] = e[10]),
                (t[11] = e[14]),
                (t[12] = e[3]),
                (t[13] = e[7]),
                (t[14] = e[11]),
                (t[15] = e[15]);
            return t;
          },
          t5: function (t, e, r, s) {
            var i,
              o,
              a,
              h,
              l,
              u,
              c,
              f,
              p,
              d,
              x = e[0],
              y = e[1],
              g = e[2],
              b = s[0],
              v = s[1],
              m = s[2],
              w = r[0],
              A = r[1],
              L = r[2];
            return Math.abs(x - w) < n.p8 &&
              Math.abs(y - A) < n.p8 &&
              Math.abs(g - L) < n.p8
              ? ((t[0] = 1),
                (t[1] = 0),
                (t[2] = 0),
                (t[3] = 0),
                (t[4] = 0),
                (t[5] = 1),
                (t[6] = 0),
                (t[7] = 0),
                (t[8] = 0),
                (t[9] = 0),
                (t[10] = 1),
                (t[11] = 0),
                (t[12] = 0),
                (t[13] = 0),
                (t[14] = 0),
                (t[15] = 1),
                t)
              : ((d =
                  1 /
                  Math.sqrt(
                    (c = x - w) * c + (f = y - A) * f + (p = g - L) * p,
                  )),
                (c *= d),
                (f *= d),
                (p *= d),
                (d = Math.sqrt(
                  (i = v * p - m * f) * i +
                    (o = m * c - b * p) * o +
                    (a = b * f - v * c) * a,
                ))
                  ? ((i *= d = 1 / d), (o *= d), (a *= d))
                  : ((i = 0), (o = 0), (a = 0)),
                (d = Math.sqrt(
                  (h = f * a - p * o) * h +
                    (l = p * i - c * a) * l +
                    (u = c * o - f * i) * u,
                ))
                  ? ((h *= d = 1 / d), (l *= d), (u *= d))
                  : ((h = 0), (l = 0), (u = 0)),
                (t[0] = i),
                (t[1] = h),
                (t[2] = c),
                (t[3] = 0),
                (t[4] = o),
                (t[5] = l),
                (t[6] = f),
                (t[7] = 0),
                (t[8] = a),
                (t[9] = u),
                (t[10] = p),
                (t[11] = 0),
                (t[12] = -(i * x + o * y + a * g)),
                (t[13] = -(h * x + l * y + u * g)),
                (t[14] = -(c * x + f * y + p * g)),
                (t[15] = 1),
                t);
          },
          vt: function () {
            var t = new n.tb(16);
            return (
              n.tb != Float32Array &&
                ((t[1] = 0),
                (t[2] = 0),
                (t[3] = 0),
                (t[4] = 0),
                (t[6] = 0),
                (t[7] = 0),
                (t[8] = 0),
                (t[9] = 0),
                (t[11] = 0),
                (t[12] = 0),
                (t[13] = 0),
                (t[14] = 0)),
              (t[0] = 1),
              (t[5] = 1),
              (t[10] = 1),
              (t[15] = 1),
              t
            );
          },
        },
      );
    },
    635377(t, e, r) {
      t.exports = u;
      var n,
        s = r(416228),
        i = r(41835),
        o = r(971882),
        a = {};
      function h(t, e, r) {
        var s;
        return (a[e] ? (s = a[e]) : ((s = n(e)), (a[e] = s)),
        2 == arguments.length)
          ? t[s]
          : ((t[s] = r), r);
      }
      function l() {
        return 1;
      }
      function u(t) {
        if (!(this instanceof u)) return new u(t);
        "number" == typeof t && (t = { max: t }), t || (t = {});
        var e = h(this, "max", t.max);
        (!e || "number" != typeof e || e <= 0) && h(this, "max", 1 / 0);
        var r = t.length || l;
        "function" != typeof r && (r = l),
          h(this, "lengthCalculator", r),
          h(this, "allowStale", t.stale || !1),
          h(this, "maxAge", t.maxAge || 0),
          h(this, "dispose", t.dispose),
          this.reset();
      }
      function c(t, e, r, n) {
        var s = r.value;
        p(t, s) && (x(t, r), h(t, "allowStale") || (s = void 0)),
          s && e.call(n, s.value, s.key, t);
      }
      function f(t, e, r) {
        var n = h(t, "cache").get(e);
        if (n) {
          var s = n.value;
          p(t, s)
            ? (x(t, n), h(t, "allowStale") || (s = void 0))
            : r && h(t, "lruList").unshiftNode(n),
            s && (s = s.value);
        }
        return s;
      }
      function p(t, e) {
        if (!e || (!e.maxAge && !h(t, "maxAge"))) return !1;
        var r = Date.now() - e.now;
        return e.maxAge ? r > e.maxAge : h(t, "maxAge") && r > h(t, "maxAge");
      }
      function d(t) {
        if (h(t, "length") > h(t, "max"))
          for (
            var e = h(t, "lruList").tail;
            h(t, "length") > h(t, "max") && null !== e;

          ) {
            var r = e.prev;
            x(t, e), (e = r);
          }
      }
      function x(t, e) {
        if (e) {
          var r = e.value;
          h(t, "dispose") && h(t, "dispose").call(this, r.key, r.value),
            h(t, "length", h(t, "length") - r.length),
            h(t, "cache").delete(r.key),
            h(t, "lruList").removeNode(e);
        }
      }
      function y(t, e, r, n, s) {
        (this.key = t),
          (this.value = e),
          (this.length = r),
          (this.now = n),
          (this.maxAge = s || 0);
      }
      (n =
        "function" == typeof Symbol
          ? function (t) {
              return Symbol.for(t);
            }
          : function (t) {
              return "_" + t;
            }),
        Object.defineProperty(u.prototype, "max", {
          set: function (t) {
            (!t || "number" != typeof t || t <= 0) && (t = 1 / 0),
              h(this, "max", t),
              d(this);
          },
          get: function () {
            return h(this, "max");
          },
          enumerable: !0,
        }),
        Object.defineProperty(u.prototype, "allowStale", {
          set: function (t) {
            h(this, "allowStale", !!t);
          },
          get: function () {
            return h(this, "allowStale");
          },
          enumerable: !0,
        }),
        Object.defineProperty(u.prototype, "maxAge", {
          set: function (t) {
            (!t || "number" != typeof t || t < 0) && (t = 0),
              h(this, "maxAge", t),
              d(this);
          },
          get: function () {
            return h(this, "maxAge");
          },
          enumerable: !0,
        }),
        Object.defineProperty(u.prototype, "lengthCalculator", {
          set: function (t) {
            "function" != typeof t && (t = l),
              t !== h(this, "lengthCalculator") &&
                (h(this, "lengthCalculator", t),
                h(this, "length", 0),
                h(this, "lruList").forEach(function (t) {
                  (t.length = h(this, "lengthCalculator").call(
                    this,
                    t.value,
                    t.key,
                  )),
                    h(this, "length", h(this, "length") + t.length);
                }, this)),
              d(this);
          },
          get: function () {
            return h(this, "lengthCalculator");
          },
          enumerable: !0,
        }),
        Object.defineProperty(u.prototype, "length", {
          get: function () {
            return h(this, "length");
          },
          enumerable: !0,
        }),
        Object.defineProperty(u.prototype, "itemCount", {
          get: function () {
            return h(this, "lruList").length;
          },
          enumerable: !0,
        }),
        (u.prototype.rforEach = function (t, e) {
          e = e || this;
          for (var r = h(this, "lruList").tail; null !== r; ) {
            var n = r.prev;
            c(this, t, r, e), (r = n);
          }
        }),
        (u.prototype.forEach = function (t, e) {
          e = e || this;
          for (var r = h(this, "lruList").head; null !== r; ) {
            var n = r.next;
            c(this, t, r, e), (r = n);
          }
        }),
        (u.prototype.keys = function () {
          return h(this, "lruList")
            .toArray()
            .map(function (t) {
              return t.key;
            }, this);
        }),
        (u.prototype.values = function () {
          return h(this, "lruList")
            .toArray()
            .map(function (t) {
              return t.value;
            }, this);
        }),
        (u.prototype.reset = function () {
          h(this, "dispose") &&
            h(this, "lruList") &&
            h(this, "lruList").length &&
            h(this, "lruList").forEach(function (t) {
              h(this, "dispose").call(this, t.key, t.value);
            }, this),
            h(this, "cache", new s()),
            h(this, "lruList", new o()),
            h(this, "length", 0);
        }),
        (u.prototype.dump = function () {
          return h(this, "lruList")
            .map(function (t) {
              if (!p(this, t))
                return { k: t.key, v: t.value, e: t.now + (t.maxAge || 0) };
            }, this)
            .toArray()
            .filter(function (t) {
              return t;
            });
        }),
        (u.prototype.dumpLru = function () {
          return h(this, "lruList");
        }),
        (u.prototype.inspect = function (t, e) {
          var r = "LRUCache {",
            n = !1;
          h(this, "allowStale") && ((r += "\n  allowStale: true"), (n = !0));
          var s = h(this, "max");
          s &&
            1 / 0 !== s &&
            (n && (r += ","), (r += "\n  max: " + i.inspect(s, e)), (n = !0));
          var o = h(this, "maxAge");
          o &&
            (n && (r += ","),
            (r += "\n  maxAge: " + i.inspect(o, e)),
            (n = !0));
          var a = h(this, "lengthCalculator");
          a &&
            a !== l &&
            (n && (r += ","),
            (r += "\n  length: " + i.inspect(h(this, "length"), e)),
            (n = !0));
          var u = !1;
          return (
            h(this, "lruList").forEach(function (t) {
              u ? (r += ",\n  ") : (n && (r += ",\n"), (u = !0), (r += "\n  "));
              var s = i.inspect(t.key).split("\n").join("\n  "),
                h = { value: t.value };
              t.maxAge !== o && (h.maxAge = t.maxAge),
                a !== l && (h.length = t.length),
                p(this, t) && (h.stale = !0),
                (h = i.inspect(h, e).split("\n").join("\n  ")),
                (r += s + " => " + h);
            }),
            (u || n) && (r += "\n"),
            (r += "}")
          );
        }),
        (u.prototype.set = function (t, e, r) {
          var n = (r = r || h(this, "maxAge")) ? Date.now() : 0,
            s = h(this, "lengthCalculator").call(this, e, t);
          if (h(this, "cache").has(t)) {
            if (s > h(this, "max")) return x(this, h(this, "cache").get(t)), !1;
            var i = h(this, "cache").get(t).value;
            return (
              h(this, "dispose") && h(this, "dispose").call(this, t, i.value),
              (i.now = n),
              (i.maxAge = r),
              (i.value = e),
              h(this, "length", h(this, "length") + (s - i.length)),
              (i.length = s),
              this.get(t),
              d(this),
              !0
            );
          }
          var o = new y(t, e, s, n, r);
          return o.length > h(this, "max")
            ? (h(this, "dispose") && h(this, "dispose").call(this, t, e), !1)
            : (h(this, "length", h(this, "length") + o.length),
              h(this, "lruList").unshift(o),
              h(this, "cache").set(t, h(this, "lruList").head),
              d(this),
              !0);
        }),
        (u.prototype.has = function (t) {
          return !(
            !h(this, "cache").has(t) || p(this, h(this, "cache").get(t).value)
          );
        }),
        (u.prototype.get = function (t) {
          return f(this, t, !0);
        }),
        (u.prototype.peek = function (t) {
          return f(this, t, !1);
        }),
        (u.prototype.pop = function () {
          var t = h(this, "lruList").tail;
          return t ? (x(this, t), t.value) : null;
        }),
        (u.prototype.del = function (t) {
          x(this, h(this, "cache").get(t));
        }),
        (u.prototype.load = function (t) {
          this.reset();
          for (var e = Date.now(), r = t.length - 1; r >= 0; r--) {
            var n = t[r],
              s = n.e || 0;
            if (0 === s) this.set(n.k, n.v);
            else {
              var i = s - e;
              i > 0 && this.set(n.k, n.v, i);
            }
          }
        }),
        (u.prototype.prune = function () {
          var t = this;
          h(this, "cache").forEach(function (e, r) {
            f(t, r, !1);
          });
        });
    },
    292442(t, e, r) {
      "use strict";
      var n = r(582128);
      let s = (0, n.createContext)(null),
        i = { didCatch: !1, error: null };
      class o extends n.Component {
        constructor(t) {
          super(t),
            (this.resetErrorBoundary = this.resetErrorBoundary.bind(this)),
            (this.state = i);
        }
        static getDerivedStateFromError(t) {
          return { didCatch: !0, error: t };
        }
        resetErrorBoundary() {
          let { error: t } = this.state;
          if (null !== t) {
            for (
              var e, r, n = arguments.length, s = Array(n), o = 0;
              o < n;
              o++
            )
              s[o] = arguments[o];
            null == (e = (r = this.props).onReset) ||
              e.call(r, { args: s, reason: "imperative-api" }),
              this.setState(i);
          }
        }
        componentDidCatch(t, e) {
          var r, n;
          null == (r = (n = this.props).onError) || r.call(n, t, e);
        }
        componentDidUpdate(t, e) {
          let { didCatch: r } = this.state,
            { resetKeys: n } = this.props;
          if (
            r &&
            null !== e.error &&
            (function () {
              let t =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : [],
                e =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : [];
              return (
                t.length !== e.length || t.some((t, r) => !Object.is(t, e[r]))
              );
            })(t.resetKeys, n)
          ) {
            var s, o;
            null == (s = (o = this.props).onReset) ||
              s.call(o, { next: n, prev: t.resetKeys, reason: "keys" }),
              this.setState(i);
          }
        }
        render() {
          let {
              children: t,
              fallbackRender: e,
              FallbackComponent: r,
              fallback: i,
            } = this.props,
            { didCatch: o, error: a } = this.state,
            h = t;
          if (o) {
            let t = { error: a, resetErrorBoundary: this.resetErrorBoundary };
            if ("function" == typeof e) h = e(t);
            else if (r) h = (0, n.createElement)(r, t);
            else if (void 0 !== i) h = i;
            else throw a;
          }
          return (0, n.createElement)(
            s.Provider,
            {
              value: {
                didCatch: o,
                error: a,
                resetErrorBoundary: this.resetErrorBoundary,
              },
            },
            h,
          );
        }
      }
      r.d(e, {}, { tH: o });
    },
    566813(t, e, r) {
      "use strict";
      var n;
      let s, i;
      function o(t) {
        if (!Number.isSafeInteger(t) || t < 0)
          throw Error(`positive integer expected, not ${t}`);
      }
      function a(t, ...e) {
        if (
          !(
            t instanceof Uint8Array ||
            (null != t &&
              "object" == typeof t &&
              "Uint8Array" === t.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (e.length > 0 && !e.includes(t.length))
          throw Error(
            `Uint8Array expected of length ${e}, not of length=${t.length}`,
          );
      }
      function h(t) {
        if ("function" != typeof t || "function" != typeof t.create)
          throw Error("Hash should be wrapped by utils.wrapConstructor");
        o(t.outputLen), o(t.blockLen);
      }
      function l(t, e = !0) {
        if (t.destroyed) throw Error("Hash instance has been destroyed");
        if (e && t.finished)
          throw Error("Hash#digest() has already been called");
      }
      r.d(e, { Q: () => D });
      let u = (t) =>
          new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4)),
        c = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength),
        f = (t, e) => (t << (32 - e)) | (t >>> e),
        p = (t, e) => (t << e) | ((t >>> (32 - e)) >>> 0),
        d = 68 === new Uint8Array(new Uint32Array([0x11223344]).buffer)[0],
        x = (t) =>
          ((t << 24) & 0xff000000) |
          ((t << 8) & 0xff0000) |
          ((t >>> 8) & 65280) |
          ((t >>> 24) & 255);
      function y(t) {
        for (let e = 0; e < t.length; e++) t[e] = x(t[e]);
      }
      let g = async () => {};
      async function b(t, e, r) {
        let n = Date.now();
        for (let s = 0; s < t; s++) {
          r(s);
          let t = Date.now() - n;
          (t >= 0 && t < e) || (await g(), (n += t));
        }
      }
      function v(t) {
        return (
          "string" == typeof t &&
            (t = (function (t) {
              if ("string" != typeof t)
                throw Error(`utf8ToBytes expected string, got ${typeof t}`);
              return new Uint8Array(new TextEncoder().encode(t));
            })(t)),
          a(t),
          t
        );
      }
      class m {
        clone() {
          return this._cloneInto();
        }
      }
      let w = {}.toString;
      function A(t, e) {
        if (void 0 !== e && "[object Object]" !== w.call(e))
          throw Error("Options should be object or undefined");
        return Object.assign(t, e);
      }
      let L = (t, e, r) => (t & e) ^ (~t & r),
        E = (t, e, r) => (t & e) ^ (t & r) ^ (e & r);
      class k extends m {
        constructor(t, e, r, n) {
          super(),
            (this.blockLen = t),
            (this.outputLen = e),
            (this.padOffset = r),
            (this.isLE = n),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.buffer = new Uint8Array(t)),
            (this.view = c(this.buffer));
        }
        update(t) {
          l(this);
          let { view: e, buffer: r, blockLen: n } = this,
            s = (t = v(t)).length;
          for (let i = 0; i < s; ) {
            let o = Math.min(n - this.pos, s - i);
            if (o === n) {
              let e = c(t);
              for (; n <= s - i; i += n) this.process(e, i);
              continue;
            }
            r.set(t.subarray(i, i + o), this.pos),
              (this.pos += o),
              (i += o),
              this.pos === n && (this.process(e, 0), (this.pos = 0));
          }
          return (this.length += t.length), this.roundClean(), this;
        }
        digestInto(t) {
          l(this);
          a(t);
          let e = this.outputLen;
          if (t.length < e)
            throw Error(
              `digestInto() expects output buffer of length at least ${e}`,
            );
          this.finished = !0;
          let { buffer: r, view: n, blockLen: s, isLE: i } = this,
            { pos: o } = this;
          (r[o++] = 128),
            this.buffer.subarray(o).fill(0),
            this.padOffset > s - o && (this.process(n, 0), (o = 0));
          for (let t = o; t < s; t++) r[t] = 0;
          !(function (t, e, r, n) {
            if ("function" == typeof t.setBigUint64)
              return t.setBigUint64(e, r, n);
            let s = BigInt(32),
              i = BigInt(0xffffffff),
              o = Number((r >> s) & i),
              a = Number(r & i),
              h = 4 * !!n,
              l = 4 * !n;
            t.setUint32(e + h, o, n), t.setUint32(e + l, a, n);
          })(n, s - 8, BigInt(8 * this.length), i),
            this.process(n, 0);
          let h = c(t),
            u = this.outputLen;
          if (u % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
          let f = u / 4,
            p = this.get();
          if (f > p.length) throw Error("_sha2: outputLen bigger than state");
          for (let t = 0; t < f; t++) h.setUint32(4 * t, p[t], i);
        }
        digest() {
          let { buffer: t, outputLen: e } = this;
          this.digestInto(t);
          let r = t.slice(0, e);
          return this.destroy(), r;
        }
        _cloneInto(t) {
          t || (t = new this.constructor()), t.set(...this.get());
          let {
            blockLen: e,
            buffer: r,
            length: n,
            finished: s,
            destroyed: i,
            pos: o,
          } = this;
          return (
            (t.length = n),
            (t.pos = o),
            (t.finished = s),
            (t.destroyed = i),
            n % e && t.buffer.set(r),
            t
          );
        }
      }
      let j = new Uint32Array([
          0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
          0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
          0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
          0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f,
          0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d,
          0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967,
          0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354,
          0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
          0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585,
          0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
          0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee,
          0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb,
          0xbef9a3f7, 0xc67178f2,
        ]),
        U = new Uint32Array([
          0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f,
          0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
        ]),
        H = new Uint32Array(64);
      class I extends k {
        constructor() {
          super(64, 32, 8, !1),
            (this.A = 0 | U[0]),
            (this.B = 0 | U[1]),
            (this.C = 0 | U[2]),
            (this.D = 0 | U[3]),
            (this.E = 0 | U[4]),
            (this.F = 0 | U[5]),
            (this.G = 0 | U[6]),
            (this.H = 0 | U[7]);
        }
        get() {
          let { A: t, B: e, C: r, D: n, E: s, F: i, G: o, H: a } = this;
          return [t, e, r, n, s, i, o, a];
        }
        set(t, e, r, n, s, i, o, a) {
          (this.A = 0 | t),
            (this.B = 0 | e),
            (this.C = 0 | r),
            (this.D = 0 | n),
            (this.E = 0 | s),
            (this.F = 0 | i),
            (this.G = 0 | o),
            (this.H = 0 | a);
        }
        process(t, e) {
          for (let r = 0; r < 16; r++, e += 4) H[r] = t.getUint32(e, !1);
          for (let t = 16; t < 64; t++) {
            let e = H[t - 15],
              r = H[t - 2],
              n = f(e, 7) ^ f(e, 18) ^ (e >>> 3),
              s = f(r, 17) ^ f(r, 19) ^ (r >>> 10);
            H[t] = (s + H[t - 7] + n + H[t - 16]) | 0;
          }
          let { A: r, B: n, C: s, D: i, E: o, F: a, G: h, H: l } = this;
          for (let t = 0; t < 64; t++) {
            let e =
                (l +
                  (f(o, 6) ^ f(o, 11) ^ f(o, 25)) +
                  L(o, a, h) +
                  j[t] +
                  H[t]) |
                0,
              u = ((f(r, 2) ^ f(r, 13) ^ f(r, 22)) + E(r, n, s)) | 0;
            (l = h),
              (h = a),
              (a = o),
              (o = (i + e) | 0),
              (i = s),
              (s = n),
              (n = r),
              (r = (e + u) | 0);
          }
          (r = (r + this.A) | 0),
            (n = (n + this.B) | 0),
            (s = (s + this.C) | 0),
            (i = (i + this.D) | 0),
            (o = (o + this.E) | 0),
            (a = (a + this.F) | 0),
            (h = (h + this.G) | 0),
            (l = (l + this.H) | 0),
            this.set(r, n, s, i, o, a, h, l);
        }
        roundClean() {
          H.fill(0);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
        }
      }
      let C =
        ((n = () => new I()),
        ((s = (t) => n().update(v(t)).digest()).outputLen = (i =
          n()).outputLen),
        (s.blockLen = i.blockLen),
        (s.create = () => n()),
        s);
      class O extends m {
        constructor(t, e) {
          super(), (this.finished = !1), (this.destroyed = !1), h(t);
          let r = v(e);
          if (
            ((this.iHash = t.create()), "function" != typeof this.iHash.update)
          )
            throw Error("Expected instance of class which extends utils.Hash");
          (this.blockLen = this.iHash.blockLen),
            (this.outputLen = this.iHash.outputLen);
          let n = this.blockLen,
            s = new Uint8Array(n);
          s.set(r.length > n ? t.create().update(r).digest() : r);
          for (let t = 0; t < s.length; t++) s[t] ^= 54;
          this.iHash.update(s), (this.oHash = t.create());
          for (let t = 0; t < s.length; t++) s[t] ^= 106;
          this.oHash.update(s), s.fill(0);
        }
        update(t) {
          return l(this), this.iHash.update(t), this;
        }
        digestInto(t) {
          l(this),
            a(t, this.outputLen),
            (this.finished = !0),
            this.iHash.digestInto(t),
            this.oHash.update(t),
            this.oHash.digestInto(t),
            this.destroy();
        }
        digest() {
          let t = new Uint8Array(this.oHash.outputLen);
          return this.digestInto(t), t;
        }
        _cloneInto(t) {
          t || (t = Object.create(Object.getPrototypeOf(this), {}));
          let {
            oHash: e,
            iHash: r,
            finished: n,
            destroyed: s,
            blockLen: i,
            outputLen: o,
          } = this;
          return (
            (t.finished = n),
            (t.destroyed = s),
            (t.blockLen = i),
            (t.outputLen = o),
            (t.oHash = e._cloneInto(t.oHash)),
            (t.iHash = r._cloneInto(t.iHash)),
            t
          );
        }
        destroy() {
          (this.destroyed = !0), this.oHash.destroy(), this.iHash.destroy();
        }
      }
      let S = (t, e, r) => new O(t, e).update(r).digest();
      function B(t, e, r, n) {
        var s;
        let i,
          {
            c: a,
            dkLen: l,
            DK: u,
            PRF: f,
            PRFSalt: p,
          } = (function (t, e, r, n) {
            h(t);
            let {
              c: s,
              dkLen: i,
              asyncTick: a,
            } = A({ dkLen: 32, asyncTick: 10 }, n);
            if ((o(s), o(i), o(a), s < 1))
              throw Error("PBKDF2: iterations (c) should be >= 1");
            let l = v(e),
              u = v(r),
              c = new Uint8Array(i),
              f = S.create(t, l),
              p = f._cloneInto().update(u);
            return { c: s, dkLen: i, asyncTick: a, DK: c, PRF: f, PRFSalt: p };
          })(t, e, r, n),
          d = new Uint8Array(4),
          x = c(d),
          y = new Uint8Array(f.outputLen);
        for (let t = 1, e = 0; e < l; t++, e += f.outputLen) {
          let r = u.subarray(e, e + f.outputLen);
          x.setInt32(0, t, !1),
            (i = p._cloneInto(i)).update(d).digestInto(y),
            r.set(y.subarray(0, r.length));
          for (let t = 1; t < a; t++) {
            f._cloneInto(i).update(y).digestInto(y);
            for (let t = 0; t < r.length; t++) r[t] ^= y[t];
          }
        }
        return (
          (s = i), f.destroy(), p.destroy(), s && s.destroy(), y.fill(0), u
        );
      }
      function F(t, e, r, n, s, i) {
        let o = t[e++] ^ r[n++],
          a = t[e++] ^ r[n++],
          h = t[e++] ^ r[n++],
          l = t[e++] ^ r[n++],
          u = t[e++] ^ r[n++],
          c = t[e++] ^ r[n++],
          f = t[e++] ^ r[n++],
          d = t[e++] ^ r[n++],
          x = t[e++] ^ r[n++],
          y = t[e++] ^ r[n++],
          g = t[e++] ^ r[n++],
          b = t[e++] ^ r[n++],
          v = t[e++] ^ r[n++],
          m = t[e++] ^ r[n++],
          w = t[e++] ^ r[n++],
          A = t[e++] ^ r[n++],
          L = o,
          E = a,
          k = h,
          j = l,
          U = u,
          H = c,
          I = f,
          C = d,
          O = x,
          S = y,
          B = g,
          F = b,
          M = v,
          D = m,
          _ = w,
          R = A;
        for (let t = 0; t < 8; t += 2)
          (U ^= p((L + M) | 0, 7)),
            (O ^= p((U + L) | 0, 9)),
            (M ^= p((O + U) | 0, 13)),
            (L ^= p((M + O) | 0, 18)),
            (S ^= p((H + E) | 0, 7)),
            (D ^= p((S + H) | 0, 9)),
            (E ^= p((D + S) | 0, 13)),
            (H ^= p((E + D) | 0, 18)),
            (_ ^= p((B + I) | 0, 7)),
            (k ^= p((_ + B) | 0, 9)),
            (I ^= p((k + _) | 0, 13)),
            (B ^= p((I + k) | 0, 18)),
            (j ^= p((R + F) | 0, 7)),
            (C ^= p((j + R) | 0, 9)),
            (F ^= p((C + j) | 0, 13)),
            (R ^= p((F + C) | 0, 18)),
            (E ^= p((L + j) | 0, 7)),
            (k ^= p((E + L) | 0, 9)),
            (j ^= p((k + E) | 0, 13)),
            (L ^= p((j + k) | 0, 18)),
            (I ^= p((H + U) | 0, 7)),
            (C ^= p((I + H) | 0, 9)),
            (U ^= p((C + I) | 0, 13)),
            (H ^= p((U + C) | 0, 18)),
            (F ^= p((B + S) | 0, 7)),
            (O ^= p((F + B) | 0, 9)),
            (S ^= p((O + F) | 0, 13)),
            (B ^= p((S + O) | 0, 18)),
            (M ^= p((R + _) | 0, 7)),
            (D ^= p((M + R) | 0, 9)),
            (_ ^= p((D + M) | 0, 13)),
            (R ^= p((_ + D) | 0, 18));
        (s[i++] = (o + L) | 0),
          (s[i++] = (a + E) | 0),
          (s[i++] = (h + k) | 0),
          (s[i++] = (l + j) | 0),
          (s[i++] = (u + U) | 0),
          (s[i++] = (c + H) | 0),
          (s[i++] = (f + I) | 0),
          (s[i++] = (d + C) | 0),
          (s[i++] = (x + O) | 0),
          (s[i++] = (y + S) | 0),
          (s[i++] = (g + B) | 0),
          (s[i++] = (b + F) | 0),
          (s[i++] = (v + M) | 0),
          (s[i++] = (m + D) | 0),
          (s[i++] = (w + _) | 0),
          (s[i++] = (A + R) | 0);
      }
      function M(t, e, r, n, s) {
        let i = n + 0,
          o = n + 16 * s;
        for (let n = 0; n < 16; n++) r[o + n] = t[e + (2 * s - 1) * 16 + n];
        for (let n = 0; n < s; n++, i += 16, e += 16)
          F(r, o, t, e, r, i), n > 0 && (o += 16), F(r, i, t, (e += 16), r, o);
      }
      async function D(t, e, r) {
        let n,
          {
            N: s,
            r: i,
            p: a,
            dkLen: h,
            blockSize32: l,
            V: c,
            B32: f,
            B: p,
            tmp: x,
            blockMixCb: g,
            asyncTick: v,
          } = (function (t, e, r) {
            let {
              N: n,
              r: s,
              p: i,
              dkLen: a,
              asyncTick: h,
              maxmem: l,
              onProgress: c,
            } = A({ dkLen: 32, asyncTick: 10, maxmem: 0x40000400 }, r);
            if (
              (o(n),
              o(s),
              o(i),
              o(a),
              o(h),
              o(l),
              void 0 !== c && "function" != typeof c)
            )
              throw Error("progressCb should be function");
            let f = 128 * s,
              p = f / 4;
            if (n <= 1 || (n & (n - 1)) != 0 || n > 0x100000000)
              throw Error(
                "Scrypt: N must be larger than 1, a power of 2, and less than 2^32",
              );
            if (i < 0 || i > 0x1fffffffe0 / f)
              throw Error(
                "Scrypt: p must be a positive integer less than or equal to ((2^32 - 1) * 32) / (128 * r)",
              );
            if (a < 0 || a > 0x1fffffffe0)
              throw Error(
                "Scrypt: dkLen should be positive integer less than or equal to (2^32 - 1) * 32",
              );
            let d = f * (n + i);
            if (d > l)
              throw Error(
                `Scrypt: parameters too large, ${d} (128 * r * (N + p)) > ${l} (maxmem)`,
              );
            let x = B(C, t, e, { c: 1, dkLen: f * i }),
              y = u(x),
              g = u(new Uint8Array(f * n)),
              b = u(new Uint8Array(f)),
              v = () => {};
            if (c) {
              let t = 2 * n * i,
                e = Math.max(Math.floor(t / 1e4), 1),
                r = 0;
              v = () => {
                r++, c && (!(r % e) || r === t) && c(r / t);
              };
            }
            return {
              N: n,
              r: s,
              p: i,
              dkLen: a,
              blockSize32: p,
              V: g,
              B32: y,
              B: x,
              tmp: b,
              blockMixCb: v,
              asyncTick: h,
            };
          })(t, e, r);
        d || y(f);
        for (let t = 0; t < a; t++) {
          let e = l * t;
          for (let t = 0; t < l; t++) c[t] = f[e + t];
          let r = 0;
          await b(s - 1, v, () => {
            M(c, r, c, (r += l), i), g();
          }),
            M(c, (s - 1) * l, f, e, i),
            g(),
            await b(s, v, () => {
              let t = f[e + l - 16] % s;
              for (let r = 0; r < l; r++) x[r] = f[e + r] ^ c[t * l + r];
              M(x, 0, f, e, i), g();
            });
        }
        return (
          d || y(f),
          (n = B(C, t, p, { c: 1, dkLen: h })),
          p.fill(0),
          c.fill(0),
          x.fill(0),
          n
        );
      }
      S.create = (t, e) => new O(t, e);
    },
    596055(t, e, r) {
      "use strict";
      var n = r(477900);
      function s(t, e) {
        if (null == t)
          throw Error(
            `Attempted to render "${e}" but no renderer was provided`,
          );
      }
      function i({ node: t, renderers: e, ...r }) {
        let a = e[t.type];
        if ((s(a, t.type), Array.isArray(t.value)))
          return (0, n.jsx)(a, {
            node: t,
            ...r,
            children: (0, n.jsx)(o, { nodes: t.value, renderers: e }),
          });
        switch (t.type) {
          case "mention":
          case "timestamp":
          case "emoji":
          case "code_block":
            return (0, n.jsx)(a, { node: t, ...t.value, ...r });
          case "link": {
            let { text: s, url: i } = t.value;
            return (0, n.jsx)(a, {
              node: t,
              ...t.value,
              ...r,
              children: s ? (0, n.jsx)(o, { nodes: s, renderers: e }) : i,
            });
          }
          case "text":
          case "code":
            return (0, n.jsx)(a, { node: t, ...r, children: t.value });
          case "heading":
            return (0, n.jsx)(a, {
              node: t,
              level: t.value.level,
              ...r,
              children: (0, n.jsx)(o, { nodes: t.value.content, renderers: e }),
            });
          case "spoiler":
            return (0, n.jsx)(a, {
              node: t,
              id: t.value.id,
              ...r,
              children: (0, n.jsx)(o, { nodes: t.value.content, renderers: e }),
            });
          case "list": {
            let i = e.listItem;
            return (
              s(i, "listItem"),
              (0, n.jsx)(a, {
                node: t,
                ...t.value,
                ...r,
                children: t.value.items.map((r, s) =>
                  (0, n.jsx)(
                    i,
                    {
                      node: r,
                      siblings: t.value.items,
                      index: s,
                      children: (0, n.jsx)(o, {
                        nodes: r.content,
                        renderers: e,
                      }),
                    },
                    s,
                  ),
                ),
              })
            );
          }
          case "empty":
            return (0, n.jsx)(a, { ...r });
          case "subtext":
            return (0, n.jsx)(a, {
              node: t,
              ...r,
              children: (0, n.jsx)(o, { nodes: t.value.content, renderers: e }),
            });
          default:
            throw TypeError(`Unknown node type "${t.type}"`);
        }
      }
      function o({ nodes: t, renderers: e }) {
        return (0, n.jsx)(n.Fragment, {
          children: t.map((r, s) =>
            (0, n.jsx)(i, { node: r, renderers: e, siblings: t, index: s }, s),
          ),
        });
      }
      r.d(e, {}, { $: o });
    },
  },
]);
//# sourceMappingURL=650627.82c14793d78cd47f.js.map
