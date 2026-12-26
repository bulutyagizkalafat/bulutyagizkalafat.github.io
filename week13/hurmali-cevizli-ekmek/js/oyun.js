/* =========================================================
   oyun.js: "Hurma Yağmuru" oyunu (canvas)
   Kalıbı oynat, malzemeleri topla, çekirdeklerden kaç.
   ========================================================= */
$(function () {
  'use strict';
  var tuval = $('#oyunTuval')[0], c = tuval.getContext('2d'), $alan = $('#oyunAlan');
  var G = 0, Y = 0, SURE = 40, calisiyor = false, son = 0, durum = {}, tuslar = {};
  var rekor = 0;
  try { rekor = +localStorage.getItem('hurmaYagmuruRekor') || 0; } catch (e) { /* hafıza kapalı */ }

  // [çizim, puan, çıkma ağırlığı, boy]
  var TURLER = {
    hurma: { puan: 10, agirlik: 40, boy: 46 },
    ceviz: { puan: 20, agirlik: 28, boy: 44 },
    tereyagi: { puan: 50, agirlik: 7, boy: 48 },
    cekirdek: { puan: -30, agirlik: 25, boy: 42 }
  };
  var CIZIM = {
    hurma: Ekmek.PARCA.hurma.replace('#40101f', '#6b1530').replace('#8a3a50', '#d77a92'), ceviz: Ekmek.PARCA.ceviz,
    tereyagi: '<path d="M-14-5 6-10 15-4-5 1Z" fill="#fff0a8"/><path d="M-5 1 15-4V5L-5 11Z" fill="#ffd84f"/><path d="M-14-5-5 1V11L-14 4Z" fill="#eab92c"/>',
    cekirdek: '<ellipse rx="15" ry="8.500" fill="#fff"/><ellipse rx="12.500" ry="6.200" fill="#8c8f7a"/><path d="M-10 0H10" stroke="#4c4f3f" stroke-width="2.600" stroke-linecap="round"/>'
  };
  $.each(TURLER, function (ad, t) {
    t.resim = new Image();
    t.resim.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136" viewBox="-17 -17 34 34">' + CIZIM[ad] + '</svg>');
  });

  function boyutla() {
    var o = Math.min(window.devicePixelRatio || 1, 2);
    G = $alan.width(); Y = $alan.height();
    tuval.width = G * o; tuval.height = Y * o;
    c.setTransform(o, 0, 0, o, 0, 0);
    if (!calisiyor) { ciz(); }
  }

  function sifirla() {
    durum = { x: G / 2, hedef: G / 2, puan: 0, can: 3, kalan: SURE, seri: 0, dogum: 0, seyler: [], yazilar: [], kirinti: [], sars: 0, zipla: 0 };
  }
  function turSec() {
    var r = Math.random() * 100, ad;
    for (ad in TURLER) { r -= TURLER[ad].agirlik; if (r <= 0) { return ad; } }
    return 'hurma';
  }
  function kalipEn() { return Math.max(96, Math.min(150, G * 0.24)); }

  function guncelle(dt) {
    var d = durum, hiz = 1 + (SURE - d.kalan) / SURE * 1.1;
    d.kalan -= dt;
    if (tuslar.ArrowLeft) { d.hedef -= 720 * dt; }
    if (tuslar.ArrowRight) { d.hedef += 720 * dt; }
    var yari = kalipEn() / 2;
    d.hedef = Math.max(yari, Math.min(G - yari, d.hedef));
    d.x += (d.hedef - d.x) * Math.min(1, dt * 16);
    d.sars = Math.max(0, d.sars - dt * 3);
    d.zipla = Math.max(0, d.zipla - dt * 5);

    d.dogum -= dt;
    if (d.dogum <= 0) {
      d.dogum = 0.62 / hiz;
      d.seyler.push({ tur: turSec(), x: 30 + Math.random() * (G - 60), y: -30, v: (Y * 0.36 + Math.random() * 70) * hiz, a: Math.random() * 6, d: Math.random() * 6 - 3, s: Math.random() * 40 - 20 });
    }
    var agiz = Y - 74;
    d.seyler = d.seyler.filter(function (s) {
      s.y += s.v * dt; s.x += s.s * dt; s.a += s.d * dt;
      if (s.y > agiz - 8 && s.y < agiz + 30 && Math.abs(s.x - d.x) < yari + 8) { yakala(s); return false; }
      if (s.y > Y + 40) { if (s.tur !== 'cekirdek') { d.seri = 0; } return false; }
      return true;
    });
    d.yazilar = d.yazilar.filter(function (y) { y.y -= 70 * dt; y.o -= dt * 1.2; return y.o > 0; });
    d.kirinti = d.kirinti.filter(function (k) { k.x += k.vx * dt; k.y += k.vy * dt; k.vy += 900 * dt; k.o -= dt * 1.5; return k.o > 0; });
    if (d.kalan <= 0 || d.can <= 0) { bitir(); }
  }

  function yakala(s) {
    var d = durum, t = TURLER[s.tur], renk;
    if (s.tur === 'cekirdek') {
      d.can--; d.seri = 0; d.sars = 1; d.puan = Math.max(0, d.puan + t.puan); renk = '#ff9d8a';
      d.yazilar.push({ m: 'Çekirdek!', x: s.x, y: Y - 100, o: 1, r: renk });
      Ses.cal('kotu');
    } else {
      d.seri++;
      var kat = d.seri >= 12 ? 3 : d.seri >= 6 ? 2 : 1, p = t.puan * kat;
      d.puan += p; d.zipla = 1; renk = '#f7b32b';
      d.yazilar.push({ m: '+' + p + (kat > 1 ? ' x' + kat : ''), x: s.x, y: Y - 100, o: 1, r: kat > 1 ? '#fff' : renk });
      Ses.cal('topla');
    }
    for (var i = 0; i < 9; i++) { d.kirinti.push({ x: s.x, y: Y - 76, vx: Math.random() * 360 - 180, vy: -Math.random() * 340, o: 1, r: renk }); }
  }

  function yuvarlak(x, y, g, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, g, h, r) : c.rect(x, y, g, h); c.fill(); }

  function ciz() {
    var d = durum;
    c.save();
    c.clearRect(0, 0, G, Y);
    if (d.sars) { c.translate(Math.sin(d.sars * 40) * 9 * d.sars, 0); }
    // zemin
    c.fillStyle = '#0b5f49'; c.fillRect(-20, Y - 22, G + 40, 30);
    d.seyler.forEach(function (s) {
      var t = TURLER[s.tur];
      c.save(); c.translate(s.x, s.y); c.rotate(s.a);
      if (t.resim.complete && t.resim.naturalWidth) { c.drawImage(t.resim, -t.boy / 2, -t.boy / 2, t.boy, t.boy); }
      c.restore();
    });
    // kalıp: puan arttıkça içindeki hamur kabarır
    var en = kalipEn(), ust = Y - 74, kabar = Math.min(1, d.puan / 700) * 46 + 4;
    c.save(); c.translate(d.x, Y - 22); c.scale(1 + d.zipla * 0.08, 1 - d.zipla * 0.1); c.translate(-d.x, -(Y - 22));
    c.fillStyle = d.puan > 500 ? '#8f451a' : d.puan > 220 ? '#b96f30' : '#dba65f';
    c.beginPath(); c.ellipse(d.x, ust + 8, en / 2 - 7, kabar, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#c4cace';
    c.beginPath(); c.moveTo(d.x - en / 2 + 4, ust + 6); c.lineTo(d.x + en / 2 - 4, ust + 6); c.lineTo(d.x + en / 2 - 14, Y - 22); c.lineTo(d.x - en / 2 + 14, Y - 22); c.fill();
    c.fillStyle = '#eef1f2'; yuvarlak(d.x - en / 2, ust, en, 11, 5);
    c.restore();
    d.kirinti.forEach(function (k) { c.globalAlpha = k.o; c.fillStyle = k.r; c.fillRect(k.x, k.y, 6, 6); });
    c.textAlign = 'center'; c.font = '400 28px "Firin Baslik", Georgia, serif';
    d.yazilar.forEach(function (y) { c.globalAlpha = Math.min(1, y.o * 1.6); c.fillStyle = y.r; c.fillText(y.m, Math.max(60, Math.min(G - 60, y.x)), y.y); });
    c.restore();
  }

  function gosterge() {
    $('#oPuan').text(durum.puan);
    $('#oSure').text(Math.max(0, Math.ceil(durum.kalan)));
    $('#oCan').html([0, 1, 2].map(function (i) { return '<i class="' + (i < durum.can ? '' : 'yok') + '"></i>'; }).join('')).attr('aria-label', durum.can + ' can');
    $('#oRekor').text(rekor);
  }

  function dongu(an) {
    if (!calisiyor) { return; }
    var dt = Math.min(0.05, (an - son) / 1000); son = an;
    guncelle(dt); ciz(); gosterge();
    requestAnimationFrame(dongu);
  }
  function basla() {
    boyutla(); sifirla(); calisiyor = true; son = performance.now();
    $alan.addClass('oynaniyor'); $('#oyunPerde').fadeOut(150);
    tuval.focus({ preventScroll: true });
    requestAnimationFrame(dongu);
  }
  function bitir() {
    calisiyor = false; $alan.removeClass('oynaniyor'); tuslar = {};
    var yeni = durum.puan > rekor;
    if (yeni) {
      rekor = durum.puan;
      try { localStorage.setItem('hurmaYagmuruRekor', rekor); } catch (e) { /* hafıza kapalı */ }
      $(document).trigger('oyun:rekor');
    }
    Ses.cal(yeni ? 'zafer' : 'tik');
    $('#oyunBaslik').text(yeni ? 'Yeni rekor!' : durum.can <= 0 ? 'Çok çekirdek yuttun' : 'Süre bitti');
    $('#oyunYazi').text(durum.puan + ' puan topladın. ' + (durum.puan > 500 ? 'Ekmek kusursuz kabardı.' : 'Ekmek biraz daha hurma istiyor.'));
    $('#oyunBasla').text('Tekrar oyna');
    $('#oyunPerde').fadeIn(250);
    gosterge();
  }

  // Fare, dokunma ve klavye
  $(tuval).on('pointermove pointerdown', function (e) {
    if (calisiyor) { durum.hedef = e.originalEvent.clientX - tuval.getBoundingClientRect().left; }
  });
  $(document).on('keydown keyup', function (e) {
    if (calisiyor && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { tuslar[e.key] = e.type === 'keydown'; e.preventDefault(); }
  });
  // sekme değişirse oyun zamanı sıçramasın
  $(document).on('visibilitychange', function () { son = performance.now(); });
  $('#oyunBasla').on('click', basla);
  $(window).on('resize', boyutla);
  sifirla(); boyutla(); sifirla(); durum.kalan = SURE; ciz(); gosterge();
});
