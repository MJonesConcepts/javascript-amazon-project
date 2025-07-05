import {addToCart, cart, loadFromStorage, removeFromCart, updateDeliveryOption} from '../../data/cart.js';
import * as CheckoutHeaderModule from '../../scripts/checkout/checkoutHeader.js';
import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';

describe('test suite: addToCart', () => {
  beforeEach(() => {
         spyOn(localStorage, 'setItem');
  });

  it('Adds an existing product to cart', () => {
    

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
   
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      }]) );
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    console.log(cart[0].quantity);
  });

  it('Adds a new product to cart', () => {
    

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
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

        spyOn(localStorage, 'getItem').and.callFake(() => {
          return JSON.stringify([{
          productId: productId1,
          quantity: 2,
          deliveryOptionId: '1'
          }, 
          {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: '2'
          }]);
      });
             
      spyOn(CheckoutHeaderModule, 'renderCheckoutHeader').and.stub();
     
        loadFromStorage(); 
  });
  it('removes a productId from cart', () => {

     
    removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    renderOrderSummary();
    expect(cart.length).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
  }]) );

  });
  it('product not in cart', () => {
    
    removeFromCart('nothing');
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: productId1,
        quantity: 2,
        deliveryOptionId: '1'
        }, 
        {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
        }]) );
  });
});
describe('Test Suite: updateDeliveryOption', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
      productId: productId1,
      quantity: 2,
      deliveryOptionId: '1'
      }, 
      {
      productId: productId2,
      quantity: 1,
      deliveryOptionId: '2'
      }]);
    });
    loadFromStorage();
  });

  it('updates delivery option in order summary', () => {
    updateDeliveryOption(productId1, '2');
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
    productId: productId1,
    quantity: 2,
    deliveryOptionId: '2'
    }, 
    {
    productId: productId2,
    quantity: 1,
    deliveryOptionId: '2'
    }]) );
  });
  it('checks if delivery option is valid', () => {
       updateDeliveryOption(productId1, '5');
        expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });
});