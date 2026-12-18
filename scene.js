(function () {
  var P = [], W = 0, H = 0, SP = null, bokeh = [];
  function mk(n) {
    P = []; bokeh = [];
    for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, z: 0.15 + Math.random() * 0.85, ph: Math.random() * 6.28 });
    for (var j = 0; j < 9; j++) bokeh.push({ x: Math.random() * W, y: Math.random() * H, r: 26 + Math.random() * 70, v: 8 + Math.random() * 26, a: .03 + Math.random() * .05, ph: Math.random() * 6.3 });
  }
  function init(S) { W = S.W; H = S.H; SP = AK.glow('rgba(220,236,255,1)', 32); mk(Math.round(420 * Math.min(1.5, (W * H) / 850000))); }
  function resize(w, h) { W = w; H = h; mk(P.length || 300); }
  function frame(c, S) {
    var t = S.t, p = S.p, ptr = S.ptr, dt = S.dt / 1000;
    var wind = Math.sin(t * .21) * 30 + Math.sin(t * .063) * 18;
    c.globalCompositeOperation = 'lighter';
    for (var b = 0; b < bokeh.length; b++) {
      var o = bokeh[b];
      o.y += o.v * dt * (1 + p * .5); o.x += wind * dt * .6;
      if (o.y > H + o.r) { o.y = -o.r; o.x = Math.random() * W; }
      c.globalAlpha = o.a;
      c.drawImage(SP, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2);
    }
    var budget = Math.round(P.length * (0.6 + p * 0.4));
    for (var i = 0; i < budget; i++) {
      var f = P[i], z = f.z;
      var vy = (22 + z * 118) * (S.reduce ? .4 : 1) * (1 + p * .5);
      var vx = wind * z * 1.1 + Math.sin(t * .9 + f.ph) * 10 * z;
      if (ptr.inside) {
        var dx = f.x - ptr.x, dy = f.y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < 26000 && d2 > 1) { var k = (1 - d2 / 26000) * 150; var d = Math.sqrt(d2); vx += (dx / d) * k; vy += (dy / d) * k * .35; }
      }
      f.y += vy * dt; f.x += vx * dt;
      if (f.y > H + 24) { f.y = -24; f.x = Math.random() * W; }
      if (f.x < -30) f.x = W + 24; else if (f.x > W + 30) f.x = -24;
      var r = (0.5 + z * 2.1) * (1 + p * .22);
      var len = Math.min(26, vy * 0.055 * (1 + z));
      c.globalAlpha = 0.06 + z * 0.34;
      c.drawImage(SP, f.x - r * 2.6, f.y - r * 2.6, r * 5.2, r * 5.2);
      c.globalAlpha = 0.34 + z * 0.5;
      c.drawImage(SP, f.x - r * .5, f.y - len - r * .5, r, len + r);
      c.globalAlpha = 0.55 + z * 0.4;
      c.fillStyle = '#f4f8ff';
      c.beginPath(); c.arc(f.x, f.y, r * .38, 0, 6.2832); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
