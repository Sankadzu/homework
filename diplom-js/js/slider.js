const wrapper = document.querySelector(".reviews__cards");
const cards = wrapper.querySelectorAll(".reviews__cards-inner");
const nextButton = document.getElementById("next");
const backButton = document.getElementById("back");

let currentIndex = 0;

function numberOfCards() {
  return window.innerWidth > 992 ? 3 : 1;
};

function render() {
  const visibleCards = numberOfCards();
  cards.forEach(function (card, index) {
    if (index >= currentIndex && index < currentIndex + visibleCards) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
};

function next() {
  const visibleCards = numberOfCards();
  const maxIndex = cards.length - visibleCards;
  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  render();
};

function back() {
  const visibleCards = numberOfCards();
  const maxIndex = cards.length - visibleCards;
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex;
  }
  render();
};

nextButton.addEventListener("click", next);
backButton.addEventListener("click", back);

window.addEventListener('resize', render);

render();