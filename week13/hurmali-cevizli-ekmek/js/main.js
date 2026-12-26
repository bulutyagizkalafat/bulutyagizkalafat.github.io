/* =========================================================
   main.js: sitenin temel işlevleri (jQuery 3.7.1)
   Görsel efektler animasyon.js, oyun ise oyun.js içindedir.
   1 Menü   2 Sayaç   3 Ekmeği kesme   4 Karşılaştırma
   5 Malzemeler   6 Tarif adımları   7 Dilim tasarlama
   8 Test   9 Sık sorulanlar   10 Kutlama duvarı
   ========================================================= */
$(function () {
  'use strict';

  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (azHareket) { $.fx.off = true; }

  // Tarayıcı hafızası kapalıysa site yine de çalışsın
  var hafiza = {
    oku: function (ad, yedek) {
      try { return JSON.parse(localStorage.getItem(ad)) || yedek; } catch (e) { return yedek; }
    },
    yaz: function (ad, veri) {
      try { localStorage.setItem(ad, JSON.stringify(veri)); } catch (e) { /* hafıza kapalı */ }
    }
  };

  function ikiHane(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 1. MENÜ ---------- */
  var $menu = $('#menu'), $menuDugme = $('#menuDugme');

  $menuDugme.on('click', function () {
    var acik = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !acik).text(acik ? 'Menü' : 'Kapat');
    $menu.stop(true, true).slideToggle(200);
  });

  // Ses efektleri düğmesi (ses.js)
  $('#sesDugme').on('click', function () {
    var acik = Ses.degistir();
    $(this).attr('aria-pressed', acik).text(acik ? 'Ses açık' : 'Ses kapalı');
  });

  // Sayfa içi bağlantılarda yumuşak kaydırma
  $('a[href^="#"]').on('click', function (e) {
    var $hedef = $(this.getAttribute('href'));
    if (!$hedef.length) { return; }
    e.preventDefault();
    if ($menuDugme.attr('aria-expanded') === 'true') {
      $menuDugme.attr('aria-expanded', false).text('Menü');
      $menu.hide();
    }
    $('html, body').stop().animate({ scrollTop: $hedef.offset().top - 58 }, 600);
    $hedef.attr('tabindex', -1)[0].focus({ preventScroll: true });
  });

  // Hangi bölümdeysek menüde o bağlantı işaretlenir
  if ('IntersectionObserver' in window) {
    var bolumGozcu = new IntersectionObserver(function (kayitlar) {
      kayitlar.forEach(function (k) {
        if (k.isIntersecting) {
          $menu.find('a').removeClass('etkin').filter('[href="#' + k.target.id + '"]').addClass('etkin');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $('main > section').each(function () { bolumGozcu.observe(this); });
  }

  /* ---------- 2. SAYAÇ ---------- */
  // Her rakam ayrı bir kutudur. Değişen rakam yukarı kayar, yenisi alttan gelir.
  function rakamlariYaz($birim, deger) {
    var yazi = ikiHane(deger), $haneler = $birim.find('.hane');
    if ($haneler.length !== yazi.length) {
      $birim.find('.haneler').html(new Array(yazi.length + 1).join('<span class="hane"></span>'));
      $haneler = $birim.find('.hane');
    }
    $haneler.each(function (i) {
      if ($(this).data('r') === yazi[i]) { return; }
      $(this).data('r', yazi[i]).find('b').addClass('giden').on('animationend', function () { $(this).remove(); });
      if (azHareket) { $(this).empty(); }
      $('<b>').text(yazi[i]).appendTo(this);
    });
  }
  $.each(['gün', 'saat', 'dakika', 'saniye'], function (_, ad) {
    $('<div class="birim-kutu">').append('<div class="haneler">', $('<span>').text(ad)).appendTo('#sayac');
  });

  function sayaciYaz() {
    var simdi = new Date(), yil = simdi.getFullYear(), hedef;
    var bugun = simdi.getMonth() === 11 && simdi.getDate() === 22;
    if (bugun) { hedef = new Date(yil, 11, 23); }
    else {
      hedef = new Date(yil, 11, 22);
      if (simdi > hedef) { hedef = new Date(yil + 1, 11, 22); }
    }
    var sn = Math.floor((hedef - simdi) / 1000);
    var degerler = [Math.floor(sn / 86400), Math.floor(sn / 3600) % 24, Math.floor(sn / 60) % 60, sn % 60];
    $('#sayacBaslik').text(bugun ? 'Bugün kutluyoruz! Günün bitmesine' : 'Bir sonraki kutlamaya');
    $('#sayac .birim-kutu').each(function (i) { rakamlariYaz($(this), degerler[i]); }).first().toggle(!bugun);
  }
  sayaciYaz();
  setInterval(sayaciYaz, 1000);

  /* ---------- 3. EKMEĞİ KESME ---------- */
  var BILGILER = [
    ['Mayasız kabarır', 'Bu ekmekte maya yok. Hamuru karbonat kabartır, o yüzden karıştırıp doğrudan fırına verirsin.'],
    ['İskoçya’dan yola çıktı', 'Kökeni İskoç çay ekmeklerine bağlanıyor. İngiltere’de melas ya da altın şurupla tatlandırılır.'],
    ['1920’lerin yıldızı', 'Amerikan yemek kitaplarında 1920’lerde görünmeye başladı ve on yıl içinde klasik oldu.'],
    ['Kutudan çıkan ekmek', '1930’larda konserve kutusunda satılıyordu. Dilimler bu yüzden yusyuvarlaktı.'],
    ['Karbonatın gizli işi', 'Karbonat yalnız kabartmaz. Kaynar suyla birlikte hurmanın kabuğunu da yumuşatır.'],
    ['İki doğum günü var', 'Asıl kutlama 22 Aralık’ta. Bazı takvimlerde 8 Eylül de aynı ekmeğin günü.'],
    ['Ceviz kuruyemiş mi?', 'Mutfakta evet. Botanikte ise ceviz, erik ve şeftali gibi eriksi meyvelerle birlikte anılır.'],
    ['Ertesi gün daha güzel', 'Bir gece sarılı bekleyen ekmek daha kolay dilimlenir, hurmanın tadı da içine iyice yayılır.']
  ];
  var DX = 40, DY = -7, kesilen = 0, $ekmek = $('#ekmek');

  function ekmegiCiz() {
    var h = '<defs><linearGradient id="kabuk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="190">' +
      '<stop offset="0" stop-color="#a14d1f"/><stop offset=".25" stop-color="#7f3716"/><stop offset="1" stop-color="#4f1f0e"/></linearGradient></defs>';
    // masadaki gölge
    h += '<path d="M20 418 330 366 690 300 890 300 870 330 545 372 250 424Z" fill="#06402f" opacity=".55"/>';
    // arkadan öne doğru çiz
    for (var i = BILGILER.length - 1; i >= 0; i--) {
      h += '<g class="d-dilim" data-no="' + i + '">' + Ekmek.kalinDilim(i + 3, DX - 2, DY) + '</g>';
      if (i === 0) {
        h += '<g id="bicakYer"><g id="bicak"><path d="M-6 60H14V330Q-6 318-6 290Z" fill="#eef2f3"/><path d="M8 60H14V330L8 326Z" fill="#b9c4c7"/><rect x="-9" y="-62" width="26" height="126" rx="11" fill="#3d1023"/><circle cx="4" cy="-36" r="4" fill="#f7b32b"/><circle cx="4" cy="30" r="4" fill="#f7b32b"/></g></g>';
      }
    }
    // SVG etiketleri jQuery ile tek seferde yerleştirilir
    $ekmek.html(h);
    dilimleriYerlestir();
  }

  function dilimleriYerlestir() {
    $ekmek.find('.d-dilim').each(function () {
      var i = +$(this).data('no');
      var x = 330 + i * DX, y = 172 + i * DY;
      if (i < kesilen) {               // kesilmiş dilim: sola kayar ve hafifçe yatar
        x = 16 + i * 46; y = 236 - i * 8;
        $(this).css('transform', 'translate(' + x + 'px,' + y + 'px) rotate(-7deg)');
      } else {
        $(this).css('transform', 'translate(' + x + 'px,' + y + 'px) rotate(0deg)');
      }
    });
  }

  function bilgiGoster(no) {
    $('#bilgiBaslik').text(BILGILER[no][0]);
    $('#bilgiYazi').text(BILGILER[no][1]);
    $('#kalan').text(kesilen + ' / ' + BILGILER.length + ' dilim kesildi');
    $('#kes').text(kesilen === BILGILER.length ? 'Yeni ekmek çıkar' : 'Bir dilim kes');
  }

  function kes() {
    if (kesilen === BILGILER.length) {
      kesilen = 1;
      dilimleriYerlestir();
      bilgiGoster(0);
      return;
    }
    var no = kesilen++;
    // bıçak, kesilecek yere iner
    $('#bicakYer').attr('data-x', 330 + (no + 1) * DX + 40).attr('transform', 'translate(' + (330 + (no + 1) * DX + 100) + ' ' + (40 + no * DY) + ')');
    var $bicak = $('#bicak').removeClass('kes');
    if ($bicak[0]) { $bicak[0].getBoundingClientRect(); }   // animasyonu baştan başlat
    $bicak.addClass('kes');
    setTimeout(dilimleriYerlestir, azHareket ? 0 : 260);
    $(document).trigger('dilim:kesildi');
    $('#bilgiMetin').stop(true, true).fadeOut(130, function () {
      bilgiGoster(no);
      $(this).fadeIn(220);
    });
  }

  kesilen = 1;
  ekmegiCiz();
  bilgiGoster(0);
  $('#kes').on('click', kes);
  $ekmek.css('cursor', 'pointer').on('click', kes);

  /* ---------- 4. HURMA - CEVİZ KARŞILAŞTIRMASI ---------- */
  var DEGERLER = [
    ['Enerji', 277, 654, ' kcal'],
    ['Şeker', 66.5, 2.6, ' g'],
    ['Yağ', 0.2, 65.2, ' g'],
    ['Protein', 1.8, 15.2, ' g'],
    ['Lif', 6.7, 6.7, ' g']
  ];
  function sayi(n) { return String(n).replace('.', ','); }

  $.each(DEGERLER, function (_, d) {
    var enBuyuk = Math.max(d[1], d[2]);
    $('<div class="satir">').append(
      $('<b>').text(d[0]),
      $('<div class="cubuk h">').append($('<span>').text(sayi(d[1]) + d[3]), $('<div class="yol">').append($('<i>').data('en', d[1] / enBuyuk * 100))),
      $('<div class="cubuk c">').append($('<span>').text(sayi(d[2]) + d[3]), $('<div class="yol">').append($('<i>').data('en', d[2] / enBuyuk * 100)))
    ).appendTo('#kelebek');
  });
  function cubuklariAc() {
    $('#kelebek i').each(function () { $(this).css('width', $(this).data('en') + '%'); });
  }
  if ('IntersectionObserver' in window) {
    var cubukGozcu = new IntersectionObserver(function (k) {
      if (k[0].isIntersecting) { cubuklariAc(); cubukGozcu.disconnect(); }
    }, { threshold: 0.2 });
    cubukGozcu.observe($('#kelebek')[0]);
  } else { cubuklariAc(); }

  /* ---------- 5. MALZEMELER ---------- */
  // [ad, gram ölçüsü, gram birimi, bardak ölçüsü, bardak birimi]
  var MALZEMELER = [
    ['Çekirdeksiz hurma, doğranmış', 200, 'g', 1.5, 'su bardağı'],
    ['Kaynar su', 240, 'ml', 1.25, 'su bardağı'],
    ['Karbonat', 1, 'çay kaşığı', 1, 'çay kaşığı'],
    ['Tereyağı, yumuşak', 60, 'g', 4, 'yemek kaşığı'],
    ['Esmer şeker', 125, 'g', 0.75, 'su bardağı'],
    ['Yumurta', 1, 'adet', 1, 'adet'],
    ['Vanilya özütü', 1, 'çay kaşığı', 1, 'çay kaşığı'],
    ['Un', 210, 'g', 1.75, 'su bardağı'],
    ['Tarçın', 1, 'çay kaşığı', 1, 'çay kaşığı'],
    ['Tuz', 0.5, 'çay kaşığı', 0.5, 'çay kaşığı'],
    ['Ceviz içi, iri kırılmış', 100, 'g', 1, 'su bardağı']
  ];
  var ekmekSayisi = 1, birim = 'gram';

  // 1.75 yerine 1¾ yaz
  function kesirli(n) {
    var tam = Math.floor(n), kesir = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[n - tam];
    return (tam || !kesir ? tam : '') + kesir;
  }

  $.each(MALZEMELER, function (i, m) {
    $('<li>').append($('<label>').append(
      $('<input type="checkbox">').attr('id', 'mlz' + i),
      $('<span>').text(m[0]),
      $('<span class="miktar">')
    )).appendTo('#malzemeListe');
  });

  function malzemeleriYaz() {
    $('#malzemeListe .miktar').each(function (i) {
      var m = MALZEMELER[i], b = birim === 'bardak';
      $(this).text(kesirli((b ? m[3] : m[1]) * ekmekSayisi) + ' ' + (b ? m[4] : m[2]));
    });
    $('#adet').text(ekmekSayisi + ' ekmek');
    $('#azalt').prop('disabled', ekmekSayisi === 1);
    $('#artir').prop('disabled', ekmekSayisi === 6);
  }
  $('#azalt').on('click', function () { ekmekSayisi--; malzemeleriYaz(); });
  $('#artir').on('click', function () { ekmekSayisi++; malzemeleriYaz(); });
  $('.birim button').on('click', function () {
    birim = $(this).data('birim');
    $('.birim button').attr('aria-pressed', false);
    $(this).attr('aria-pressed', true);
    malzemeleriYaz();
  });
  malzemeleriYaz();

  /* ---------- 6. TARİF ADIMLARI ---------- */
  // [başlık, açıklama, zamanlayıcı (dakika), fırın yazısı, kabarma, renk]
  var ADIMLAR = [
    ['Hurmayı ıslat', 'Doğranmış hurmanın üstüne karbonatı serp, kaynar suyu dök ve karıştır. 10 dakika beklesin. Kaynar suya dikkat et.', 10, 'Hurmalar yumuşuyor.', 0.3, '#8b4a55'],
    ['Fırını ve kalıbı hazırla', 'Fırını 175 °C’ye ayarla (alt üst, fansız). 23 x 13 cm’lik ekmek kalıbını yağla ve pişirme kâğıdı ser.', 0, 'Fırın ısınıyor.', 0.3, '#8b4a55'],
    ['Islak karışımı çırp', 'Tereyağı ile esmer şekeri açık renk olana kadar çırp. Yumurtayı ve vanilyayı ekle.', 0, 'Hamurun temeli hazır.', 0.42, '#e0ac68'],
    ['Birleştir', 'Un, tuz ve tarçını ekle. Hurmayı suyuyla birlikte kat. Un kaybolunca karıştırmayı bırak, sonra cevizi ekle.', 0, 'Hamur kalıba girmeye hazır.', 0.55, '#cf9350'],
    ['Pişir', 'Orta rafta yaklaşık 60 dakika pişir. 50. dakikada ortasına kürdan batır, temiz çıkıyorsa olmuştur.', 60, 'Kabarıyor ve kızarıyor.', 1, '#8f451a'],
    ['Dinlendir', 'Kalıpta 15 dakika bekletip tele al. Soğumadan dilimlersen ufalanır.', 15, 'Hazır! Sabret, biraz soğusun.', 1, '#a9561f']
  ];

  $('#firin').html(
    '<rect x="2" y="2" width="416" height="216" rx="18" fill="#59203a"/>' +
    '<rect x="26" y="24" width="368" height="172" rx="12" fill="#1f0711"/>' +
    '<rect class="isik" x="26" y="24" width="368" height="172" rx="12" fill="#f79a2e" opacity=".1"/>' +
    '<path d="M26 172H394M80 172V180M160 172V180M260 172V180M340 172V180" stroke="#a98994" stroke-width="4"/>' +
    '<path class="hamur" d="M112 132Q92 92 130 68 160 48 210 48 260 48 290 68 328 92 308 132Z" fill="#8b4a55"/>' +
    '<path d="M100 104H320L306 168Q305 171 300 171H120Q115 171 114 168Z" fill="#c9ced2"/>' +
    '<path d="M94 100H326V109H94Z" fill="#eef1f2"/>'
  );

  $.each(ADIMLAR, function (i, a) {
    var id = 'adim' + i;
    var $ic = $('<div class="adim-ic">').attr('id', id).append($('<p>').text(a[1]));
    if (a[2]) { $ic.append(zamanlayici(a[2])); }
    $ic.append($('<div class="dugmeler">').append(
      $('<button type="button" class="dugme tamam">').text(i === ADIMLAR.length - 1 ? 'Bitirdim' : 'Tamam, sıradaki')
    ));
    $('<li>').append(
      $('<button type="button" class="adim-bas" aria-expanded="false">').attr('aria-controls', id).text(a[0]), $ic
    ).appendTo('#adimlar');
  });

  function adimAc(no) {
    var $li = $('#adimlar li');
    $li.each(function (i) {
      var acik = i === no;
      $(this).children('.adim-bas').attr('aria-expanded', acik);
      $(this).children('.adim-ic').stop(true, true)[acik ? 'slideDown' : 'slideUp'](220);
    });
    if (no < 0) { return; }
    var a = ADIMLAR[no];
    $('#firinDurum').text(a[3]);
    $('#firin .hamur').css({ transform: 'scaleY(' + a[4] + ')', fill: a[5] });
    $('#firin .isik').css('opacity', no === 4 ? 1 : no === 0 ? 0.1 : 0.45);
  }
  $('#adimlar').on('click', '.adim-bas', function () {
    adimAc($(this).attr('aria-expanded') === 'true' ? -1 : $(this).parent().index());
  }).on('click', '.tamam', function () {
    var $li = $(this).closest('li').addClass('bitti'), no = $li.index();
    if (no < ADIMLAR.length - 1) { adimAc(no + 1); }
    else { adimAc(-1); $(document).trigger('tarif:bitti'); $('#firinDurum').text('Afiyet olsun! Ekmeğin masaya hazır.'); }
  });
  adimAc(0);

  // Zamanlayıcı: bitiş saatini tutar, sekme arka planda kalsa da şaşmaz
  function zamanlayici(dakika) {
    var toplam = dakika * 60, kalan = toplam, bitis = 0, saat = null;
    var $saat = $('<p class="saat" role="timer">');
    var $basla = $('<button type="button" class="dugme bos">').text('Süreyi başlat');
    var $sifir = $('<button type="button" class="dugme bos">').text('Sıfırla');

    function yaz() { $saat.text(ikiHane(Math.floor(kalan / 60)) + ':' + ikiHane(kalan % 60)); }
    function dur() { clearInterval(saat); saat = null; }

    $basla.on('click', function () {
      if (saat) { dur(); $basla.text('Devam et'); return; }
      if (kalan <= 0) { kalan = toplam; }
      bitis = Date.now() + kalan * 1000;
      $basla.text('Duraklat');
      saat = setInterval(function () {
        kalan = Math.max(0, Math.round((bitis - Date.now()) / 1000));
        yaz();
        if (kalan === 0) { dur(); $saat.text('Süre doldu!'); $basla.text('Yeniden başlat'); }
      }, 250);
    });
    $sifir.on('click', function () { dur(); kalan = toplam; yaz(); $basla.text('Süreyi başlat'); });
    yaz();
    return $('<div>').append($saat, $('<div class="dugmeler">').append($basla, $sifir));
  }

  /* ---------- 7. DİLİM TASARLAMA ---------- */
  var CITIR = { ceviz: 'Ceviz', findik: 'Fındık', badem: 'Badem', pekan: 'Pekan cevizi' };
  var UST = { yok: 'Sade', krem: 'Krem peynir', tereyagi: 'Tereyağı', tahin: 'Tahin', kaymak: 'Bal kaymak' };
  var EKSTRA = { cikolata: 'Bitter çikolata', portakal: 'Portakal kabuğu', incir: 'Kuru incir' };
  var tasarim = { citir: 'ceviz', ust: 'krem', ekstra: [], hurma: 9 };

  function secenekler(kutu, liste, tur, ad) {
    $.each(liste, function (deger, yazi) {
      $('<label>').append(
        $('<input>').attr({ type: tur, name: ad, value: deger, id: ad + '-' + deger }),
        $('<span>').text(yazi)
      ).appendTo(kutu);
    });
  }
  secenekler('#secCitir', CITIR, 'radio', 'citir');
  secenekler('#secUst', UST, 'radio', 'ust');
  secenekler('#secEkstra', EKSTRA, 'checkbox', 'ekstra');

  function dilimAdi(t) {
    var parcalar = [t.hurma > 12 ? 'Bol hurmalı' : t.hurma < 6 ? 'Az hurmalı' : 'Hurmalı'];
    parcalar.push({ ceviz: 'cevizli', findik: 'fındıklı', badem: 'bademli', pekan: 'pekan cevizli' }[t.citir]);
    $.each(t.ekstra, function (_, e) {
      parcalar.push({ cikolata: 'çikolatalı', portakal: 'portakallı', incir: 'incirli' }[e]);
    });
    var ust = { yok: '', krem: ', üstü krem peynirli', tereyagi: ', üstü tereyağlı', tahin: ', üstü tahinli', kaymak: ', üstü bal kaymaklı' }[t.ust];
    return parcalar.join(' ') + ' ekmek' + ust;
  }
  function tasarimCiz() {
    $('#dilim').html(Ekmek.yuz(7, tasarim));
    $('#dilimAd').text(dilimAdi(tasarim));
  }
  function formuDoldur() {
    $('#citir-' + tasarim.citir + ', #ust-' + tasarim.ust).prop('checked', true);
    $('#secEkstra input').each(function () { this.checked = tasarim.ekstra.indexOf(this.value) > -1; });
    $('#hurmaMiktar').val(tasarim.hurma);
    tasarimCiz();
  }
  $('#tasarimForm').on('input change', function (e) {
    if (e.type === 'change' && e.target.type === 'range') { return; }
    if (e.type === 'input' && e.target.type !== 'range') { return; }
    tasarim = {
      citir: $('[name=citir]:checked').val(),
      ust: $('[name=ust]:checked').val(),
      ekstra: $('[name=ekstra]:checked').map(function () { return this.value; }).get(),
      hurma: +$('#hurmaMiktar').val()
    };
    tasarimCiz();
    $(document).trigger('tasarim:degisti', [e.target.type === 'range' ? 'hurma' : e.target.name]);
  }).on('submit', function (e) { e.preventDefault(); });

  function birini(nesne) { var a = Object.keys(nesne); return a[Math.floor(Math.random() * a.length)]; }
  $('#surpriz').on('click', function () {
    var onceki = dilimAdi(tasarim);
    do {
      tasarim = {
        citir: birini(CITIR), ust: birini(UST), hurma: 4 + Math.floor(Math.random() * 12),
        ekstra: Object.keys(EKSTRA).filter(function () { return Math.random() < 0.4; })
      };
    } while (dilimAdi(tasarim) === onceki);
    formuDoldur();
    $(document).trigger('tasarim:degisti', ['hepsi']);
  });
  formuDoldur();

  /* ---------- 8. TEST ---------- */
  // [soru, şıklar, doğru şıkkın sırası, açıklama]
  var SORULAR = [
    ['Hurmalı Cevizli Ekmek Günü ne zaman kutlanır?', ['14 Şubat', '22 Aralık', '1 Mayıs'], 1, 'Her yıl 22 Aralık. Bazı takvimlerde 8 Eylül de geçer.'],
    ['Bu ekmeği ne kabartır?', ['Yaş maya', 'Ekşi maya', 'Karbonat'], 2, 'Karbonat kabartır. Maya olmadığı için “hızlı ekmek” sayılır.'],
    ['Kökeni genellikle nereye bağlanır?', ['İskoçya', 'Japonya', 'Brezilya'], 0, 'İskoç çay ekmeklerine bağlanır. Amerika’da ise 1920’lerde yayıldı.'],
    ['1930’larda hangi ambalajda satılıyordu?', ['Cam kavanoz', 'Konserve kutusu', 'Bez torba'], 1, 'Konserve kutusunda pişirilip satılıyordu.'],
    ['100 gramda hurma ile ceviz hangisinde eşittir?', ['Lif', 'Yağ', 'Şeker'], 0, 'İkisinde de yaklaşık 6,7 gram lif var.'],
    ['Ekmek kaç derecede pişer?', ['100 °C', '175 °C', '250 °C'], 1, '175 °C’de, yaklaşık bir saat.']
  ];
  var soruNo = 0, cevaplar = [];

  function puanCiz() {
    $('#puan').html($.map(SORULAR, function (_, i) {
      return '<i class="' + (cevaplar[i] === undefined ? '' : cevaplar[i] ? 'd' : 'y') + '"></i>';
    }).join(''));
  }
  function soruCiz() {
    var s = SORULAR[soruNo], $siklar = $('<div class="siklar">');
    $.each(s[1], function (i, yazi) {
      $('<button type="button">').text(yazi).on('click', function () { cevapla(i); }).appendTo($siklar);
    });
    $('#testKutu').empty().append($('<p class="soru">').text(s[0]), $siklar);
    puanCiz();
  }
  function cevapla(secilen) {
    var s = SORULAR[soruNo], dogru = secilen === s[2];
    cevaplar[soruNo] = dogru;
    $('.siklar button').prop('disabled', true).eq(s[2]).addClass('dogru');
    if (!dogru) { $('.siklar button').eq(secilen).addClass('yanlis'); }
    $(document).trigger('test:cevap', [dogru]);
    puanCiz();
    $('#testKutu').append(
      $('<p class="geri">').text((dogru ? 'Doğru! ' : 'Yanlış. ') + s[3]),
      $('<button type="button" class="dugme">').text(soruNo < SORULAR.length - 1 ? 'Sonraki soru' : 'Sonucu gör').on('click', function () {
        soruNo++;
        if (soruNo < SORULAR.length) { soruCiz(); } else { sonucCiz(); }
      })
    );
    $('#testKutu .dugme')[0].focus({ preventScroll: true });
  }
  function sonucCiz() {
    var d = cevaplar.filter(Boolean).length;
    var yorum = d === 6 ? 'Kusursuz. Fırının anahtarı artık sende.' :
      d >= 4 ? 'Çok iyi. Bir dilim daha hak ettin.' : 'Hamur biraz daha dinlensin. Sayfaya göz atıp yeniden dene.';
    $('#testKutu').empty().append(
      $('<p class="sonuc-puan">').text(d + '/' + SORULAR.length),
      $('<p class="geri">').text(yorum),
      $('<button type="button" class="dugme">').text('Baştan çöz').on('click', function () {
        soruNo = 0; cevaplar = []; soruCiz();
      })
    );
    $(document).trigger('test:bitti');
  }
  soruCiz();

  /* ---------- 9. SIK SORULANLAR ---------- */
  $('#akordiyon').on('click', 'button', function () {
    var $b = $(this), acik = $b.attr('aria-expanded') === 'true';
    $('#akordiyon button').attr('aria-expanded', false);
    $('#akordiyon .cevap').stop(true, true).slideUp(220);
    if (!acik) {
      $b.attr('aria-expanded', true).parent().next('.cevap').stop(true, true).slideDown(220);
    }
  });

  /* ---------- 10. KUTLAMA DUVARI ---------- */
  var ANAHTAR = 'hurmaliEkmekKartlari', kartlar = hafiza.oku(ANAHTAR, []);
  if (!Array.isArray(kartlar)) { kartlar = []; }

  function kartlariCiz() {
    var $liste = $('#kartlar').empty();
    $('#bosDuvar').toggle(kartlar.length === 0);
    $.each(kartlar, function (i, k) {
      // .text() kullanıldığı için yazılan HTML kodu çalışmaz, sadece yazı olarak görünür
      $('<li>').append(
        '<svg viewBox="-20 -46 250 262" aria-hidden="true">' + Ekmek.yuz(7, k.dilim) + '</svg>',
        $('<p>').text(k.mesaj),
        $('<p class="kimden">').text(k.ad),
        $('<button type="button">').text('Kartı kaldır').attr('aria-label', k.ad + ' adlı kişinin kartını kaldır').on('click', function () {
          kartlar.splice(i, 1);
          hafiza.yaz(ANAHTAR, kartlar);
          kartlariCiz();
        })
      ).appendTo($liste);
    });
  }

  function denetle(alan, enAz, uyari) {
    var $a = $(alan), hatali = $.trim($a.val()).length < enAz;
    $a.toggleClass('hatali', hatali).attr('aria-invalid', hatali);
    $(alan + 'Hata').text(hatali ? uyari : '');
    return !hatali;
  }
  $('#mesaj').on('input', function () {
    $('#sayi').text((140 - this.value.length) + ' karakter kaldı');
  });
  $('#kartForm').on('submit', function (e) {
    e.preventDefault();
    var adTamam = denetle('#ad', 2, 'Adını en az 2 harfle yaz.');
    var mesajTamam = denetle('#mesaj', 5, 'En az 5 harflik bir mesaj yaz.');
    if (!adTamam || !mesajTamam) { $('#kartForm .hatali').first().trigger('focus'); return; }
    kartlar.unshift({ ad: $.trim($('#ad').val()), mesaj: $.trim($('#mesaj').val()), dilim: $.extend(true, {}, tasarim) });
    kartlar = kartlar.slice(0, 24);
    hafiza.yaz(ANAHTAR, kartlar);
    this.reset();
    $('#mesaj').trigger('input');
    kartlariCiz();
    $(document).trigger('kart:asildi');
  });
  kartlariCiz();
});
