$(function () {

  // Sepet bilgisi burada tutulur
  let adet = 0;
  let toplam = 0;

  // Sepet bilgisini sayfada gösterir
  function guncelle() {
    $('#adet').text(adet);
    $('#toplam').text(toplam);
    // Ek görev: 300 TL ve üstünde kargo bedava mesajı
    if (toplam >= 300) { $('#kargo').show(); } else { $('#kargo').hide(); }
  }

  // Her "Sepete Ekle" düğmesine tıklama olayı bağlanır
  $('.ekle').on('click', function () {
    const kart = $(this).closest('.kart');
    kart.addClass('secili');
    adet++;
    toplam += kart.data('fiyat');
    // Ek görevler: son eklenen ürünün adı ve kartın parlaması
    $('#son').text('Son eklenen: ' + kart.find('h3').text());
    kart.fadeTo(150, 0.5).fadeTo(150, 1);
    guncelle();
  });

  // "Temizle" düğmesi sepeti sıfırlar
  $('#temizle').on('click', function () {
    adet = 0;
    toplam = 0;
    $('.kart').removeClass('secili');
    $('#son').text('');
    guncelle();
  });

  // Kategori düğmeleri kartları süzer
  $('.filtre').on('click', function () {
    const secim = $(this).data('kategori');
    $('.filtre').removeClass('aktif');
    $(this).addClass('aktif');
    $('.kart').hide();
    if (secim === 'hepsi') {
      $('.kart').fadeIn(300);
    } else {
      $('.kart[data-kategori="' + secim + '"]').fadeIn(300);
    }
  });

  // "Detay" düğmesi açıklamayı kaydırarak açıp kapatır
  $('.detay-dugme').on('click', function () {
    $(this).siblings('.detay').slideToggle(200);
  });

});
