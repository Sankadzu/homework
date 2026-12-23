const shop = document.querySelector(".header__link-drop");
const headerList = document.querySelector(".header__dropdown");
const arrow = document.querySelector(".header__menu-button");
let shopList = null;

shop.addEventListener("click", (event) => {
  event.preventDefault();
  if (!shopList) {
  shopList = document.createElement("ul");
  shopList.classList.add("header__ul-shop");
  shopList.innerHTML = `
  <li class="header__li">
  <a class="header__li-link" href="#">О нас</a>
  </li>
  <li class="header__li">
  <a class="header__li-link" href="#">Функции</a>
  </li>
  <li class="header__li">
  <a class="header__li-link" href="#">Работы</a>
  </li>
  <li class="header__li">
  <a class="header__li-link" href="#">Карьера</a>
  </li>`;
  headerList.append(shopList);
  }
  arrow.classList.toggle("header__menu-button--open");
  shopList.classList.toggle("open");
});