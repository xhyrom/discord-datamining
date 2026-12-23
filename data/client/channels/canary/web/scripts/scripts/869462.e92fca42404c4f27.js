(this.webpackChunkdiscord_app = this.webpackChunkdiscord_app || []).push([
  [869462],
  {
    395445(e, t, r) {
      var n = r(271434);
      (e.exports = function e(t, r, i) {
        if (
          (n(r) || ((i = r || i), (r = [])), (i = i || {}), t instanceof RegExp)
        ) {
          var p,
            a,
            l = r,
            s = t.source.match(/\((?!\?)/g);
          if (s)
            for (var f = 0; f < s.length; f++)
              l.push({
                name: f,
                prefix: null,
                delimiter: null,
                optional: !1,
                repeat: !1,
                partial: !1,
                asterisk: !1,
                pattern: null,
              });
          return (t.keys = l), t;
        }
        if (n(t)) {
          for (var h, g = r, d = i, x = [], v = 0; v < t.length; v++)
            x.push(e(t[v], g, d).source);
          return ((h = RegExp("(?:" + x.join("|") + ")", u(d))).keys = g), h;
        }
        return (p = r), c(o(t, (a = i)), p, a);
      }),
        (e.exports.parse = o),
        (e.exports.compile = function (e, t) {
          return a(o(e, t), t);
        }),
        (e.exports.tokensToFunction = a),
        (e.exports.tokensToRegExp = c);
      var i = RegExp(
        "(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))",
        "g",
      );
      function o(e, t) {
        for (
          var r, n = [], o = 0, p = 0, a = "", u = (t && t.delimiter) || "/";
          null != (r = i.exec(e));

        ) {
          var c,
            s,
            f = r[0],
            h = r[1],
            g = r.index;
          if (((a += e.slice(p, g)), (p = g + f.length), h)) {
            a += h[1];
            continue;
          }
          var d = e[p],
            x = r[2],
            v = r[3],
            m = r[4],
            y = r[5],
            E = r[6],
            k = r[7];
          a && (n.push(a), (a = ""));
          var b = null != x && null != d && d !== x,
            R = "+" === E || "*" === E,
            w = "?" === E || "*" === E,
            $ = x || u,
            C = m || y,
            T =
              x || ("string" == typeof n[n.length - 1] ? n[n.length - 1] : "");
          n.push({
            name: v || o++,
            prefix: x || "",
            delimiter: $,
            optional: w,
            repeat: R,
            partial: b,
            asterisk: !!k,
            pattern: C
              ? C.replace(/([=!:$\/()])/g, "\\$1")
              : k
                ? ".*"
                : ((c = $),
                  !(s = T) || s.indexOf(c) > -1
                    ? "[^" + l(c) + "]+?"
                    : l(s) + "|(?:(?!" + l(s) + ")[^" + l(c) + "])+?"),
          });
        }
        return p < e.length && (a += e.substr(p)), a && n.push(a), n;
      }
      function p(e) {
        return encodeURI(e).replace(/[\/?#]/g, function (e) {
          return "%" + e.charCodeAt(0).toString(16).toUpperCase();
        });
      }
      function a(e, t) {
        for (var r = Array(e.length), i = 0; i < e.length; i++)
          "object" == typeof e[i] &&
            (r[i] = RegExp("^(?:" + e[i].pattern + ")$", u(t)));
        return function (t, i) {
          for (
            var o = "",
              a = t || {},
              l = (i || {}).pretty ? p : encodeURIComponent,
              u = 0;
            u < e.length;
            u++
          ) {
            var c,
              s = e[u];
            if ("string" == typeof s) {
              o += s;
              continue;
            }
            var f = a[s.name];
            if (null == f)
              if (s.optional) {
                s.partial && (o += s.prefix);
                continue;
              } else throw TypeError('Expected "' + s.name + '" to be defined');
            if (n(f)) {
              if (!s.repeat)
                throw TypeError(
                  'Expected "' +
                    s.name +
                    '" to not repeat, but received `' +
                    JSON.stringify(f) +
                    "`",
                );
              if (0 === f.length)
                if (s.optional) continue;
                else
                  throw TypeError('Expected "' + s.name + '" to not be empty');
              for (var h = 0; h < f.length; h++) {
                if (((c = l(f[h])), !r[u].test(c)))
                  throw TypeError(
                    'Expected all "' +
                      s.name +
                      '" to match "' +
                      s.pattern +
                      '", but received `' +
                      JSON.stringify(c) +
                      "`",
                  );
                o += (0 === h ? s.prefix : s.delimiter) + c;
              }
              continue;
            }
            if (
              ((c = s.asterisk
                ? encodeURI(f).replace(/[?#]/g, function (e) {
                    return "%" + e.charCodeAt(0).toString(16).toUpperCase();
                  })
                : l(f)),
              !r[u].test(c))
            )
              throw TypeError(
                'Expected "' +
                  s.name +
                  '" to match "' +
                  s.pattern +
                  '", but received "' +
                  c +
                  '"',
              );
            o += s.prefix + c;
          }
          return o;
        };
      }
      function l(e) {
        return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
      }
      function u(e) {
        return e && e.sensitive ? "" : "i";
      }
      function c(e, t, r) {
        n(t) || ((r = t || r), (t = []));
        for (
          var i, o = (r = r || {}).strict, p = !1 !== r.end, a = "", c = 0;
          c < e.length;
          c++
        ) {
          var s = e[c];
          if ("string" == typeof s) a += l(s);
          else {
            var f = l(s.prefix),
              h = "(?:" + s.pattern + ")";
            t.push(s),
              s.repeat && (h += "(?:" + f + h + ")*"),
              (a += h =
                s.optional
                  ? s.partial
                    ? f + "(" + h + ")?"
                    : "(?:" + f + "(" + h + "))?"
                  : f + "(" + h + ")");
          }
        }
        var g = l(r.delimiter || "/"),
          d = a.slice(-g.length) === g;
        return (
          o || (a = (d ? a.slice(0, -g.length) : a) + "(?:" + g + "(?=$))?"),
          p ? (a += "$") : (a += o && d ? "" : "(?=" + g + "|$)"),
          ((i = RegExp("^" + a, u(r))).keys = t),
          i
        );
      }
    },
  },
]);
//# sourceMappingURL=869462.e92fca42404c4f27.js.map
