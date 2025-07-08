import {cart} from '../../data/cart-class.js'
import * as CheckoutHeaderModule from '../../scripts/checkout/checkoutHeader.js';
import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';

describe('test suite: addToCart', () => {
  beforeEach(() => {
         spyOn(localStorage, 'setItem');
  });

  it('Adds an existing product to cart', () => {
    
    cart.cartItems = [{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }];

    cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
   
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(2);
  });

  it('Adds a new product to cart', () => {
    

    cart.cartItems = [];

    cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(1);
  });
});

describe('test suite: removeFromCart', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeEach(() => {
         spyOn(localStorage, 'setItem');
         document.querySelector('.js-test-container').innerHTML =`
       <div class="js-checkout-header"></div> 
       <div class="js-payment-summary"></div> 
       <div class="js-order-summary"></div>
        `;
             
      spyOn(CheckoutHeaderModule, 'renderCheckoutHeader').and.stub();
     
  });
  it('removes a productId from cart', () => {
    cart.cartItems =[{
        productId: productId1,
        quantity: 1,
        deliveryOptionId: '1'
        }, 
        {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
        }]; 
     
    cart.removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    renderOrderSummary();
    expect(cart.cartItems.length).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

  });
  it('product not in cart', () => {
    cart.cartItems =[
        {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
        }]; 
    
    cart.removeFromCart('nothing');
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart.cartItems[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  
  });
});
describe('Test Suite: updateDeliveryOption', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {

    cart.cartItems =[{
        productId: productId1,
        quantity: 1,
        deliveryOptionId: '1'
        }, 
        {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
        }]; 
  });

  it('updates delivery option in order summary', () => {
    cart.updateDeliveryOption(productId1, '2');
    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(1);
  });
  it('checks if delivery option is valid', () => {
       cart.updateDeliveryOption(productId1, '5');
        expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(1);
    });
});