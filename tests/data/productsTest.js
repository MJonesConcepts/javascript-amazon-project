import { getProduct } from "../../data/products.js";

describe('test Suite: getProduct', () => {
    it('finds matching product of entered ID', () => {
        let matchingProduct = getProduct("Ac2837e9-5325-403b-c7cf-57fde044a955");
        console.log(matchingProduct);
        expect(matchingProduct.rating.stars).toEqual(5);
    });
});