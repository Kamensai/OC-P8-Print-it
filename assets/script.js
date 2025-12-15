const slides = [
  {
    image: "slide1.jpg",
    tagLine: "Impressions tous formats <span>en boutique et en ligne</span>",
  },
  {
    image: "slide2.jpg",
    tagLine:
      "Tirages haute définition grand format <span>pour vos bureaux et events</span>",
  },
  {
    image: "slide3.jpg",
    tagLine: "Grand choix de couleurs <span>de CMJN aux pantones</span>",
  },
  {
    image: "slide4.png",
    tagLine: "Autocollants <span>avec découpe laser sur mesure</span>",
  },
];

const bannerImage = document.querySelector("#banner .banner-img");
const bannerTagLine = document.querySelector("#banner p");
const leftArrow = document.querySelector("#banner .arrow_left");
const rightArrow = document.querySelector("#banner .arrow_right");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;

function updateBanner() {
  const slide = slides[currentIndex];
  bannerImage.src = `./assets/images/slideshow/${slide.image}`;
  bannerTagLine.innerHTML = slide.tagLine;
}

function createDots() {
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === currentIndex) {
      dot.classList.add("dot_selected");
    }
    dotsContainer.appendChild(dot);
  }
}

function updateDots(currentIndex, previousIndex) {
  dotsContainer.children[previousIndex].classList.remove("dot_selected");
  dotsContainer.children[currentIndex].classList.add("dot_selected");
}

leftArrow.addEventListener("click", () => {
  let previousIndex = currentIndex;
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateBanner();
  updateDots(currentIndex, previousIndex);
});

rightArrow.addEventListener("click", () => {
  let previousIndex = currentIndex;
  currentIndex = (currentIndex + 1) % slides.length;
  updateBanner();
  updateDots(currentIndex, previousIndex);
});

createDots();
updateBanner();
