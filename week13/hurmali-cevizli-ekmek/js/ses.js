/* =========================================================
   ses.js: ses efektleri. Dosya yok, sesler tarayıcıda üretilir.
   Kullanımı: Ses.cal('kes')
   ========================================================= */
var Ses = (function () {
  'use strict';
  var acik = false, ctx = null;

  function hazirla() {
    var S = window.AudioContext || window.webkitAudioContext;
    if (!ctx && S) { ctx = new S(); }
    if (ctx && ctx.state === 'suspended') { ctx.resume(); }
    return ctx;
  }
  // tek nota
  function nota(frekans, sure, tur, gecikme, guc) {
    var t = ctx.currentTime + (gecikme || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tur || 'sine';
    o.frequency.setValueAtTime(frekans, t);
    g.gain.setValueAtTime(guc || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + sure);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + sure);
  }
  // çıtırtı: kısa gürültü
  function citir(sure) {
    var n = Math.floor(ctx.sampleRate * sure), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) { d[i] = (Math.random() * 2 - 1) * (1 - i / n) * (Math.random() > 0.6 ? 1 : 0.15); }
    var k = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    k.buffer = b; f.type = 'bandpass'; f.frequency.value = 2600; g.gain.value = 0.35;
    k.connect(f).connect(g).connect(ctx.destination); k.start();
  }
  var SESLER = {
    kes: function () { citir(0.28); nota(150, 0.14, 'triangle', 0.14, 0.2); },
    topla: function () { nota(660, 0.1, 'triangle'); nota(990, 0.12, 'triangle', 0.05); },
    kotu: function () { nota(180, 0.25, 'sawtooth', 0, 0.08); nota(120, 0.3, 'sawtooth', 0.1, 0.08); },
    zafer: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, 0.3, 'triangle', i * 0.11); }); },
    tik: function () { nota(420, 0.07, 'triangle'); }
  };
  return {
    cal: function (ad) { if (acik && hazirla()) { SESLER[ad](); } },
    degistir: function () { acik = !acik; if (acik) { this.cal('topla'); } return acik; }
  };
})();
