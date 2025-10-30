import { cart } from '../data/cart.js'
import { products } from '../data/products.js';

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
          $${(product.priceCents / 100).toFixed(2)}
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
//use the query selectorAll so i would work to all the products object/data
const addCart = document.querySelectorAll('.js-add-to-cart');
let addedMessageTimer = {};

addCart.forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;
    const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
    const selectedQuantity = Number(selectElement.value);

    let matchingItem;

    cart.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += selectedQuantity;
    } else {
      cart.push({
        productId: productId,
        quantity: selectedQuantity
      });
    }
    let cartQuantity = 0;
    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });
    document.querySelector('.js-cart-quantity').textContent = cartQuantity;

    // show the message
    document.querySelector(`.js-added-${productId}`).classList.add('added-text');

    // cancel any previous timer/ Clear old timeout before setting new one
    clearTimeout(addedMessageTimer[productId]);

    // start a new timer (2 seconds)
    addedMessageTimer[productId] = setTimeout(() => {
      document.querySelector(`.js-added-${productId}`).classList.remove('added-text');
    }, 2000);


    console.log(cartQuantity);
    console.log(cart);
  });
});