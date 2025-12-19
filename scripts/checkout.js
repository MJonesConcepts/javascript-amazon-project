import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import {loadProductsFetch } from '../data/products.js';
import { loadCartFetch } from '../data/cart-class.js';
//import { cars } from '../data/car.js';
//import '../data/backend-practice.js'

async function loadPage() {

    try {
        //throw 'error1';
       await  Promise.all([
            loadProductsFetch(),
            loadCartFetch(),
        ]);
        

    } catch (error) {
        console.log('unexpected error: please try again later.');
    }

    

    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
}

loadPage();



/*
Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve('value2');
        });
    })
]).then((value) => {
    console.log(value);
   renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary(); 

});
*/

/*
loadProducts(() => {
    loadCart(() => {
        renderCheckoutHeader();
        renderOrderSummary();
        renderPaymentSummary();
    });
});
*/
