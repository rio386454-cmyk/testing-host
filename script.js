// Efek sambutan kecil di console
console.log("Selamat datang di website Edukasi Crypto by Rio Dwi Pramana! 🚀");

// Animasi scroll lembut
const links = document.querySelectorAll('a[href^="#"]');
for (let link of links) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
}
