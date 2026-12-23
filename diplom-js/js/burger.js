const buttonBurger = document.querySelector(".burger");
const burgerMenu = document.querySelector(".header__menu");
const page = document.querySelector(".page__body");



buttonBurger.addEventListener("click", () => {
  buttonBurger.classList.toggle("burger--open");
  burgerMenu.classList.toggle("header__menu--open");
  page.classList.toggle("page__body--no-scroll");
});