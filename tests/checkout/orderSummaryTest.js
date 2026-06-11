import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import {cart} from '../../data/cart-class.js';
import { loadProducts ,loadProductsFetch} from '../../data/products.js';

describe(' test suite: renderOrderSummary' ,() =>{

     const productId1 ='15b6fc6f-327a-4ec4-896f-486349e85a3d';
     const productId2 ='83d4ca15-0f35-48f5-b7a3-1ea210004f2e';

     beforeAll(async () => {
      await loadProductsFetch();
     }
    );
  /*
     beforeAll((done) =>{
      loadProductsFetch().then(() =>{
        done();
      });
     });
     */

  beforeEach(() =>{
    document.querySelector('.js-test-container').innerHTML = `
       <div class ="js-checkout-header"></div>
        <div class ="js-order-summary"></div>
        <div class ="js-payment-summary"></div>
    `;
     cart.cartItems =[
            {productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
              quantity : 2,
              deliveryOptionId : '1'
             },{
              productId :'83d4ca15-0f35-48f5-b7a3-1ea210004f2e' ,
              quantity : 3 ,
              deliveryOptionId : '2'
             }  
             ];

      renderOrderSummary();
  });

  afterEach(() => {
    
    document.querySelector('.js-test-container').innerHTML = ``;
  });
  it('display the cart' , () =>{

    expect(document.querySelector(`.js-product-name-${productId1}`).innerText).toEqual('Intermediate Size Basketball');
    expect(document.querySelector(`.js-product-name-${productId2}`).innerText).toEqual('Adults Plain Cotton T-Shirt - 2 Pack');


    expect(document.querySelector(`.js-product-price-${productId1}`).innerText).toEqual('$20.95');
      expect(document.querySelector(`.js-product-price-${productId2}`).innerText).toEqual('$7.99');
    expect(
    document.querySelectorAll('.js-cart-item-container').length).toEqual(2);

    expect(
   document.querySelector(`.js-product-quantity-${productId1}`).innerText).toContain('Quantity: 2');
   expect(
   document.querySelector(`.js-product-quantity-${productId2}`).innerText).toContain('Quantity: 3');
  
   });

   it('removes a product ' ,() => {
       

    document.querySelector(`.js-delete-link-${productId1 }`).click();
   
     expect(
    document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect(
    document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);

     expect(
    document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
    
    expect((cart.cartItems.length)).toEqual(1);

    expect((cart.cartItems[0].productId)).toEqual(productId2);

   });
   
   it('update the delivery option' ,() =>{
    document.querySelector(`.js-delivery-option-${productId1}-1`).click();
    
    expect(
      document.querySelector(`.js-delivery-option-input-${productId1}-1`).checked
    ).toEqual(true);

    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual(productId1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual('1');
    
     expect(
      document.querySelector('.js-payment-summary-shipping').innerText)
     .toEqual('$4.99');
     expect(
     document.querySelector('.js-payment-summary-total').innerText
     ).toEqual('$77.95');
   });

  });