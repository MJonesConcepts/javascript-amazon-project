export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
    orders.unshift(order);
    saveToSorage();
}
 function saveToSorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
 }