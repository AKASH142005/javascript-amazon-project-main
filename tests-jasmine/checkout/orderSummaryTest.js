import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import {loadFromStorage ,cart} from '../../data/cart.js';

describe(' test suite: renderOrderSummary' ,() =>{

     const productId1 ='15b6fc6f-327a-4ec4-896f-486349e85a3d';
     const productId2 ='83d4ca15-0f35-48f5-b7a3-1ea210004f2e';

  beforeEach(() =>{
    document.querySelector('.js-test-container').innerHTML = `
       <div class ="js-checkout-header"></div>
        <div class ="js-order-summary"></div>
        <div class ="js-payment-summary"></div>
    `;
   spyOn(localStorage ,'setItem');
     spyOn(localStorage ,'getItem').and.callFake(() =>{
                  return JSON.stringify([
            {productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
              quantity : 2,
              deliveryOptionId : '1'
             },{
              productId :'83d4ca15-0f35-48f5-b7a3-1ea210004f2e' ,
              quantity : 3 ,
              deliveryOptionId : '2'
             }  
             ]);
             }); 
    loadFromStorage();
    renderOrderSummary();
  })
  it('display the cart' , () =>{

    expect(
    document.querySelectorAll('.js-cart-item-container').length).toEqual(2);

    expect(
   document.querySelector(`.js-product-quantity-${productId1}`).innerText).toContain('Quantity: 2');
   expect(
   document.querySelector(`.js-product-quantity-${productId2}`).innerText).toContain('Quantity: 3');
  
    document.querySelector('.js-test-container').innerHTML = ``;
   });

   it('removes a product ' ,() => {
       

    document.querySelector(`.js-delete-link-${productId1 }`).click();
   
     expect(
    document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect(
    document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);

     expect(
    document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
    
    expect((cart.length)).toEqual(1);

    expect((cart[0].productId)).toEqual(productId2);
     document.querySelector('.js-test-container').innerHTML = ``;
     
   });

  });