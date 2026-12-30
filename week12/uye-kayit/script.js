// Alanın değerini, başındaki ve sonundaki boşlukları atarak okur
function oku(id) {
  return document.getElementById(id).value.trim();
}

// Alanı kırmızı ya da yeşil yapar, hata mesajını altına yazar
function goster(id, mesaj) {
  const alan = document.getElementById(id);
  alan.classList.toggle('is-invalid', mesaj !== '');
  alan.classList.toggle('is-valid', mesaj === '');
  document.getElementById(id + 'Hata').textContent = mesaj;
}

// Aşağıdaki fonksiyonlar hata varsa mesajı, yoksa boş yazı döndürür
function isimHatasi(isim, etiket) {
  if (isim === '') return etiket + ' boş bırakılamaz.';
  if (isim.length < 3) return etiket + ' 3 karakterden kısa olamaz.';
  return '';
}

function tcHatasi(tc) {
  if (tc === '') return 'TC kimlik numarası boş bırakılamaz.';
  if (!/^[0-9]+$/.test(tc)) return 'TC kimlik numarası yalnızca rakamlardan oluşmalıdır.';
  if (tc.length !== 11) return 'TC kimlik numarası 11 haneli olmalıdır.';
  if (tc[10] % 2 !== 0) return 'TC kimlik numarasının son hanesi çift olmalıdır.';
  return '';
}

function yasHesapla(dogum) {
  const bugun = new Date();
  let yas = bugun.getFullYear() - dogum.getFullYear();
  const buYilkiDogumGunu = new Date(bugun.getFullYear(), dogum.getMonth(), dogum.getDate());
  if (bugun < buYilkiDogumGunu) yas--;   // doğum günü daha gelmedi
  return yas;
}

function dogumHatasi(tarih) {
  if (tarih === '') return 'Doğum tarihi seçilmelidir.';
  if (yasHesapla(new Date(tarih)) < 18) return '18 yaşından küçükler üye olamaz.';
  return '';
}

// Dört alanı da denetler, her alanın hatasını (yoksa boş yazıyı) verir
function denetle() {
  return {
    ad: isimHatasi(oku('ad'), 'Ad'),
    soyad: isimHatasi(oku('soyad'), 'Soyad'),
    tc: tcHatasi(oku('tc')),
    dogum: dogumHatasi(oku('dogum'))
  };
}

const ozet = document.getElementById('hataOzet');
const basari = document.getElementById('basari');

document.getElementById('uyeForm').addEventListener('submit', function (olay) {
  olay.preventDefault();   // sayfa yenilenmesin

  const hatalar = denetle();
  const mesajlar = [];
  for (const id in hatalar) {
    goster(id, hatalar[id]);
    if (hatalar[id] !== '') mesajlar.push(hatalar[id]);
  }

  // Hata varsa kırmızı kutu, yoksa yeşil kutu görünür
  ozet.classList.toggle('d-none', mesajlar.length === 0);
  basari.classList.toggle('d-none', mesajlar.length > 0);
  ozet.innerHTML = 'Formda ' + mesajlar.length + ' hata var:<br>' + mesajlar.join('<br>');
  basari.textContent = 'Kayıt başarılı! Hoş geldiniz, ' + oku('ad') + ' ' + oku('soyad') + '.';
});

// Kırmızı bir alan düzeltilirken hata mesajı kendiliğinden kalkar
document.querySelectorAll('#uyeForm input').forEach(function (alan) {
  alan.addEventListener('input', function () {
    if (alan.classList.contains('is-invalid')) goster(alan.id, denetle()[alan.id]);
  });
});
