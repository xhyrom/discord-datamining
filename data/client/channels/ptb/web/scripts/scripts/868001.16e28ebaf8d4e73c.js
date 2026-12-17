"use strict";
(this.webpackChunkdiscord_app = this.webpackChunkdiscord_app || []).push([
  [868001],
  {
    828027(r, t, o) {
      var e = o(667906),
        n = String,
        p = TypeError;
      r.exports = function (r) {
        if (e(r)) return r;
        throw new p("Can't set " + n(r) + " as a prototype");
      };
    },
    19167(r, t, o) {
      var e = o(410323),
        n = o(514575);
      r.exports = function (r, t, o) {
        try {
          return e(n(Object.getOwnPropertyDescriptor(r, t)[o]));
        } catch (r) {}
      };
    },
    667906(r, t, o) {
      var e = o(598349);
      r.exports = function (r) {
        return e(r) || null === r;
      };
    },
    458680(r, t, o) {
      var e = o(19167),
        n = o(598349),
        p = o(321727),
        c = o(828027);
      r.exports =
        Object.setPrototypeOf ||
        ("__proto__" in {}
          ? (function () {
              var r,
                t = !1,
                o = {};
              try {
                (r = e(Object.prototype, "__proto__", "set"))(o, []),
                  (t = o instanceof Array);
              } catch (r) {}
              return function (o, e) {
                return p(o), c(e), n(o) && (t ? r(o, e) : (o.__proto__ = e)), o;
              };
            })()
          : void 0);
    },
  },
]);
//# sourceMappingURL=868001.16e28ebaf8d4e73c.js.map
