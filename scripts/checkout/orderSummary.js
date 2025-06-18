import {cart, removeFromCart, calculateCartQuantity, updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import {products} from '../../data/products.js'
import formatCurrency from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions} from '../../data/deliveryOptions.js'

const today = dayjs();

const deliveryDate = today.add(7,'days');

console.log(deliveryDate.format('dddd, MMMM, D'));

export function renderOrderSummary () {
  let cartSummaryHTML ='';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingproduct;

    products.forEach((product) =>{
      if (product.id === productId) {
        matchingproduct = product;
      }
    });

    const deliveryOptionId = cartItem.deliveryOptionId;

    let deliveryOption;
    
    deliveryOptions.forEach((option) => {
      if (option.id === deliveryOptionId) {
        deliveryOption = option;
      }
    });

    const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');

    cartSummaryHTML += `
      <div class="cart-item-container js-cart-item-container-${matchingproduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingproduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingproduct.name}
            </div>
            <div class="product-price">
              $${formatCurrency(matchingproduct.priceCents)} 
            </div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label js-quantity-label-${matchingproduct.id}">${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingproduct.id}">
                Update
              </span>
              <input class="quantity-input js-quantity-input-${matchingproduct.id}"></input>
              <span class="save-quantity-link js-save-quantity-link link-primary" data-product-id="${matchingproduct.id}">Save</span>
              <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingproduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options js-delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingproduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  function deliveryOptionsHTML (matchingproduct, cartItem) {
    let html = '';
    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays, 'days');
      const dateString = deliveryDate.format('dddd, MMMM D');
      const priceString = deliveryOption.priceCents === 0
      ? 'FREE'
      : `$${formatCurrency(deliveryOption.priceCents)} -`;

        const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html +=
      `
      <div class="delivery-option js-delivery-option" data-product-id="${matchingproduct.id}"
      data-delivery-option-id="${deliveryOption.id}">
        <input type="radio" 
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${matchingproduct.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceString} Shipping
          </div>
        </div>
      </div>
      `
    });
    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);

        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        container.remove();
        updateCartQuantity();
      });
    });

  document.querySelectorAll('.js-delivery-option')
    .forEach((element)=> {
    element.addEventListener('click', () => {
      const {productId, deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
    });
  });

    function updateCartQuantity() {

    const cartQuantity = calculateCartQuantity();

    document.querySelector('.js-return-to-home')
    .innerHTML =` ${cartQuantity} Items`;
  }

  updateCartQuantity();

  document.querySelectorAll('.js-update-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        
        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        
        container.classList.add('is-editing-quantity');
      });
    });

  document.querySelectorAll('.js-save-quantity-link')
    .forEach((link) => {
      const productId = link.dataset.productId;
      const inputQuantity = document.querySelector(`.js-quantity-input-${productId}`);
      
      link.addEventListener('click', () => {
        handleUpdateQuantity(productId, inputQuantity);
      });
      inputQuantity.addEventListener('keydown', (event) => {
        if(event.key === 'Enter') {
        handleUpdateQuantity(productId, inputQuantity); 
        }
      })
    });
  function handleUpdateQuantity (productId, inputQuantity) {
    const newQuantity = Number(inputQuantity.value);

      if (newQuantity <= 0 || newQuantity >= 1000) {
        alert('Quantity must be at lease 1 and less than 1000');
        return;
      }
    updateQuantity(productId, newQuantity);
        
    const quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
          quantityLabel.innerHTML = newQuantity;

    updateCartQuantity();
    const container = document.querySelector(`.js-cart-item-container-${productId}`);
    container.classList.remove('is-editing-quantity');
  }
}