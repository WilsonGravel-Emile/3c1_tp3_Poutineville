const container = document.querySelector("#bg-domino");
/*******************************************************   PROTOTYPE ******************************************/
const images = [
  "images/frite.png",
  "images/cheese.png",
  "images/gravy.png",
  "images/meat.png",
];

let colonnes = [];
let dernierNbColonnes = 0;
let dernierNbImages = 0;

function calculerNbColonnes() {
  const vw = window.innerWidth;

  if (vw < 576) return 5;
  if (vw < 1024) return 10;
  if (vw < 1440) return 15;
  return 25;
}

function calculerImagesParColonne(nbColonnes) {
  const largeurColonne = window.innerWidth / nbColonnes;
  return Math.max(10, Math.ceil(window.innerHeight / largeurColonne) + 6);
}

function construireGrille() {
  if (!container) {
    console.warn("Élément #bg-domino introuvable dans le DOM.");
    return;
  }

  const nbColonnes = calculerNbColonnes();
  const imagesParColonne = calculerImagesParColonne(nbColonnes);

  if (nbColonnes === dernierNbColonnes && imagesParColonne === dernierNbImages) {
    return;
  }

  dernierNbColonnes = nbColonnes;
  dernierNbImages = imagesParColonne;
  container.innerHTML = "";
  container.style.setProperty("--cols", nbColonnes);
  colonnes = [];

  for (let c = 0; c < nbColonnes; c++) {
    const col = document.createElement("div");
    col.classList.add("bg-domino__col");

    if (c % 2 === 1) {
      col.classList.add("bg-domino__col--decalee");
    }

    for (let i = 0; i < imagesParColonne; i++) {
      const img = document.createElement("img");
      const imageIndex = (i + c) % images.length;
      img.src = images[imageIndex];
      img.alt = "";
      col.appendChild(img);
    }

    container.appendChild(col);
    colonnes.push({
      element: col,
      vitesse: c % 2 === 0 ? 0.12 : 0.22,
    });
  }

  updateDominoScroll();
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

function updateDominoScroll() {
  if (!prefersReducedMotion.matches) {
    const scrollY = window.scrollY;
    colonnes.forEach(({ element, vitesse }) => {
      element.style.transform = `translate3d(0, ${-scrollY * vitesse}px, 0)`;
    });
  }
  ticking = false;
}

construireGrille();

window.addEventListener("resize", construireGrille, { passive: true });

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateDominoScroll);
      ticking = true;
    }
  },
  { passive: true }
);