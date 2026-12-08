const recenzije = [
  {
    ime: "Ema Gržin",
    titula: "Medicine student",
    tekst: '"This app changed my life! Studying is so much easier, everything is in one place."'
  },
  {
    ime: "Luka Kovačević",
    titula: "2nd year Medicine student",
    tekst: '"The interactive 3D layers helped me finally understand blood vessels and organ positioning before my anatomy exam."'
  },
  {
    ime: "Sara Horvat",
    titula: "Medicine student",
    tekst: '"No more carrying heavy anatomy atlases everywhere. Having 3D models and quick quizzes on my laptop is a lifesaver."'
  },
  {
    ime: "Marko Babić",
    titula: "3rd year Medicine student",
    tekst: '"Being able to zoom from major organs straight down to blood cells makes complex physiology topics click instantly."'
  },
  {
    ime: "Ana Marić",
    titula: "Pre-med student",
    tekst: '"Clean, fast, and free. The end-of-lesson quizzes showed me exactly which structures I needed to review."'
  }
];

const kartica = document.querySelector('.testimonial-card');
const imeEl = kartica.querySelector('.user-header h4');
const titulaEl = kartica.querySelector('.user-header span');
const tekstEl = kartica.querySelector('p');

kartica.style.transition = 'opacity 0.4s ease';
let trenutniIndeks = 0;

setInterval(() => {
  trenutniIndeks = (trenutniIndeks + 1) % recenzije.length;

  kartica.style.opacity = '0';

  setTimeout(() => {
    imeEl.textContent = recenzije[trenutniIndeks].ime;
    titulaEl.textContent = recenzije[trenutniIndeks].titula;
    tekstEl.textContent = recenzije[trenutniIndeks].tekst;
    kartica.style.opacity = '1';
  }, 400);
}, 10000);