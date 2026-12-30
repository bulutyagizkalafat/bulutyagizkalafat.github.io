// Şehir düğmeleri: tıklanan şehrin resmi ve yazısı görünür
const dugmeler = document.querySelectorAll('.sekmeler button');
const resimler = document.querySelectorAll('.sehir-resim img');
const sehirYazi = document.getElementById('sehir-yazi');

dugmeler.forEach(function (dugme, sira) {
  dugme.addEventListener('click', function () {
    // Önce hepsini kapat
    dugmeler.forEach(function (d) { d.classList.remove('secili'); });
    resimler.forEach(function (r) { r.classList.remove('acik'); });

    // Sonra tıklananı aç
    dugme.classList.add('secili');
    resimler[sira].classList.add('acik');
    sehirYazi.textContent = dugme.dataset.yazi;
  });
});

// Rütbe göstergesi: sayfada aşağı indikçe G'den SSS'ye çıkar
const rutbeler = document.querySelectorAll('.rutbe span');

function rutbeGuncelle() {
  const kaydirilacak = document.documentElement.scrollHeight - window.innerHeight;
  const oran = window.scrollY / kaydirilacak;
  const simdiki = Math.round(oran * (rutbeler.length - 1));

  rutbeler.forEach(function (r) { r.classList.remove('simdi'); });
  rutbeler[simdiki].classList.add('simdi');
}

window.addEventListener('scroll', rutbeGuncelle);
