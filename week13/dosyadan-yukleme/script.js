let sorular = [];

// Açılış ekranında seçilen ayarlar
const ayar = { karistir: false, sure: 0, kaydet: true };

let sira = 0;
let puan = 0;
let kalan = 0;
let sayac = null;

// Geçerli soruyu ve şıklarını sayfaya yazar
function soruGoster() {
  const s = sorular[sira];
  $('#no').text(sira + 1);
  $('#toplam').text(sorular.length);
  $('#soru').text(s.soru);
  $('#sonraki').hide();
  $('#siklar').empty();

  let siklar = s.siklar;
  if (ayar.karistir) {
    siklar = karistir(siklar);
  }
  siklar.forEach(function (metin) {
    $('<button type="button" class="sik"></button>').text(metin).appendTo('#siklar');
  });

  sureBaslat();
}

// Süre sınırı seçildiyse geri sayımı başlatır
function sureBaslat() {
  sureDurdur();

  if (ayar.sure === 0) {
    $('#sureKutu').hide();
    return;
  }

  kalan = ayar.sure;
  $('#sure').text(kalan).removeClass('az');
  $('#sureKutu').show();

  sayac = setInterval(function () {
    kalan--;
    $('#sure').text(kalan).toggleClass('az', kalan <= 5);
    if (kalan === 0) {
      cevapla(null);
    }
  }, 1000);
}

// Çalışan geri sayımı durdurur
function sureDurdur() {
  clearInterval(sayac);
}

// Şıkları rastgele sıraya dizilmiş yeni bir dizi olarak döndürür
function karistir(dizi) {
  const kopya = dizi.slice();
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const gecici = kopya[i];
    kopya[i] = kopya[j];
    kopya[j] = gecici;
  }
  return kopya;
}

// Ekrandaki şıklar arasından yazısı eşleşeni bulur
function sikBul(metin) {
  return $('.sik').filter(function () {
    return $(this).text() === metin;
  });
}

// Cevabı denetler
function cevapla(secilen) {
  sureDurdur();
  const s = sorular[sira];
  $('.sik').prop('disabled', true);
  sikBul(s.dogru).addClass('dogru');

  if (secilen === s.dogru) {
    puan++;
    $('#puan').text(puan);
  } else {
    sikBul(secilen).addClass('yanlis');
  }

  $('#ilerleme').animate({ width: ((sira + 1) / sorular.length * 100) + '%' }, 300);

  $('#sonraki').text(sira === sorular.length - 1 ? 'Sonucu Gör' : 'Sonraki Soru').fadeIn(200);
}

// Kayıtlı en yüksek puanı okur, kayıt yoksa null döndürür
function rekorOku() {
  try {
    return JSON.parse(localStorage.getItem('enYuksek'));
  } catch (hata) {
    return null;
  }
}

// Puan rekorsa kaydeder ve sonuç yazısına eklenecek metni döndürür
function rekorKaydet() {
  const eski = rekorOku();
  if (puan > 0 && (eski === null || puan / sorular.length > eski.puan / eski.toplam)) {
    try {
      localStorage.setItem('enYuksek', JSON.stringify({ puan: puan, toplam: sorular.length }));
    } catch (hata) {
      return '';
    }
    return ' Yeni en yüksek puan!';
  }
  return '';
}

// Açılış ekranında kayıtlı en yüksek puanı gösterir
function rekorYaz() {
  const r = rekorOku();
  $('#rekor').text(r === null ? '' : 'En yüksek puan: ' + r.puan + ' / ' + r.toplam);
}

// Not Defteri metnini soru dizisine çevirir.
// Sorular boş satırla ayrılır: ilk satır soru, altı şıklar, doğru şıkkın başında * var.
function metniCoz(metin) {
  const bloklar = metin.replace(/\r/g, '').split(/\n\s*\n/).filter(function (b) {
    return b.trim() !== '';
  });
  if (bloklar.length === 0) {
    throw new Error('Dosya boş.');
  }

  return bloklar.map(function (blok, i) {
    const satirlar = blok.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    let dogru = null;
    let yildiz = 0;
    const siklar = satirlar.slice(1).map(function (x) {
      if (x.startsWith('*')) {
        x = x.slice(1).trim();
        dogru = x;
        yildiz++;
      }
      return x;
    });
    if (siklar.length < 2 || yildiz !== 1 || !dogru) {
      throw new Error((i + 1) + '. soruda hata: en az 2 şık olmalı ve yalnızca birinin başında * olmalı.');
    }
    return { soru: satirlar[0], siklar: siklar, dogru: dogru };
  });
}

// Seçilen dosyayı okur (UTF-8, olmazsa eski Not Defteri kodlaması)
function dosyaOku(dosya) {
  const okuyucu = new FileReader();
  okuyucu.onload = function () {
    let metin;
    try {
      metin = new TextDecoder('utf-8', { fatal: true }).decode(okuyucu.result);
    } catch (hata) {
      metin = new TextDecoder('windows-1254').decode(okuyucu.result);
    }
    try {
      sorular = metniCoz(metin);
      $('#durum').text(sorular.length + ' soru yüklendi.');
      $('#basla').prop('disabled', false);
    } catch (hata) {
      $('#durum').text(hata.message);
    }
  };
  okuyucu.readAsArrayBuffer(dosya);
}

// Puanı ve ilerlemeyi sıfırlayıp yarışmayı ilk sorudan başlatır
function baslat() {
  sira = 0;
  puan = 0;
  $('#puan').text(puan);
  $('#ilerleme').css('width', 0);
  $('#ayar').hide();
  $('#sonuc').hide();
  $('#oyun').show();
  soruGoster();
}

// Sonuç ekranını gösterir
function bitir() {
  const oran = puan / sorular.length;
  let mesaj = 'Konuları tekrar etmenizi öneririz.';
  if (oran >= 0.8) {
    mesaj = 'Harika, konuyu çok iyi biliyorsunuz.';
  } else if (oran >= 0.5) {
    mesaj = 'İyi, birkaç konuyu tekrar edin.';
  }

  let rekor = '';
  if (ayar.kaydet) {
    rekor = rekorKaydet();
  }
  $('#sonucYazi').text(puan + ' / ' + sorular.length + ' doğru. ' + mesaj + rekor);

  $('#oyun').fadeOut(200, function () {
    $('#sonuc').fadeIn(200);
  });
}

$(function () {
  // Şıklardan birine tıklanınca cevap denetlenir
  $('#siklar').on('click', '.sik', function () {
    cevapla($(this).text());
  });

  // Sonraki soruya geçilir, son soruda sonuç gösterilir
  $('#sonraki').on('click', function () {
    if (sira < sorular.length - 1) {
      sira++;
      soruGoster();
    } else {
      bitir();
    }
  });

  // Yeniden Başla düğmesi açılış ekranına döner
  $('#yeniden').on('click', function () {
    $('#sonuc').hide();
    rekorYaz();
    $('#ayar').fadeIn(200);
  });

  // Başla düğmesi ayarları okuyup yarışmayı başlatır
  $('#basla').on('click', function () {
    ayar.karistir = $('#karistir').prop('checked');
    ayar.sure = Number($('#sureSecim').val());
    ayar.kaydet = $('#kaydet').prop('checked');
    baslat();
  });

  // Dosya seçilince sorular okunur
  $('#dosya').on('change', function () {
    $('#basla').prop('disabled', true);
    if (this.files.length > 0) {
      dosyaOku(this.files[0]);
    }
  });

  rekorYaz();
});
