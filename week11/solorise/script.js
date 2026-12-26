/* SOLO RISE | Hafta 11 | jQuery */
$(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'tr';
  try { var saved = localStorage.getItem('sr-lang'); if (saved) lang = saved; } catch (e) {}

  /* ---------- Veri ---------- */
  var CINE = [
    ['c01_assessment', 'Ölçüm', 'The measurement'],
    ['c02_paper', 'Kâğıt', 'The paper'],
    ['c03_gate', 'Kapı', 'The gate'],
    ['c04_cave', 'Mağara', 'The cave'],
    ['c05_aura', 'Siyah aura', 'The black aura'],
    ['c06_hospital', 'Hastane', 'The hospital']
  ];
  var CITIES = [
    ['02_istanbul_bogaz', 'İstanbul', 'Istanbul', 'Boğaz', 'The Bosphorus'],
    ['03_tokyo_sakura_park', 'Tokyo', 'Tokyo', 'Sakura Park', 'Sakura Park'],
    ['04_kahire_nil', 'Kahire', 'Cairo', 'Nil kıyısı', 'The Nile bank'],
    ['05_londra_thames', 'Londra', 'London', 'Thames', 'The Thames'],
    ['06_newyork', 'New York', 'New York', 'New York sokakları', 'New York streets']
  ];
  var WORLDS = [
    ['07_zindan_volkan', 'Volkan Kalderası', 'Volcano Caldera'],
    ['08_zindan_buzul', 'Donmuş Buzul', 'Frozen Glacier'],
    ['09_zindan_kripta', 'Kripta', 'Crypt'],
    ['10_zindan_saat_kulesi', 'Saat Kulesi', 'Clock Tower'],
    ['11_portal_gecisi', 'Portal geçişi', 'Portal crossing']
  ];
  var MOBS = [
    ['bone_archer', 'Kemik Okçu', 'Bone Archer'], ['lava_imp', 'Lav Cini', 'Lava Imp'],
    ['swamp_slime', 'Bataklık Balçığı', 'Swamp Slime'], ['moss_boar', 'Yosunlu Yaban Domuzu', 'Moss Boar'],
    ['dragon_whelp', 'Ejderha Yavrusu', 'Dragon Whelp'], ['sky_sentinel', 'Gök Nöbetçisi', 'Sky Sentinel'],
    ['clock_spider', 'Saat Örümceği', 'Clock Spider'], ['blood_bat', 'Kan Yarasası', 'Blood Bat'],
    ['cyber_drone', 'Siber Dron', 'Cyber Drone'], ['shadow_wraith', 'Gölge Hayaleti', 'Shadow Wraith'],
    ['deep_siren', 'Derin Siren', 'Deep Siren'], ['void_stalker', 'Boşluk Takipçisi', 'Void Stalker'],
    ['frost_wolf', 'Buz Kurdu', 'Frost Wolf'], ['crimson_knight', 'Kızıl Şövalye', 'Crimson Knight'],
    ['sand_priest', 'Kum Rahibi', 'Sand Priest'], ['gold_mimic', 'Altın Taklitçi', 'Gold Mimic'],
    ['mummy_guard', 'Mumya Muhafız', 'Mummy Guard'], ['thorn_treant', 'Dikenli Ağaç Ruhu', 'Thorn Treant'],
    ['storm_spirit', 'Fırtına Ruhu', 'Storm Spirit'], ['forest_wisp', 'Orman Ateşböceği', 'Forest Wisp'],
    ['magma_caster', 'Magma Büyücüsü', 'Magma Caster'], ['neon_ronin', 'Neon Ronin', 'Neon Ronin'],
    ['gear_golem', 'Dişli Golem', 'Gear Golem'], ['ice_golem', 'Buz Golemi', 'Ice Golem'],
    ['glitch_hound', 'Glitch Av Köpeği', 'Glitch Hound'], ['crypt_ghoul', 'Kripta Gulü', 'Crypt Ghoul'],
    ['drowned_knight', 'Boğulmuş Şövalye', 'Drowned Knight']
  ];
  var BOSSES = [
    ['cursed_knight', 'Lanetli Şövalye', 'Cursed Knight'], ['sky_seraph', 'Gök Serafi', 'Sky Seraph'],
    ['void_titan', 'Boşluk Titanı', 'Void Titan'], ['lava_dragon', 'Lav Ejderi', 'Lava Dragon'],
    ['sand_pharaoh', 'Kum Firavunu', 'Sand Pharaoh'], ['gold_golem', 'Altın Golem', 'Gold Golem'],
    ['storm_griffin', 'Fırtına Grifonu', 'Storm Griffin'], ['swamp_hydra', 'Bataklık Hidrası', 'Swamp Hydra'],
    ['cyber_mech', 'Siber Mekanik', 'Cyber Mech'], ['frost_queen', 'Buz Kraliçesi', 'Frost Queen']
  ];
  var CARDS = [
    ['atk', 'Saldırı', 'Attack'], ['crit', 'Kritik', 'Critical'], ['speed', 'Hız', 'Speed'],
    ['iron', 'Demir', 'Iron'], ['shield', 'Kalkan', 'Shield'], ['giant', 'Dev', 'Giant'],
    ['shadow', 'Gölge', 'Shadow'], ['spell', 'Büyü', 'Spell'], ['vamp', 'Vampir', 'Vampire'],
    ['fury', 'Öfke', 'Fury'], ['chain', 'Zincir', 'Chain'], ['glass', 'Cam', 'Glass'],
    ['pact', 'Pakt', 'Pact'], ['execute', 'İnfaz', 'Execution'], ['time', 'Zaman', 'Time'],
    ['quake', 'Deprem', 'Quake'], ['greed', 'Açgözlülük', 'Greed'], ['reaper', 'Orakçı', 'Reaper']
  ];
  var SKILLS = [
    ['blade_saber', 'Kılıç', 'Blade'], ['heavy_greatsword', 'Ağır Silah', 'Heavy'],
    ['pierce_thrust', 'Mızrak', 'Pierce'], ['shadow_nightblade', 'Gölge', 'Shadow'],
    ['arcane_arcane_staff', 'Arkan', 'Arcane'], ['echo_black_aura', 'Yankı', 'Echo'],
    ['guardian_aegis', 'Muhafız', 'Guardian'], ['hunter_exploration', 'Avcı', 'Hunter'],
    ['family_sibling_bond', 'Aile', 'Family'], ['merchant_crafting', 'Tüccar', 'Merchant']
  ];
  var GALLERY = [
    ['01_ana_menu', 'Ana menü', 'Main menu'], ['02_istanbul_bogaz', 'İstanbul, Boğaz', 'Istanbul, Bosphorus'],
    ['03_tokyo_sakura_park', 'Tokyo, Sakura Park', 'Tokyo, Sakura Park'], ['04_kahire_nil', 'Kahire, Nil kıyısı', 'Cairo, the Nile'],
    ['05_londra_thames', 'Londra, Thames', 'London, the Thames'], ['06_newyork', 'New York', 'New York'],
    ['07_zindan_volkan', 'Zindan: Volkan', 'Dungeon: Volcano'], ['08_zindan_buzul', 'Zindan: Buzul', 'Dungeon: Glacier'],
    ['09_zindan_kripta', 'Zindan: Kripta', 'Dungeon: Crypt'], ['10_zindan_saat_kulesi', 'Zindan: Saat Kulesi', 'Dungeon: Clock Tower'],
    ['11_portal_gecisi', 'Portal geçişi', 'Portal crossing'], ['12_istanbul_sehir_haritasi', 'İstanbul şehir haritası', 'Istanbul city map'],
    ['13_kutsama_kartlari', 'Kutsama kartları', 'Blessing cards'], ['14_beceri_agaci', 'Beceri ağacı', 'Skill tree'],
    ['15_silah_ruhu', 'Silah Ruhu', 'Weapon Spirit'], ['16_balikcilik', 'Balıkçılık', 'Fishing'],
    ['17_canta_ekipman', 'Çanta ve ekipman', 'Bag and equipment'], ['18_gardirop', 'Gardırop', 'Wardrobe']
  ];

  function name(a) { return lang === 'en' ? a[2] : a[1]; }

  /* ---------- Dinamik içerik ---------- */
  var cineIx = 0, worldIx = 0;

  function renderCine() {
    var $s = $('#cineStrip').empty();
    $.each(CINE, function (i, c) {
      $s.append($('<button type="button" role="tab">').attr({ 'data-i': i, 'aria-label': name(c) })
        .toggleClass('active', i === cineIx)
        .append($('<img class="px" loading="lazy" width="1280" height="704" alt="">').attr('src', 'img/cine/' + c[0] + '.webp')));
    });
    $('#cineTitle').text(name(CINE[cineIx]));
    $('#cineNo').text(cineIx + 1);
  }
  function showCine(i) {
    cineIx = (i + CINE.length) % CINE.length;
    var $img = $('#cineImg').addClass('swap');
    setTimeout(function () { $img.attr('src', 'img/cine/' + CINE[cineIx][0] + '.webp').attr('alt', name(CINE[cineIx])).removeClass('swap'); }, reduce ? 0 : 200);
    $('#cineStrip button').removeClass('active').eq(cineIx).addClass('active');
    $('#cineTitle').text(name(CINE[cineIx])); $('#cineNo').text(cineIx + 1);
  }

  function renderCities() {
    var $r = $('#cityRail').empty();
    $.each(CITIES, function (i, c) {
      $r.append($('<article class="city">')
        .append($('<img class="px" loading="lazy" width="1600" height="720">').attr({ src: 'img/shots/' + c[0] + '.webp', alt: lang === 'en' ? c[2] : c[1] }))
        .append($('<div class="city-cap">').append($('<b>').text(lang === 'en' ? c[2] : c[1])).append($('<span>').text(lang === 'en' ? c[4] : c[3]))));
    });
  }

  function renderWorlds() {
    var $t = $('#worldTabs').empty();
    $.each(WORLDS, function (i, w) {
      $t.append($('<button type="button" role="tab">').attr('data-i', i).toggleClass('active', i === worldIx).text(name(w)));
    });
    $('#worldImg').attr('alt', name(WORLDS[worldIx]));
    $('#mobGrid').empty().append($.map(MOBS, function (m) { return mon('mobs/mob_', m); }));
    $('#bossGrid').empty().append($.map(BOSSES, function (m) { return mon('bosses/boss_', m); }));
  }
  function mon(path, m) {
    return $('<div class="mon">').append($('<img class="px" loading="lazy" width="256" height="256">').attr({ src: 'img/' + path + m[0] + '.png', alt: name(m) })).append($('<span>').text(name(m)))[0];
  }

  function renderCards() {
    $('#cardGrid').empty().append($.map(CARDS, function (c) {
      return $('<div class="bcard">').append($('<img class="px" loading="lazy" width="256" height="256">').attr({ src: 'img/cards/card_' + c[0] + '.png', alt: '' })).append($('<b>').text(name(c)))[0];
    }));
    $('#skillGrid').empty().append($.map(SKILLS, function (c) {
      return $('<div class="skill">').append($('<img class="px" loading="lazy" width="256" height="256">').attr({ src: 'img/skills/' + c[0] + '.png', alt: '' })).append($('<b>').text(name(c)))[0];
    }));
  }

  function renderGallery() {
    $('#gallery').empty().append($.map(GALLERY, function (g, i) {
      return $('<button type="button">').attr({ 'data-i': i, 'aria-label': name(g) })
        .append($('<img class="px" loading="lazy" width="640" height="288">').attr({ src: 'img/thumbs/' + g[0] + '.webp', alt: name(g) }))[0];
    }));
  }

  function renderAll() { renderCine(); renderCities(); renderWorlds(); renderCards(); renderGallery(); renderBelt(); setupFx(); }

  /* ---------- Dil ---------- */
  $('[data-en]').each(function () { $(this).attr('data-tr', $(this).html()); });
  $('[data-en-ph]').each(function () { $(this).attr('data-tr-ph', $(this).attr('placeholder')); });
  function applyLang() {
    $('[data-en]').each(function () { $(this).html($(this).attr(lang === 'en' ? 'data-en' : 'data-tr')); });
    $('[data-en-ph]').each(function () { $(this).attr('placeholder', $(this).attr(lang === 'en' ? 'data-en-ph' : 'data-tr-ph')); });
    $('html').attr('lang', lang);
    $('.lang-btn').removeClass('active').filter('[data-lang="' + lang + '"]').addClass('active');
    $('#ryo').attr('alt', lang === 'en' ? 'Ryo, the hero of the game' : 'Ryo, oyunun kahramanı');
    renderAll();
    updateRank(true);
  }
  $('.lang-btn').on('click', function () {
    lang = $(this).data('lang');
    try { localStorage.setItem('sr-lang', lang); } catch (e) {}
    applyLang();
  });

  /* ---------- Portal açılışı ---------- */
  setTimeout(function () { $('body').addClass('intro-done'); }, reduce ? 0 : 1950);

  /* ---------- Menü ve rütbe göstergesi ---------- */
  var RANKS = ['G', 'F', 'E', 'D', 'C', 'B', 'A', 'S'];
  var RANK_COLORS = ['#62f0e2', '#62f0e2', '#7fe9c8', '#a8e5a0', '#d3dd88', '#efd076', '#f2c16d', '#ffd66b'];
  var lastRank = -1;
  function toast(r) {
    var $t = $('#toastRank').removeClass('show').html((lang === 'en' ? 'RANK UP! ' : 'RÜTBE YÜKSELDİ! ') + '<b>' + RANKS[Math.max(0, RANKS.indexOf(r) - 1)] + ' → ' + r + '</b>');
    void $t[0].offsetWidth; $t.addClass('show');
  }
  function updateRank(force) {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    var ix = Math.min(RANKS.length - 1, Math.floor(p * RANKS.length));
    var $r = $('#rankRing');
    $r[0].style.setProperty('--p', (p * 100).toFixed(1));
    if (ix !== lastRank || force) {
      $r[0].style.setProperty('--c', RANK_COLORS[ix]);
      $('#rankLetter').text(RANKS[ix]);
      if (lastRank !== -1 && ix > lastRank && !reduce) {
        $('#rank').removeClass('up'); void $('#rank')[0].offsetWidth; $('#rank').addClass('up');
        toast(RANKS[ix]);
      }
      lastRank = ix;
      $('#rank').attr('aria-label', (lang === 'en' ? 'Rank ' : 'Rütbe ') + RANKS[ix]);
    }
    $('#nav').toggleClass('solid', window.scrollY > 40);
  }
  var tick = false;
  $(window).on('scroll resize', function () {
    if (!tick) { tick = true; requestAnimationFrame(function () { updateRank(); tick = false; }); }
  });
  $('.navbar-nav a, .scroll-cue').on('click', function () {
    if (!reduce) { $('#flashRing').removeClass('go'); void $('#flashRing')[0].offsetWidth; $('#flashRing').addClass('go'); }
    var el = document.getElementById('menu');
    if (el && el.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(el).hide();
  });

  /* ---------- Hero: parçacıklar + hafif paralaks ---------- */
  (function () {
    var cv = document.getElementById('heroFx'); if (!cv || reduce) return;
    var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), ps = [], run = true, raf = 0;
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function mk(init) {
      return { x: Math.random() * W, y: init ? Math.random() * H : H + 10, s: 2 + Math.floor(Math.random() * 3) * 2, v: .25 + Math.random() * .7,
        a: Math.random() * 6.28, c: Math.random() < .72 ? '98,240,226' : '242,193,109', o: .25 + Math.random() * .6 };
    }
    size(); for (var i = 0; i < (W < 700 ? 28 : 60); i++) ps.push(mk(true));
    function frame() {
      if (!run) return;
      cx.clearRect(0, 0, W, H);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; p.y -= p.v; p.a += .02; p.x += Math.sin(p.a) * .4;
        if (p.y < -10) ps[i] = mk(false);
        cx.fillStyle = 'rgba(' + p.c + ',' + (p.o * (.6 + .4 * Math.sin(p.a * 2))).toFixed(2) + ')';
        cx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      }
      raf = requestAnimationFrame(frame);
    }
    frame();
    $(window).on('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        run = e[0].isIntersecting; if (run) { cancelAnimationFrame(raf); frame(); }
      }).observe(document.getElementById('hero'));
    }
    $('#hero').on('mousemove', function (ev) {
      var x = (ev.clientX / window.innerWidth - .5) * -14, y = (ev.clientY / window.innerHeight - .5) * -8;
      $('#heroBg').css('transform', 'translate(' + x + 'px,' + y + 'px)');
    });
  })();

  /* ---------- Ryo seçimi ---------- */
  $('.ryo-switch button').on('click', function () {
    var g = $(this).data('ryo');
    $('.ryo-switch button').removeClass('active'); $(this).addClass('active');
    $('#ryo').attr('src', 'img/chars/ryo_' + g + '_south.png');
  });

  /* ---------- Sinematik ---------- */
  $('#cineStrip').on('click', 'button', function () { showCine(+$(this).data('i')); });
  $('#cineImg').on('click', function () { showCine(cineIx + 1); }).css('cursor', 'pointer');

  /* ---------- Şehir rayı ---------- */
  var $rail = $('#cityRail');
  function slide(dir) { var w = $rail.find('.city').outerWidth(true); $rail.animate({ scrollLeft: $rail.scrollLeft() + dir * w }, reduce ? 0 : 350); }
  $('#cityPrev').on('click', function () { slide(-1); });
  $('#cityNext').on('click', function () { slide(1); });
  $rail.on('keydown', function (e) { if (e.key === 'ArrowRight') { slide(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { slide(-1); e.preventDefault(); } });
  (function () {
    var down = false, sx = 0, sl = 0, moved = 0;
    $rail.on('mousedown', function (e) { down = true; moved = 0; sx = e.pageX; sl = $rail.scrollLeft(); });
    $(window).on('mouseup', function () { down = false; $rail.removeClass('drag'); });
    $(window).on('mousemove', function (e) {
      if (!down) return; var d = e.pageX - sx; moved = Math.abs(d);
      if (moved > 4) $rail.addClass('drag');
      $rail.scrollLeft(sl - d);
    });
    $rail.on('dragstart', 'img', function (e) { e.preventDefault(); });
  })();

  /* ---------- Dünya sekmeleri ---------- */
  $('#worldTabs').on('click', 'button', function () {
    worldIx = +$(this).data('i');
    $('#worldTabs button').removeClass('active'); $(this).addClass('active');
    var $img = $('#worldImg');
    $img.attr({ src: 'img/shots/' + WORLDS[worldIx][0] + '.webp', alt: name(WORLDS[worldIx]) }).removeClass('glitch');
    void $img[0].offsetWidth; if (!reduce) $img.addClass('glitch');
  });

  /* ---------- Sayaçlar ---------- */
  var counted = false;
  function runCounters() {
    if (counted) return; counted = true;
    $('[data-count]').each(function () {
      var $b = $(this), to = +$b.data('count'), t0 = null;
      if (reduce) { $b.text(to); return; }
      (function step(ts) {
        if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1500), e = 1 - Math.pow(1 - k, 3);
        $b.text(Math.round(to * e)); if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { runCounters(); o.disconnect(); } }, { threshold: .35 }).observe(document.getElementById('counters'));
  } else { runCounters(); }

  /* ---------- Işık kutusu ---------- */
  var lbIx = 0, lastFocus = null;
  function lbShow(i) {
    lbIx = (i + GALLERY.length) % GALLERY.length;
    $('#lbImg').attr({ src: 'img/shots/' + GALLERY[lbIx][0] + '.webp', alt: name(GALLERY[lbIx]) });
    $('#lbCap').text((lbIx + 1) + ' / ' + GALLERY.length + '  ' + name(GALLERY[lbIx]));
  }
  function lbOpen(i) { lastFocus = document.activeElement; lbShow(i); $('#lb').prop('hidden', false); $('body').css('overflow', 'hidden'); $('#lbClose').trigger('focus'); }
  function lbClose() { $('#lb').prop('hidden', true); $('body').css('overflow', ''); if (lastFocus) lastFocus.focus(); }
  $('#gallery').on('click', 'button', function () { lbOpen(+$(this).data('i')); });
  $('#lbClose').on('click', lbClose);
  $('#lbPrev').on('click', function () { lbShow(lbIx - 1); });
  $('#lbNext').on('click', function () { lbShow(lbIx + 1); });
  $('#lb').on('click', function (e) { if (e.target === this) lbClose(); });
  $(document).on('keydown', function (e) {
    if ($('#lb').prop('hidden')) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIx - 1);
    if (e.key === 'ArrowRight') lbShow(lbIx + 1);
  });
  (function () {
    var x0 = null;
    $('#lb').on('touchstart', function (e) { x0 = e.originalEvent.touches[0].clientX; });
    $('#lb').on('touchend', function (e) {
      if (x0 === null) return; var d = e.originalEvent.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(d) > 50) lbShow(lbIx + (d < 0 ? 1 : -1));
    });
  })();

  /* ---------- E-posta kutusu (yalnızca görsel, veri toplamaz) ---------- */
  $('#notify').on('submit', function (e) {
    e.preventDefault();
    var v = $('#mail').val().trim(), ok = /^\S+@\S+\.\S+$/.test(v);
    $('#notifyMsg').css('color', ok ? '' : '#ff6b6b').text(ok
      ? (lang === 'en' ? 'The list opens when the game is released. Nothing was saved.' : 'Liste oyun çıkınca açılacak. Şimdilik hiçbir şey kaydedilmedi.')
      : (lang === 'en' ? 'Enter an e-mail address like name@mail.com.' : 'ad@posta.com biçiminde bir e-posta adresi yaz.'));
  });


  /* ---------- Canavar bandı ---------- */
  function renderBelt() {
    function fill(sel, list, path) {
      var $r = $(sel).empty(), i = 0;
      for (var k = 0; k < 2; k++) $.each(list, function (_, m) {
        $r.append($('<img class="px" alt="" loading="lazy" width="256" height="256">').attr('src', 'img/' + path + m[0] + '.png').css('--h', ((i++ * 0.17) % 1.1).toFixed(2) + 's'));
      });
    }
    fill('#beltA', MOBS, 'mobs/mob_'); fill('#beltB', BOSSES.concat(BOSSES), 'bosses/boss_');
  }

  /* ---------- Kaydırınca beliren öğeler + harf harf başlık ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    $.each(es, function (_, e) {
      if (!e.isIntersecting) return;
      var $el = $(e.target); io.unobserve(e.target);
      if ($el.hasClass('tw')) { $el.children().addClass('in'); return; }
      $el.addClass('in');
      if ($el.hasClass('num')) setTimeout(function () { $el.addClass('pulse'); }, 1500);
      if (!$el.hasClass('rv-type')) setTimeout(function () { $el.removeClass('rv in'); $el.css('--d', ''); }, 1600 + (parseInt($el[0].style.getPropertyValue('--d')) || 0));
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;

  function mark($els, kind, step) {
    $els.each(function (i) {
      var $e = $(this); if ($e.data('fx')) return; $e.data('fx', 1);
      $e.addClass('rv').attr('data-rv', kind).css('--d', Math.min(i * (step || 70), 560) + 'ms');
      if (io) io.observe(this); else $e.addClass('in');
    });
  }
  function setupFx() {
    if (reduce) return;
    $('.sec-title').not('.rv-type').each(function () {
      var $t = $(this); $t.addClass('rv-type').css('--n', Math.max(4, $t.text().length)).wrap('<div class="tw"></div>');
      if (io) io.observe(this.parentNode); else $t.addClass('in');
    });
    $('.sec-title.rv-type').each(function () { $(this).css('--n', Math.max(4, $(this).text().length)); });
    mark($('.sec-sub, #hikaye p, .story-end, .extras li, .h-sub'), 'up', 90);
    mark($('.ryo-stage'), 'left'); mark($('#cine'), 'zoom');
    mark($('#ozellikler .feat').parent(), 'up', 90);
    mark($('.city'), 'right', 110);
    mark($('.tabs button'), 'pop', 60); mark($('.world-view'), 'zoom');
    mark($('#mobGrid .mon'), 'pop', 28); mark($('#bossGrid .mon'), 'pop', 60);
    mark($('.bcard'), 'pop', 35); mark($('.skill'), 'pop', 50);
    mark($('#counters .num'), 'zoom', 110);
    mark($('.gallery button'), 'zoom', 45);
    mark($('.dev-photo'), 'left'); mark($('.dev > div:last-child'), 'right');
    mark($('.foot .col-lg-6'), 'up', 120);
    bindTilt();
  }

  /* ---------- 3B eğilme (fare ile) ---------- */
  var fine = window.matchMedia('(pointer: fine)').matches;
  function bindTilt() {
    if (!fine || reduce) return;
    $('.feat, .bcard, .skill, .num, .dev-photo, .mon, .ryo-stage').not('.tilt').addClass('tilt')
      .on('mousemove', function (e) {
        var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        $(this).removeClass('leave').css('transform', 'perspective(700px) rotateY(' + (x * 12).toFixed(1) + 'deg) rotateX(' + (-y * 12).toFixed(1) + 'deg) translateZ(6px)');
      })
      .on('mouseleave', function () { $(this).addClass('leave').css('transform', ''); });
  }

  /* ---------- İmleç izi ---------- */
  if (fine && !reduce) {
    var lastT = 0, cols = ['#62f0e2', '#62f0e2', '#f2c16d', '#ffffff'];
    $(document).on('mousemove', function (e) {
      var n = performance.now(); if (n - lastT < 45) return; lastT = n;
      var $d = $('<i class="trail">').css({ left: e.clientX - 4 + (Math.random() * 10 - 5), top: e.clientY - 4 + (Math.random() * 10 - 5), background: cols[Math.floor(Math.random() * cols.length)] }).appendTo('body');
      setTimeout(function () { $d.remove(); }, 720);
    });
  }

  /* ---------- Hero: yazı makinesi, şimşek, kaydırma paralaksı ---------- */
  if (!reduce) {
    var $tag = $('.tagline'), full = $tag.text();
    $tag.text('').addClass('typing');
    setTimeout(function () {
      var i = 0, iv = setInterval(function () {
        $tag.text(full.slice(0, ++i)); if (i >= full.length) { clearInterval(iv); setTimeout(function () { $tag.removeClass('typing'); }, 1800); }
      }, 55);
    }, 2300);
    (function zap() {
      setTimeout(function () {
        var f = document.getElementById('heroFlash'); f.classList.remove('zap'); void f.offsetWidth; f.classList.add('zap'); zap();
      }, 3000 + Math.random() * 4500);
    })();
    $(window).on('scroll', function () {
      var y = window.scrollY; if (y > window.innerHeight) return;
      $('.hero-inner').css({ transform: 'translateY(' + (y * .22) + 'px)', opacity: Math.max(0, 1 - y / (window.innerHeight * .8)) });
      $('#heroBg').css('margin-top', (y * .12) + 'px');
    });
  }

  /* ---------- Ryo'ya tıkla: zıpla + EXP ---------- */
  $('.ryo-stage').on('click', function (e) {
    if ($(e.target).closest('.ryo-switch').length) return;
    var $r = $('#ryo').removeClass('jump'); void $r[0].offsetWidth; if (!reduce) $r.addClass('jump');
    var off = $(this).offset(), msgs = ['+1 EXP', 'CRITICAL!', '+10 EXP', 'RANK UP?', '+1 SKILL'];
    $('<span class="floaty">').text(msgs[Math.floor(Math.random() * msgs.length)]).css({ left: e.pageX - off.left, top: e.pageY - off.top }).appendTo(this);
    var $f = $(this).find('.floaty').last(); setTimeout(function () { $f.remove(); }, 1150);
  });
  $('.ryo-switch button').on('click', function () { var $r = $('#ryo').removeClass('jump'); void $r[0].offsetWidth; if (!reduce) $r.addClass('jump'); });

  /* ---------- Düğme dalgası ---------- */
  $(document).on('click', '.btn-ghost, .notify button, .tabs button', function (e) {
    if (reduce) return;
    var r = this.getBoundingClientRect(), d = Math.max(r.width, r.height), $s = $('<span class="ripple">').css({ width: d, height: d, left: e.clientX - r.left - d / 2, top: e.clientY - r.top - d / 2 });
    $(this).append($s); setTimeout(function () { $s.remove(); }, 650);
  });

  /* ---------- Başlat ---------- */
  applyLang();
  updateRank(true);
});
