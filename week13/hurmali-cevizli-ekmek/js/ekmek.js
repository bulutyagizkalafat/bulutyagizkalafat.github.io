/* =========================================================
   ekmek.js: ekmek ve dilim çizimleri
   Resim dosyası kullanılmaz, her şey SVG kodu olarak üretilir.
   Dışarıya tek bir nesne açılır: Ekmek
   ========================================================= */
var Ekmek = (function () {
  'use strict';

  // Dilimin dış hattı (yaklaşık 204 x 190 birim)
  var HAT = 'M16 190Q3 190 3 176L7 88Q-7 62 13 39Q40 5 104 4Q168 5 193 39Q212 62 198 88L202 176Q202 190 189 190Z';

  // Aynı tohum (seed) her zaman aynı dilimi verir. Böylece çizim yerinde durur.
  function rastgele(tohum) {
    var s = tohum * 9301 + 49297;
    return function () {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  // Dilimin içinde birbirine çarpmayan noktalar bulur
  function noktalar(adet, r, dolu) {
    var sonuc = [], deneme = 0;
    while (sonuc.length < adet && deneme++ < 1500) {
      var y = 34 + r() * 134;
      var kenar = y < 62 ? 46 : 26;
      var x = kenar + r() * (204 - kenar * 2);
      var uzak = dolu.every(function (n) {
        return Math.hypot(n.x - x, n.y - y) > 23;
      });
      if (uzak) {
        var n = { x: x, y: y, a: Math.round(r() * 180), b: 0.85 + r() * 0.35 };
        dolu.push(n);
        sonuc.push(n);
      }
    }
    return sonuc;
  }

  // Tek tek malzeme çizimleri (merkezleri 0,0)
  var PARCA = {
    hurma: '<path d="M-14 1C-13-8 4-10 12-5 17 0 12 8 2 9-7 10-14 8-14 1Z" fill="#40101f"/><path d="M-8-2Q0-7 8-3" stroke="#8a3a50" stroke-width="2" fill="none" stroke-linecap="round"/>',
    ceviz: '<path d="M-11-2C-13-9-4-13 0-8 5-13 13-8 11-1 14 6 6 12 0 8-6 12-14 6-11-2Z" fill="#edc58a"/><path d="M0-7Q-2 0 0 7M-7-4Q-3-1-6 4M7-4Q3-1 6 4" stroke="#a9692d" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    findik: '<circle r="10" fill="#8a4a1f"/><circle r="7.6" fill="#f3d9ab"/><circle r="2" fill="#cfa365"/>',
    badem: '<path d="M-14 0Q-4-10 13 0 -4 10-14 0Z" fill="#fbe8c6" stroke="#9a5626" stroke-width="2.6" stroke-linejoin="round"/>',
    pekan: '<ellipse rx="14" ry="7.5" fill="#96501f"/><path d="M-12 0H12M-8-4Q0-1 8-4M-8 4Q0 1 8 4" stroke="#5a2a0d" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
    cikolata: '<rect x="-7" y="-7" width="14" height="14" rx="3" fill="#24100a"/><path d="M-3-3H3" stroke="#6e4433" stroke-width="2" stroke-linecap="round"/>',
    portakal: '<path d="M-9 3Q0-8 9 2" stroke="#ff8a1e" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
    incir: '<circle r="9.5" fill="#6b3f5e"/><circle r="6.6" fill="#d9727a"/><g fill="#ffe3b0"><circle cx="-2.500" cy="-2" r="1.100"/><circle cx="2.500" cy="-1" r="1.100"/><circle cy="3" r="1.100"/></g>'
  };

  function parca(ad, n) {
    return '<g transform="translate(' + n.x.toFixed(1) + ' ' + n.y.toFixed(1) + ') rotate(' + n.a + ') scale(' + n.b.toFixed(2) + ')">' + PARCA[ad] + '</g>';
  }

  // Dilimin üstüne sürülenler
  var USTLER = {
    yok: '',
    krem: surme('#fffdf6', '#e9dfc9'),
    tereyagi: '<path d="M20 34Q60 0 104 1 150 0 188 34 160 44 104 40 50 44 20 34Z" fill="#ffd95a"/><path d="M78-14 126-20 138 2 90 9Z" fill="#ffe98f"/><path d="M90 9 138 2V14L90 21Z" fill="#f2c335"/><path d="M78-14 90 9V21L78-2Z" fill="#e3b126"/>',
    tahin: surme('#d8a45c', '#b98036'),
    kaymak: surme('#ffffff', '#e4e4e4') + '<path d="M70 14Q100-4 136 12" stroke="#f0a01c" stroke-width="7" fill="none" stroke-linecap="round"/>'
  };
  function surme(renk, golge) {
    var yol = 'M8 52C0 20 52-10 104-9 158-10 208 20 198 52 194 70 180 68 176 56 172 46 160 48 158 62 155 84 138 82 136 62 134 48 120 48 116 58 110 72 96 70 93 56 90 46 76 46 73 62 70 90 50 86 49 62 48 48 36 46 32 56 27 70 11 68 8 52Z';
    return '<path d="' + yol + '" fill="' + golge + '" transform="translate(0 5)"/><path d="' + yol + '" fill="' + renk + '"/>';
  }

  // Bir dilimin ön yüzü
  function yuz(tohum, secim) {
    var s = $.extend({ citir: 'ceviz', hurma: 9, ekstra: [], ust: 'yok' }, secim);
    var r = rastgele(tohum), dolu = [], h = '', i;

    h += '<path d="' + HAT + '" fill="#6b2d14"/>';
    h += '<path d="' + HAT + '" fill="#b8702f" transform="translate(9 9.500) scale(.912 .905)"/>';
    // ekmek içi gözenekleri
    for (i = 0; i < 34; i++) {
      var y = 26 + r() * 150, k = y < 60 ? 44 : 20;
      h += '<ellipse cx="' + (k + r() * (204 - 2 * k)).toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (1.5 + r() * 3).toFixed(1) + '" ry="' + (1 + r() * 1.6).toFixed(1) + '" fill="' + (i % 3 ? '#99561f' : '#d08d4a') + '"/>';
    }
    noktalar(s.hurma, r, dolu).forEach(function (n) { h += parca('hurma', n); });
    noktalar(7, r, dolu).forEach(function (n) { h += parca(s.citir, n); });
    s.ekstra.forEach(function (ad) {
      noktalar(4, r, dolu).forEach(function (n) { h += parca(ad, n); });
    });
    return h + '<g class="ust-katman">' + (USTLER[s.ust] || '') + '</g>';
  }

  // Kalınlığı olan dilim: dış hat, sağa doğru kaydırılarak üst üste çizilir
  function kalinDilim(tohum, dx, dy) {
    var h = '', n = 20, r = rastgele(tohum + 50);
    for (var k = n; k > 0; k--) {
      h += '<path d="' + HAT + '" fill="url(#kabuk)" transform="translate(' + (dx * k / n).toFixed(1) + ' ' + (dy * k / n).toFixed(1) + ')"/>';
    }
    // kabuğun üstündeki cevizler
    for (var c = 0; c < 2; c++) {
      h += '<g transform="translate(' + (62 + c * 62 + r() * 34 + dx * 0.6).toFixed(0) + ' ' + (9 + dy * 0.6).toFixed(0) + ') scale(.75 .5)">' + PARCA.ceviz + '</g>';
    }
    return h + yuz(tohum, {});
  }

  return { PARCA: PARCA, yuz: yuz, kalinDilim: kalinDilim, HAT: HAT };
})();
