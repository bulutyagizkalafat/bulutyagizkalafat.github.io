$(function () {

  const ANAHTAR = 'siparis-notlari';
  const LIMIT = 40;

  // Açık ve toplam not sayısını yeniden hesaplar
  function say() {
    const toplam = $('#liste li').length;
    const biten = $('#liste li.bitti').length;
    $('#toplamNot').text(toplam);
    $('#kalan').text(toplam - biten);
    $('#bitenleriSil').toggle(biten > 0);
  }

  // Ek görev: notları tarayıcı belleğine (localStorage) kaydeder
  function kaydet() {
    const notlar = $('#liste li').map(function () {
      return { metin: $(this).find('.metin').text(), bitti: $(this).hasClass('bitti') };
    }).get();
    try { localStorage.setItem(ANAHTAR, JSON.stringify(notlar)); } catch (e) {}
  }

  function satirYap(metin, bitti) {
    const satir = $('<li></li>').toggleClass('bitti', !!bitti);
    satir.append($('<span class="metin"></span>').text(metin));
    satir.append('<button type="button" class="sil">Sil</button>');
    return satir;
  }

  function uyariGoster(yazi) {
    $('#uyari').stop(true, true).text(yazi).slideDown(200).delay(1500).slideUp(200);
  }

  // Sayfa açılınca kayıtlı notları geri yükler
  try {
    const kayitli = JSON.parse(localStorage.getItem(ANAHTAR) || '[]');
    kayitli.forEach(function (n) { satirYap(n.metin, n.bitti).appendTo('#liste'); });
  } catch (e) {}
  say();

  // Ek görev: kalan karakter sayısı
  $('#yeni').on('input', function () {
    const kalan = LIMIT - $(this).val().length;
    $('#harf').text(kalan);
    $('.sayac').toggleClass('az', kalan <= 5);
  });

  // Form gönderilince yeni not eklenir
  $('#form').on('submit', function (olay) {
    olay.preventDefault();
    const metin = $('#yeni').val().trim();

    if (metin === '') {
      uyariGoster('Boş not eklenemez.');
      return;
    }

    // Ek görev: aynı notun ikinci kez eklenmesini engelle
    const var_mi = $('#liste .metin').filter(function () {
      return $(this).text().toLowerCase() === metin.toLowerCase();
    }).length > 0;
    if (var_mi) {
      uyariGoster('Bu not zaten listede.');
      return;
    }

    satirYap(metin, false).hide().appendTo('#liste').slideDown(200);

    $('#yeni').val('').focus();
    $('#harf').text(LIMIT);
    $('.sayac').removeClass('az');
    say();
    kaydet();
  });

  // Nota tıklanınca tamamlandı işareti açılıp kapanır
  $('#liste').on('click', '.metin', function () {
    $(this).closest('li').toggleClass('bitti');
    say();
    kaydet();
  });

  // Sil düğmesi notu kayarak kaldırır
  $('#liste').on('click', '.sil', function () {
    $(this).closest('li').slideUp(200, function () {
      $(this).remove();
      say();
      kaydet();
    });
  });

  // Ek görev: tamamlananları tek seferde sil
  $('#bitenleriSil').on('click', function () {
    $('#liste li.bitti').remove();
    say();
    kaydet();
  });

});
