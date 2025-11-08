import { cart, addToCart } from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

let productsHTML = '';
products.forEach((product) => {
  //this is like productsHTML += html; them put below, this is the cleaner version
  productsHTML += `<div class="product-container">
        <div class="product-image-container">
          <img class="product-image" src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">      
          <img class="product-rating-stars" src="images/ratings/rating-${product.rating.stars * 10}.png">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          $${formatCurrency(product.priceCents)}
        </div>

        <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>`;
});
document.querySelector('.js-products-grid').innerHTML = productsHTML;
updateCartQuantity();

//use the query selectorAll so i would work to all the products object/data
const addCart = document.querySelectorAll('.js-add-to-cart');

//for addedHiddenText function
let addedMessageTimer = {};

function updateCartQuantity() {
  const jsCartQuantity = document.querySelector('.js-cart-quantity');
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  if (cartQuantity === 0) {
    jsCartQuantity.textContent = '';
  } else {
    jsCartQuantity.textContent = cartQuantity;
  }
  console.log(cartQuantity);
}

function addedHiddenText(productId) {
  // show the message
  document.querySelector(`.js-added-${productId}`).classList.add('added-text');

  // cancel any previous timer/ Clear old timeout before setting new one
  clearTimeout(addedMessageTimer[productId]);

  // start a new timer (2 seconds)
  addedMessageTimer[productId] = setTimeout(() => {
    document.querySelector(`.js-added-${productId}`).classList.remove('added-text');
  }, 2000);

}

addCart.forEach((button) => {
  button.addEventListener('click', () => {
    //dataset is use to acces the data attributes that is set to button in html-class.
    const productId = button.dataset.productId; //productId - from the cart

    const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
    const selectedQuantity = Number(selectElement.value);

    addToCart(selectedQuantity, productId);

    updateCartQuantity();

    addedHiddenText(productId);


    console.log(cart);
  });
});