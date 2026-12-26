/* =========================================================
   animasyon.js: GSAP ile yapılan bütün hareketler
   1 Yardımcılar   2 Fırın kapağı açılışı   3 Giriş sahnesi
   4 Başlıklar     5 Akan karamel geçişler  6 Kayan şerit
   7 Kaydırdıkça pişen ekmek   8 Etkileşim efektleri
   ========================================================= */
$(function () {
  'use strict';
  var $kapi = $('#kapi');
  // GSAP yüklenmediyse site animasyonsuz ama eksiksiz çalışır
  if (!window.gsap) { $kapi.remove(); return; }

  gsap.registerPlugin(ScrollTrigger, SplitText, Physics2DPlugin);
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fare = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- 1. YARDIMCILAR ---------- */
  function minik(ad, boy) {   // tek bir hurma, ceviz... çizimi
    return '<svg viewBox="-17 -17 34 34" width="' + boy + '" height="' + boy + '" aria-hidden="true">' + Ekmek.PARCA[ad] + '</svg>';
  }

  // Verilen noktadan hurma, ceviz ve kırıntı fışkırtır
  function patlat(x, y, adet, turler) {
    if (azHareket) { return; }
    for (var i = 0; i < adet; i++) {
      var tur = turler[i % turler.length], $p = $('<div class="parcacik">');
      if (tur === 'kirinti') {
        var b = gsap.utils.random(4, 10);
        $p.css({ width: b, height: b, borderRadius: '40% 60% 50% 45%', background: ['#b8702f', '#6b2d14', '#d08d4a'][i % 3] });
      } else { $p.html(minik(tur, gsap.utils.random(22, 40)).replace('#40101f', '#7d2540')); }
      $p.css({ left: x, top: y }).appendTo('body');
      gsap.to($p[0], {
        duration: gsap.utils.random(1, 1.7), rotation: gsap.utils.random(-500, 500),
        physics2D: { velocity: gsap.utils.random(220, 620), angle: gsap.utils.random(-155, -25), gravity: 1100 },
        onComplete: function () { $(this.targets()[0]).remove(); }
      });
      gsap.to($p[0], { opacity: 0, duration: 0.35, delay: 1 });
    }
  }
  function ortadanPatlat(eleman, adet, turler) {
    if (!eleman) { return; }
    var k = eleman.getBoundingClientRect();
    patlat(k.left + k.width / 2, k.top + k.height / 2, adet, turler);
  }

  /* ---------- 2. FIRIN KAPAĞI AÇILIŞI ---------- */
  var acilis = gsap.timeline();
  if (azHareket) { $kapi.remove(); }
  else {
    acilis
      .fromTo('#kapi .k-hamur', { scaleY: 0.25, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.95, ease: 'power2.inOut' })
      .fromTo('#kapi .k-hamur', { fill: '#e0ac68' }, { fill: '#8f451a', duration: 0.95, ease: 'none' }, 0)
      .fromTo('#kapi .k-isik', { opacity: 0.15 }, { opacity: 1, duration: 0.8 }, 0)
      .to($kapi[0], { rotationX: -104, transformPerspective: 1500, transformOrigin: '50% 100%', duration: 0.8, ease: 'power2.in' }, 1)
      .add(function () { $kapi.remove(); });
  }

  /* ---------- 3. GİRİŞ SAHNESİ ---------- */
  // Başlığın etrafında uçuşan malzemeler: [tür, soldan %, üstten %, boy, derinlik]
  var UCAN = [['hurma', 3, 46, 62, 30], ['ceviz', 95, 12, 70, 44], ['ceviz', 66, 47, 44, 20],
    ['badem', 57, 42, 40, 36], ['hurma', 90, 47, 74, 52], ['ceviz', 24, 5, 42, 18], ['pekan', 1, 10, 50, 40]];
  $.each(UCAN, function (_, u) {
    $('<div class="ucan">').css({ left: u[1] + '%', top: u[2] + '%' }).data('derin', u[4]).html('<div>' + minik(u[0], u[3]) + '</div>').appendTo('#ucanlar');
  });

  if (!azHareket) {
    var harfler = new SplitText('.giris h1 .bs', { type: 'words,chars' }).chars;
    acilis
      .from(harfler, { yPercent: -160, rotation: function () { return gsap.utils.random(-40, 40); }, opacity: 0, duration: 0.9, stagger: 0.028, ease: 'bounce.out' }, 1.35)
      .from('#rozet', { scale: 0, rotation: -200, duration: 0.8, ease: 'back.out(1.8)' }, 2)
      .from('.giris-yan', { opacity: 0, y: 24, duration: 0.5 }, 2.1)
      .from('.ucan > div', { scale: 0, duration: 0.7, stagger: 0.06, ease: 'back.out(2.2)' }, 1.9)
      .from('#ekmek', { y: -520, duration: 0.55, ease: 'power2.in' }, 1.5)
      .fromTo('#ekmek', { scaleY: 0.8, scaleX: 1.06 }, { scaleY: 1, scaleX: 1, transformOrigin: '50% 90%', duration: 0.9, ease: 'elastic.out(1.1,.35)', immediateRender: false }, 2.05)
      .from('.bilgi', { opacity: 0, y: 24, duration: 0.5 }, 2.3);

    // havada süzülme
    $('.ucan > div').each(function (i) {
      gsap.to($(this).children()[0], { y: i % 2 ? 18 : -18, rotation: i % 2 ? 24 : -24, duration: 2.4 + i * 0.25, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
    // fareye göre derinlik
    if (fare) {
      var tasi = $('.ucan').map(function () {
        return { x: gsap.quickTo(this, 'x', { duration: 0.8, ease: 'power3' }), y: gsap.quickTo(this, 'y', { duration: 0.8, ease: 'power3' }), d: $(this).data('derin') };
      }).get();
      $('#giris').on('mousemove', function (e) {
        var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
        tasi.forEach(function (t) { t.x(-x * t.d * 2); t.y(-y * t.d * 2); });
      });
    }
    // sayfa kayarken malzemeler ayrı hızlarda yukarı kaçar
    $('.ucan > div').each(function () {
      gsap.to(this, { yPercent: -$(this).parent().data('derin') * 7, ease: 'none', scrollTrigger: { trigger: '#giris', start: 'top top', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- 4. BAŞLIKLAR: harfler hamur gibi kabarır ---------- */
  if (!azHareket) {
    $('main h2').not('#bilgiBaslik').each(function () {
      var s = new SplitText(this, { type: 'words,chars' });
      gsap.from(s.chars, {
        scaleY: 0, yPercent: 20, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.018, ease: 'back.out(2.4)',
        scrollTrigger: { trigger: this, start: 'top 86%' }
      });
    });
    gsap.from('.zaman li', { opacity: 0, y: 50, stagger: 0.14, duration: 0.6, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.zaman', start: 'top 82%' } });
    gsap.from('#malzemeListe li', { opacity: 0, x: -40, stagger: 0.05, duration: 0.45, scrollTrigger: { trigger: '#malzemeListe', start: 'top 84%' } });
    gsap.from('.alt-buyuk', { scale: 0.4, rotation: -8, transformOrigin: '0% 100%', duration: 0.9, ease: 'elastic.out(1,.45)', scrollTrigger: { trigger: '.alt', start: 'top 80%' } });
  }
  // üst menünün altındaki okuma çubuğu
  gsap.fromTo('#ilerleme', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  /* ---------- 5. AKAN KARAMEL GEÇİŞLER ---------- */
  // Damla boyları kaydırmaya bağlıdır: sayfa indikçe uzarlar
  function damlaYolu(oran, tohum) {
    var x = 0, d = 'M0 0V16', i = tohum;
    while (x < 1700) {
      var ara = 26 + (i * 37 % 34), en = 26 + (i * 23 % 26), boy = (14 + (i * 53 % 96)) * oran;
      d += 'q' + ara / 2 + ' -16 ' + ara + ' 0v' + boy.toFixed(1) + 'a' + en / 2 + ' ' + en / 2 + ' 0 0 0 ' + en + ' 0v' + (-boy).toFixed(1);
      x += ara + en; i++;
    }
    return d + 'V0Z';
  }
  $('.damla').each(function (n) {
    var $yol = $(this).find('path'), durum = { p: azHareket ? 1 : 0.05 };
    function ciz() { $yol.attr('d', damlaYolu(durum.p, n * 5 + 1)); }
    ciz();
    if (!azHareket) {
      gsap.to(durum, { p: 1, ease: 'none', onUpdate: ciz, scrollTrigger: { trigger: this, start: 'top 95%', end: 'top 15%', scrub: 0.6 } });
    }
  });

  /* ---------- 6. KAYAN ŞERİT ---------- */
  var $serit = $('#serit'), KELIMELER = [['Hurma', 'hurma'], ['Ceviz', 'ceviz'], ['Tarçın', 'badem'], ['Esmer şeker', 'cikolata'], ['Tereyağı', 'findik'], ['Vanilya', 'pekan']];
  var parca = $.map(KELIMELER, function (k, i) { return '<span class="' + (i % 2 ? 'yazma' : '') + '">' + k[0] + '</span>' + minik(k[1], 54); }).join('');
  $serit.html('<div>' + parca + '</div><div>' + parca + '</div><div>' + parca + '</div>');
  if (!azHareket) {
    var akis = gsap.to($serit[0], { xPercent: -100 / 3, duration: 16, ease: 'none', repeat: -1 });
    // hızlı kaydırınca şerit de hızlanır, sonra normale döner
    ScrollTrigger.create({
      onUpdate: function (s) {
        var hiz = gsap.utils.clamp(-6, 6, s.getVelocity() / 260);
        akis.timeScale(1 + Math.abs(hiz));
        gsap.to(akis, { timeScale: 1, duration: 1, overwrite: true });
      }
    });
  }

  /* ---------- 7. KAYDIRDIKÇA PİŞEN EKMEK ---------- */
  sahneCiz();
  $('#yolculuk').addClass('canli');
  var KASE = '300 400';     // kâsenin dönme merkezi
  gsap.set('#y-kase', { svgOrigin: KASE });
  gsap.set('#y-kalip', { x: 300, y: 760, opacity: 0, transformOrigin: '50% 100%' });
  gsap.set('#y-caydanlik', { x: 760, y: 150, opacity: 0 });
  gsap.set('#y-ekmek .y-d', { x: function (i, el) { return 90 + el.dataset.no * 38; }, y: function (i, el) { return 262 - el.dataset.no * 7; } });
  gsap.set('#y-ekmek, #y-firin, .y-buhar, #y-kasik', { opacity: 0 });
  gsap.set('.y-hurma,.y-seker,.y-un,.y-ceviz', { x: function () { return gsap.utils.random(205, 395); }, y: function () { return gsap.utils.random(-130, -30); }, opacity: 0, rotation: function () { return gsap.utils.random(0, 360); } });
  gsap.set('#y-tereyagi', { x: 235, y: -60, opacity: 0 });
  gsap.set('#y-yumurta', { x: 350, y: -40, opacity: 0 });
  gsap.set('#y-ekmek', { transformOrigin: '50% 50%' });

  var t = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '#yolculuk', start: 'top top', end: 'bottom bottom', scrub: 0.7 }
  });
  var RENK = ['#f7b32b', '#ffdf8c', '#0b5f49', '#f7b32b', '#3d1023', '#ffdf8c'];
  var YAZI = ['#3d1023', '#3d1023', '#ffffff', '#3d1023', '#ffffff', '#3d1023'];
  var AN = [0, 1.7, 3, 4.4, 5.7, 7.4], SON = 8.8;
  // zemin rengi ve yazılar
  $('.yol-yazi li').each(function (i) {
    if (i) {
      t.to('#yolSahne', { backgroundColor: RENK[i], color: YAZI[i], duration: 0.3 }, AN[i] - 0.15);
      t.fromTo(this, { opacity: 0, yPercent: 45 }, { opacity: 1, yPercent: 0, duration: 0.22 }, AN[i]);
    }
    if (i < 5) { t.to(this, { opacity: 0, yPercent: -45, duration: 0.2 }, AN[i + 1] - 0.22); }
  });
  t.fromTo('#yolCubuk', { scaleX: 0 }, { scaleX: 1, duration: SON }, 0)
    // 1: hurmalar ve su
    .to('.y-hurma', { opacity: 1, duration: 0.1, stagger: 0.06 }, 0)
    .to('#y-caydanlik', { opacity: 1, duration: 0.15 }, 0.75)
    .to('.y-hurma', { y: 385, rotation: '+=300', duration: 0.6, stagger: 0.06, ease: 'power1.in' }, 0)
    .to('#y-caydanlik', { x: 455, duration: 0.3, ease: 'power1.out' }, 0.75)
    .to('#y-caydanlik', { rotation: -32, duration: 0.18 }, 1)
    .fromTo('#y-su', { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.12 }, 1.15)
    .to('#y-hamur', { attr: { cy: 312, rx: 172, ry: 33 }, duration: 0.5 }, 1.2)
    .to('.y-buhar', { opacity: 0.75, duration: 0.2 }, 1.3)
    .to('#y-su', { opacity: 0, duration: 0.08 }, 1.62)
    .to('#y-caydanlik', { x: 760, rotation: 0, opacity: 0, duration: 0.3 }, 1.7)
    .to('.y-buhar', { opacity: 0, duration: 0.2 }, 1.9)
    // 2: tereyağı, şeker, yumurta
    .to('#y-tereyagi,#y-yumurta', { opacity: 1, duration: 0.1, stagger: 0.4 }, 1.85)
    .to('.y-seker', { opacity: 1, duration: 0.06, stagger: 0.02 }, 2.02)
    .to('#y-tereyagi', { y: 300, rotation: 25, duration: 0.4, ease: 'power1.in' }, 1.85)
    .to('#y-tereyagi', { scaleY: 0, opacity: 0, duration: 0.2 }, 2.27)
    .to('.y-seker', { y: 318, duration: 0.35, stagger: 0.02, ease: 'power1.in' }, 2.05)
    .to('.y-seker', { opacity: 0, duration: 0.05, stagger: 0.02 }, 2.4)
    .to('#y-yumurta', { y: 170, duration: 0.3, ease: 'power1.out' }, 2.25)
    .to('#y-kabuk1', { x: -62, y: -20, rotation: -40, transformOrigin: '50% 50%', duration: 0.14 }, 2.58)
    .to('#y-kabuk2', { x: 62, y: -20, rotation: 40, transformOrigin: '50% 50%', duration: 0.14 }, 2.58)
    .fromTo('#y-sari', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 2.58)
    .to('#y-sari', { y: 142, duration: 0.2, ease: 'power1.in' }, 2.62)
    .to('#y-sari', { opacity: 0, duration: 0.05 }, 2.83)
    .to('#y-kabuk1,#y-kabuk2', { opacity: 0, y: -90, duration: 0.2 }, 2.8)
    .to('#y-hamur', { attr: { fill: '#c98a3e' }, duration: 0.5 }, 2.4)
    // 3: un, ceviz, karıştırma
    .to('.y-un', { opacity: 1, duration: 0.05, stagger: 0.007 }, 3)
    .to('.y-ceviz', { opacity: 1, duration: 0.08, stagger: 0.05 }, 3.3)
    .to('.y-un', { y: 316, duration: 0.45, stagger: 0.007, ease: 'power1.in' }, 3)
    .to('.y-un', { opacity: 0, duration: 0.06, stagger: 0.007 }, 3.45)
    .to('.y-ceviz', { y: function (i) { return 306 + i % 3 * 8; }, rotation: '+=200', duration: 0.4, stagger: 0.05, ease: 'bounce.out' }, 3.3)
    .set('#y-kasik', { x: 0 }, 3.4)
    .fromTo('#y-kasik', { opacity: 0, y: -200 }, { opacity: 1, y: 0, duration: 0.15 }, 3.45)
    .to('#y-kasik', { keyframes: { x: [0, 90, 0, -90, 0, 90, 0, -90, 0], rotation: [0, 14, 0, -14, 0, 14, 0, -14, 0] }, duration: 0.75 }, 3.6)
    .fromTo('#y-girdap', { opacity: 0 }, { opacity: 0.6, duration: 0.2 }, 3.6)
    .to('#y-hamur', { attr: { fill: '#dba65f', cy: 304, rx: 178 }, duration: 0.6 }, 3.6)
    .to('#y-kasik', { opacity: 0, y: -220, duration: 0.15 }, 4.35)
    // 4: kalıba dökme
    .to('#y-kase', { scale: 0.6, x: -91, y: -215, duration: 0.35 }, 4.45)
    .to('#y-kalip', { y: 575, opacity: 1, duration: 0.3, ease: 'power1.out' }, 4.5)
    .to('#y-kase', { rotation: 68, duration: 0.25 }, 4.8)
    .fromTo('#y-akis', { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.12 }, 4.98)
    .fromTo('#y-dom', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 0.36, duration: 0.4 }, 5.05)
    .set('#y-akis', { transformOrigin: '50% 100%' }, 5.4)
    .to('#y-akis', { scaleY: 0, duration: 0.1 }, 5.4)
    .to('#y-kase', { x: -760, opacity: 0, duration: 0.25 }, 5.5)
    // 5: fırın
    .fromTo('#y-firin', { opacity: 0, scale: 0.85, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25 }, 5.65)
    .to('#y-kalip', { y: 462, scale: 1.25, duration: 0.3 }, 5.65)
    .fromTo('#y-isik', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 5.95)
    .fromTo('#y-akrep', { rotation: 0, svgOrigin: '478 105' }, { rotation: 360, svgOrigin: '478 105', duration: 1.2 }, 5.95)
    .to('#y-dom', { scaleY: 1, duration: 1.1 }, 6)
    .fromTo('#y-dom', { fill: '#dba65f' }, { fill: '#8f451a', duration: 1.1 }, 6)
    // 6: dilimler
    .to('#y-firin', { y: 640, opacity: 0, duration: 0.3, ease: 'power1.in' }, 7.25)
    .to('#y-kalip', { y: 1100, opacity: 0, duration: 0.3, ease: 'power1.in' }, 7.25)
    .fromTo('#y-ekmek', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)' }, 7.45)
    .to('.y-buhar', { opacity: 0.8, y: -60, duration: 0.3 }, 7.7)
    .to('#y-ekmek .y-d', { x: function (i, el) { return 8 + el.dataset.no * 66; }, y: function (i, el) { return 282 - el.dataset.no * 10; }, rotation: function (i, el) { return -10 + el.dataset.no * 3; }, duration: 0.6 }, 7.9)
    .to({}, { duration: 0.3 }, 8.5);

  if (!azHareket) {
    gsap.to('.y-buhar path', { strokeDashoffset: -60, duration: 1.6, ease: 'none', repeat: -1 });
    gsap.to('#y-isik ellipse', { scale: 1.12, transformOrigin: '50% 50%', duration: 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  function cokla(sinif, adet, ic) {
    var h = '';
    for (var i = 0; i < adet; i++) { h += '<g class="' + sinif + '">' + ic + '</g>'; }
    return h;
  }
  function sahneCiz() {
    var dilimler = '';
    for (var i = 5; i >= 0; i--) { dilimler += '<g class="y-d" data-no="' + i + '">' + Ekmek.kalinDilim(i + 20, 36, -7) + '</g>'; }
    var kabuk = 'M-34 0Q-34-52 0-52 34-52 34 0';
    $('#yolSvg').html(
      '<g id="y-firin"><rect x="30" y="50" width="540" height="500" rx="34" fill="#7b2b4a"/><rect x="66" y="160" width="468" height="350" rx="22" fill="#22060f"/>' +
        '<g id="y-isik"><rect x="66" y="160" width="468" height="350" rx="22" fill="#f58a1f"/><ellipse cx="300" cy="380" rx="200" ry="120" fill="#ffc457"/></g>' +
        '<path d="M66 464H534M130 464V478M240 464V478M360 464V478M470 464V478" stroke="#5a2a10" stroke-width="6"/>' +
        '<g fill="#ffdf8c"><circle cx="112" cy="105" r="20"/><circle cx="172" cy="105" r="20"/><circle cx="478" cy="105" r="32"/></g>' +
        '<path d="M112 105V90M172 105L183 95" stroke="#3d1023" stroke-width="6" stroke-linecap="round"/>' +
        '<path id="y-akrep" d="M478 105V82" stroke="#3d1023" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="230" y="96" width="140" height="18" rx="9" fill="#3d1023"/></g>' +
      '<g id="y-caydanlik"><path d="M-30 20-92-34" stroke="#8d2c4b" stroke-width="24" stroke-linecap="round"/><path d="M34-52Q0-122 78-112 128-100 104-34" fill="none" stroke="#3d1023" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M-48 62Q-58-52 34-56 124-52 112 62 110 74 96 74H-34Q-48 74-48 62Z" fill="#a83a5b"/><path d="M-30-26Q34-50 98-26" stroke="#d1708c" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="34" cy="-64" r="11" fill="#3d1023"/></g>' +
      '<rect id="y-su" x="393" y="102" width="14" height="222" rx="6" fill="#bfe6ee"/>' +
      '<g id="y-kase"><ellipse cx="300" cy="300" rx="190" ry="44" fill="#d9c7bd"/><ellipse id="y-hamur" cx="300" cy="420" rx="110" ry="20" fill="#8b5a3c"/>' +
        '<path id="y-girdap" d="M190 306Q300 276 400 304 340 332 250 318 280 298 340 308" stroke="#b67f38" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        cokla('y-hurma', 9, '<g transform="scale(1.500)">' + Ekmek.PARCA.hurma + '</g>') +
        cokla('y-seker', 22, '<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#a45f24"/>') +
        '<g id="y-tereyagi"><path d="M-46-20 20-34 50-16-16 0Z" fill="#fff0a8"/><path d="M-16 0 50-16V14L-16 32Z" fill="#ffd84f"/><path d="M-46-20-16 0V32L-46 10Z" fill="#eab92c"/></g>' +
        '<g id="y-yumurta"><g id="y-sari"><ellipse rx="34" ry="24" cy="4" fill="#fff" opacity=".9"/><circle r="17" fill="#ffab1f"/></g>' +
          '<g id="y-kabuk1"><path d="M0-50Q-36-46-38 8-37 38 0 42L8 26-7 10 8-8-7-26Z" fill="#fff6e6"/></g><g id="y-kabuk2"><path d="M0-50Q36-46 38 8 37 38 0 42L8 26-7 10 8-8-7-26Z" fill="#f2dfc4"/></g></g>' +
        cokla('y-un', 45, '<circle r="5" fill="#fff"/>') + cokla('y-un', 45, '<circle r="9" fill="#fff"/>') +
        cokla('y-ceviz', 8, '<g transform="scale(1.500)">' + Ekmek.PARCA.ceviz + '</g>') +
        '<g id="y-kasik"><path d="M300 316 372 60" stroke="#9a5a24" stroke-width="17" stroke-linecap="round"/><path d="M304 304 372 60" stroke="#c98744" stroke-width="6" stroke-linecap="round"/></g>' +
        '<path d="M110 300A190 44 0 0 0 490 300Q482 478 362 492H238Q118 478 110 300Z" fill="#fff"/><path d="M116 352Q300 420 484 352 480 380 472 400 300 462 128 400 120 380 116 352Z" fill="#d9415d"/>' +
        '<path d="M110 300A190 44 0 0 0 490 300" fill="none" stroke="#efe0d6" stroke-width="7"/></g>' +
      '<rect id="y-akis" x="288" y="262" width="26" height="240" rx="13" fill="#dba65f"/>' +
      '<g id="y-kalip"><path id="y-dom" d="M-112-62Q-130-112-88-142-46-164 0-164 46-164 88-142 130-112 112-62Z" fill="#dba65f"/><path d="M-122-84H122L106-8Q105 0 96 0H-96Q-105 0-106-8Z" fill="#c4cace"/><path d="M-100-60-90-14" stroke="#e9edef" stroke-width="8" stroke-linecap="round"/><rect x="-130" y="-92" width="260" height="14" rx="7" fill="#eef1f2"/></g>' +
      '<g id="y-ekmek">' + dilimler + '</g>' +
      '<g class="y-buhar" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="34 26"><path d="M220 250Q190 210 220 170T220 90"/><path d="M300 240Q270 200 300 160T300 70"/><path d="M380 250Q350 210 380 170T380 90"/></g>'
    );
  }

  /* ---------- 8. ETKİLEŞİM EFEKTLERİ ---------- */
  // main.js ve oyun.js olay gönderir, burada görsele dönüşür
  $(document)
    .on('dilim:kesildi', function () {
      Ses.cal('kes');
      setTimeout(function () {
        var b = document.querySelector('#bicakYer');
        if (b) { var k = document.querySelector('#ekmek').getBoundingClientRect(), x = b.dataset.x / 900; patlat(k.left + k.width * x, k.top + k.height * 0.72, 22, ['kirinti']); }
      }, 260);
    })
    .on('tarif:bitti', function () { Ses.cal('zafer'); ortadanPatlat($('#firin')[0], 34, ['hurma', 'ceviz', 'kirinti']); })
    .on('test:bitti', function () { Ses.cal('zafer'); ortadanPatlat($('.sonuc-puan')[0], 34, ['hurma', 'ceviz', 'kirinti']); })
    .on('test:cevap', function (e, dogru) {
      Ses.cal(dogru ? 'topla' : 'kotu');
      if (azHareket) { return; }
      if (dogru) { ortadanPatlat($('.siklar .dogru')[0], 14, ['ceviz', 'kirinti']); }
      else { gsap.fromTo('#testKutu', { x: -12 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.4,.2)' }); }
    })
    .on('kart:asildi', function () {
      Ses.cal('zafer');
      var kart = $('#kartlar li')[0];
      if (!azHareket) { gsap.from(kart, { y: -160, rotation: 14, scale: 1.2, opacity: 0, duration: 0.8, ease: 'bounce.out' }); }
      ortadanPatlat(kart, 26, ['hurma', 'ceviz']);
    })
    .on('oyun:rekor', function () { ortadanPatlat($('#oyunAlan')[0], 40, ['hurma', 'ceviz', 'kirinti']); })
    .on('tasarim:degisti', function (e, alan) {
      if (azHareket) { return; }
      gsap.fromTo('#dilim', { scaleX: 1.07, scaleY: 0.92 }, { scaleX: 1, scaleY: 1, transformOrigin: '50% 90%', duration: 0.8, ease: 'elastic.out(1.2,.35)', overwrite: 'auto' });
      if (alan !== 'hurma') { gsap.from('#dilim .ust-katman', { y: -120, opacity: 0, duration: 0.55, ease: 'bounce.out' }); }
    });

  // tasarlanan dilim fareye doğru eğilir
  if (fare && !azHareket) {
    $('.onizleme').on('mousemove', function (e) {
      var k = this.getBoundingClientRect();
      gsap.to('#dilim', { rotationY: ((e.clientX - k.left) / k.width - 0.5) * 36, rotationX: -((e.clientY - k.top) / k.height - 0.5) * 26, transformPerspective: 800, duration: 0.5 });
    }).on('mouseleave', function () { gsap.to('#dilim', { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'elastic.out(1,.4)' }); });
  }

  // Tarif adımı gibi açılan yerler sayfa boyunu değiştirince ölçüleri yenile
  if ('ResizeObserver' in window) {
    var bekle, boy = document.body.offsetHeight;
    new ResizeObserver(function () {
      if (Math.abs(document.body.offsetHeight - boy) < 4) { return; }
      boy = document.body.offsetHeight;
      clearTimeout(bekle);
      bekle = setTimeout(function () { ScrollTrigger.refresh(); }, 300);
    }).observe(document.body);
  }
  $(window).on('load', function () { ScrollTrigger.refresh(); });
});
