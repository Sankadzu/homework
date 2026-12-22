const modalCross = document.querySelector(".modal__button");
const modalWindow = document.querySelector(".modal");
const header = document.querySelector(".header");

modalCross.addEventListener("click", () => {
  modalWindow.classList.add("modal--close");
  header.classList.add("header__after-close");
});