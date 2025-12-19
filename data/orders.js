export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
    orders.unshift(order);
    saveToSorage();
}
 function saveToSorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
 }
 
 export function getOrder(orderId) {
        let matchingOrder;

        orders.forEach((order) => {
            if (order.id === orderId) { 
                matchingOrder = order
            }
        });
        return matchingOrder;
    }