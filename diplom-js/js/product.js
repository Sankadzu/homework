const buttonSeeMoreNew = document.querySelector("#new");
const productList = document.querySelector(".product__new-inner");
const buttonSeeMorePopular = document.querySelector("#popular");
const popularList = document.querySelector(".product__popular-inner");


buttonSeeMoreNew.addEventListener("click", () => {
  productList.classList.add("product__new-inner--open");
	const newProduct1 = document.createElement("div");
	newProduct1.classList.add("product__new-card", "card");
	newProduct1.innerHTML = `
  <a class="product__link" href="#">
    <header class="card__header">
      <picture>
        <source srcset="./images/product-new-img-1.webp">
        <img src="./images/product-new-img-1.jpg">
      </picture>
    </header>
    <footer class="card__footer">
      <p class="card__footer-title title-sm">
        Футболка с лентой
      </p>
      <div class="card__footer-stars stars">
        <div class="stars__sum">
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="9"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-part"></use>
          </svg>
      </div>
      <div class="stars__sum-small">
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="8"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-part-mini"></use>
        </svg>
      </div>
        <p     class="card__footer-rating">
          4.5/<span>5</span>
        </p>
      </div>
      <p class="card__footer-price">
        ₽5000
      </p>
    </footer>
  </a>`;
  const newProduct2 = document.createElement("div");
  newProduct2.classList.add("product__new-card", "card");
  newProduct2.innerHTML = `
  <a class="product__link" href="#">
    <header class="card__header">
      <picture>
        <source srcset="./images/product-new-img-4.webp">
        <img src="./images/product-new-img-4.jpg">
      </picture>
    </header>
    <footer class="card__footer">
      <p class="card__footer-title title-sm">
        Футболка с полосами
      </p>
    <div class="card__footer-stars stars">
      <div class="stars__sum">
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="9"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-part"></use>
        </svg>
      </div>
      <div class="stars__sum-small">
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="8"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-part-mini"></use>
      </svg>
    </div>
      <p class="card__footer-rating">
        4.5/<span>5</span>
      </p>
    </div>
    <div class="card__footer-cost">
      <p class="card__footer-price">
        ₽6000
      </p>
      <div class="card__footer-offer">
        <p class="card__footer-start-price">
          ₽8000
        </p>
        <p class="card__footer-discount">
          -30%
        </p>
      </div>   
    </div>
    </footer>
  </a> `;
  productList.append(newProduct1);
  productList.append(newProduct2);
});

buttonSeeMorePopular.addEventListener("click", () => {
  popularList.classList.add("product__popular-inner--open");
	const newProduct1 = document.createElement("div");
	newProduct1.classList.add("product__new-card", "card");
	newProduct1.innerHTML = `
  <a class="product__link" href="#">
    <header class="card__header">
      <picture>
        <source srcset="./images/product-new-img-1.webp">
        <img src="./images/product-new-img-1.jpg">
      </picture>
    </header>
    <footer class="card__footer">
      <p class="card__footer-title title-sm">
        Футболка с лентой
      </p>
      <div class="card__footer-stars stars">
        <div class="stars__sum">
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="18"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-full"></use>
          </svg>
          <svg 
          width="9"
          height="17">
            <use href="./icons/product-star-sprite.svg#star-part"></use>
          </svg>
      </div>
      <div class="stars__sum-small">
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="15"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
        </svg>
        <svg
        width="8"
        height="14">
          <use href="./icons/product-star-sprite.svg#star-part-mini"></use>
        </svg>
      </div>
        <p     class="card__footer-rating">
          4.5/<span>5</span>
        </p>
      </div>
      <p class="card__footer-price">
        ₽5000
      </p>
    </footer>
  </a>`;
  const newProduct2 = document.createElement("div");
  newProduct2.classList.add("product__new-card", "card");
  newProduct2.innerHTML = `
  <a class="product__link" href="#">
    <header class="card__header">
      <picture>
        <source srcset="./images/product-new-img-4.webp">
        <img src="./images/product-new-img-4.jpg">
      </picture>
    </header>
    <footer class="card__footer">
      <p class="card__footer-title title-sm">
        Футболка с полосами
      </p>
    <div class="card__footer-stars stars">
      <div class="stars__sum">
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="18"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-full"></use>
        </svg>
        <svg 
        width="9"
        height="17">
          <use href="./icons/product-star-sprite.svg#star-part"></use>
        </svg>
      </div>
      <div class="stars__sum-small">
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="15"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-full-mini"></use>
      </svg>
      <svg
      width="8"
      height="14">
        <use href="./icons/product-star-sprite.svg#star-part-mini"></use>
      </svg>
    </div>
      <p class="card__footer-rating">
        4.5/<span>5</span>
      </p>
    </div>
    <div class="card__footer-cost">
      <p class="card__footer-price">
        ₽6000
      </p>
      <div class="card__footer-offer">
        <p class="card__footer-start-price">
          ₽8000
        </p>
        <p class="card__footer-discount">
          -30%
        </p>
      </div>   
    </div>
    </footer>
  </a> `;
  popularList.append(newProduct1);
  popularList.append(newProduct2);
});
