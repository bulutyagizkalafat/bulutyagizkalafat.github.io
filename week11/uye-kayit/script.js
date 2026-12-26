const form = document.getElementById('uyeForm');
const ozet = document.getElementById('hataOzet');
const basari = document.getElementById('basari');

// Bir alana hata gösterir ya da hatayı temizler
function isaretle(id, mesaj) {
  const alan = document.getElementById(id);
  const kutu = document.getElementById(id + 'Hata');
  if (mesaj) {
    alan.classList.add('is-invalid');
    alan.classList.remove('is-valid');
    kutu.textContent = mesaj;
  } else {
    alan.classList.remove('is-invalid');
    alan.classList.add('is-valid');
    kutu.textContent = '';
  }
  return mesaj;
}

function isimKontrol(id, etiket) {
  const deger = document.getElementById(id).value.trim();
  if (deger === '') return isaretle(id, etiket + ' boş bırakılamaz.');
  if (deger.length < 3) return isaretle(id, etiket + ' 3 karakterden kısa olamaz.');
  return isaretle(id, '');
}

function tcKontrol() {
  const deger = document.getElementById('tc').value.trim();
  if (deger === '') return isaretle('tc', 'TC kimlik numarası boş bırakılamaz.');
  if (!/^\d+$/.test(deger)) return isaretle('tc', 'TC kimlik numarası yalnızca rakamlardan oluşmalıdır.');
  if (deger.length !== 11) return isaretle('tc', 'TC kimlik numarası 11 haneli olmalıdır (şu an ' + deger.length + ').');
  if (Number(deger[10]) % 2 !== 0) return isaretle('tc', 'TC kimlik numarasının son hanesi çift olmalıdır.');
  return isaretle('tc', '');
}

function dogumKontrol() {
  const deger = document.getElementById('dogum').value;
  if (deger === '') return isaretle('dogum', 'Doğum tarihi seçilmelidir.');
  const dogum = new Date(deger);
  const bugun = new Date();
  if (dogum > bugun) return isaretle('dogum', 'Doğum tarihi gelecekte olamaz.');
  let yas = bugun.getFullYear() - dogum.getFullYear();
  const gecti = bugun.getMonth() > dogum.getMonth() ||
    (bugun.getMonth() === dogum.getMonth() && bugun.getDate() >= dogum.getDate());
  if (!gecti) yas--;
  if (yas < 18) return isaretle('dogum', '18 yaşından küçükler üye olamaz (yaşınız ' + yas + ').');
  return isaretle('dogum', '');
}

form.addEventListener('submit', function (olay) {
  olay.preventDefault();
  basari.classList.add('d-none');

  const hatalar = [
    isimKontrol('ad', 'Ad'),
    isimKontrol('soyad', 'Soyad'),
    tcKontrol(),
    dogumKontrol()
  ].filter(Boolean);

  if (hatalar.length > 0) {
    ozet.innerHTML = '<strong>Formda ' + hatalar.length + ' hata var:</strong><ul class="mb-0"></ul>';
    hatalar.forEach(function (h) {
      const li = document.createElement('li');
      li.textContent = h;
      ozet.querySelector('ul').appendChild(li);
    });
    ozet.classList.remove('d-none');
    return;
  }

  ozet.classList.add('d-none');
  basari.textContent = 'Kayıt başarılı! Hoş geldiniz, ' +
    document.getElementById('ad').value.trim() + ' ' + document.getElementById('soyad').value.trim() + '.';
  basari.classList.remove('d-none');
});

// Yazarken hatalı alan düzelince mesaj kalksın
document.getElementById('ad').addEventListener('input', function () { if (this.classList.contains('is-invalid')) isimKontrol('ad', 'Ad'); });
document.getElementById('soyad').addEventListener('input', function () { if (this.classList.contains('is-invalid')) isimKontrol('soyad', 'Soyad'); });
document.getElementById('tc').addEventListener('input', function () { if (this.classList.contains('is-invalid')) tcKontrol(); });
document.getElementById('dogum').addEventListener('change', function () { if (this.classList.contains('is-invalid')) dogumKontrol(); });
