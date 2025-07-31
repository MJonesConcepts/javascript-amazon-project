import {cart,} from '../data/cart-class.js'
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//import { cars } from '../data/car.js';
//import '../data/backend-practice.js'

async function loadPage() {

    try {
        //throw 'error1';
        await loadProductsFetch();

        const value = await new Promise((resolve, reject) => {
           // throw 'error2';
            loadCart(() => {
                //reject('error3')
                resolve('value3');
            });
        });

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
