import { getProduct, Product, Appliance, Clothing, loadProducts, products } from "../../data/products.js";

describe('test Suite: getProduct', () => {
    beforeAll((done) => {
        loadProducts(() => {
            done()
        });
       
    });
    it('finds matching product of entered ID', () => {
        let matchingProduct = getProduct("15b6fc6f-327a-4ec4-896f-486349e85a3d");
        expect(matchingProduct.rating.stars).toEqual(4);
    });
});

describe('test Suite: Class: Product', () => {
    let product;
    beforeEach(() => {
        product = new Product({
            id: "Ac2837e9-5325-403b-c7cf-57fde044a955",
            image: "images/products/blame_cover_pnl.jpg",
            name: "Blame! Issue #1:  Master Edition",
            rating: {
            stars: 5,
            count: 2470
            },
            priceCents: 1999,
            keywords: [
            "blame!",
            "comic",
            "graphic novel",
            "art"
            ]
        });

    });

    it('has correct properties', () => {
        
        expect(product.id).toEqual("Ac2837e9-5325-403b-c7cf-57fde044a955");
        expect(product.rating).toEqual({
            stars: 5,
            count: 2470
            })
    });

    it('does not display extra info', () => {
        
        expect(product.extraInfoHTML()).toEqual('');
    });


});

describe('test Suite: Class: Appliance', () => {
    let appliance
    beforeEach(() => {
        appliance = new Appliance({
            id: "54e0eccd-8f36-462b-b68a-8182611d9add",
            image: "images/products/black-2-slot-toaster.jpg",
            name: "2 Slot Toaster - Black",
            rating: {
            stars: 5,
            count: 2197
            },
            priceCents: 1899,
            keywords: [
            "toaster",
            "kitchen",
            "appliances"
            ],
            type: 'Appliance',
            instructionLink: "images/appliance-instructions.png",
            warrantyLink:"images/appliance-warranty.png"

        });
    });
    it('has correct properties', () => {
        expect(appliance.id).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
        expect(appliance.rating).toEqual({
            stars: 5,
            count: 2197
            })
    });

    it('does display extra info', () => {
        
        expect(appliance.extraInfoHTML()).toEqual(`
        <a href="images/appliance-instructions.png" target="_blank">
        Instructions
        </a>
        <a href="images/appliance-warranty.png" target="_blank">
        Warranty
        </a>
      `);
    });
    
});

describe('test Suite: Class: Clothing', () => {
    let clothing;
    beforeEach(() => {
        clothing = new Clothing({
            id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
            image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
            name: "Adults Plain Cotton T-Shirt - 2 Pack",
            rating: {
            stars: 4.5,
            count: 56
            },
            priceCents: 799,
            keywords: [
            "tshirts",
            "apparel",
            "mens"
            ],
            type: "clothing",
            sizeChartLink: "images/clothing-size-chart.png"
        });
    });
    it('has correct properties', () => {
        
        expect(clothing.id).toEqual("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
        expect(clothing.rating).toEqual({
            stars: 4.5,
            count: 56
            })
    });

    it('does not display extra info', () => {
        
        expect(clothing.extraInfoHTML()).toEqual(`
        <a href="images/clothing-size-chart.png" target="_blank">
        Size chart
        </a>
      `);
    });
});