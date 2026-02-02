 import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
 import {renderOrderSummary} from './checkout/orderSummary.js';
 import { renderPaymentSummary } from './checkout/paymentSummary.js';
 import { loadProducts  ,loadProductsFetch} from '../data/products.js';
 import { loadCart } from '../data/cart.js';
 //import '../data/cart-class.js';
 //import '../data/practice-oops.js'
 //import '../data/backend-practice.js'
/*
 new Promise((resolve) =>{
  console.log('start promise')
  loadProducts( () =>{
    console.log('finished loading');
    resolve();
  });
 }).then(() =>{
  console.log('next step');
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
 });
*/


async function loadPage(){

  try{
      
      //throw 'error1';

      await loadProductsFetch();

      const value = await new Promise((resolve ,reject) => {
       // throw 'error2';
    loadCart(() =>{
      resolve('Value3');
     // reject('error3');
    });
   });
   
  } catch (error){
         console.log('Unexpected error .Please try again later');
  }
  
   renderCheckoutHeader();
   renderOrderSummary();
   renderPaymentSummary();

}

loadPage();


/*
Promise.all([
  loadProductsFetch()
,
 new Promise((resolve) => {
    loadCart(() =>{
      resolve();
    });
  })
]).then((value) =>{
  console.log(value);
   renderCheckoutHeader();
   renderOrderSummary();
   renderPaymentSummary();
});
*/
/*
Promise.all([
  new Promise((resolve) =>{
  loadProducts(() =>{
    resolve('value1');
  });
}),
 new Promise((resolve) => {
    loadCart(() =>{
      resolve();
    });
  })
]).then((value) =>{
  console.log(value);
   renderCheckoutHeader();
   renderOrderSummary();
   renderPaymentSummary();
});
*/

/*
new Promise((resolve) =>{
  loadProducts(() =>{
    resolve('value1');
  });
}).then((value) =>{
  console.log(value);
  return new Promise((resolve) => {
    loadCart(() =>{
      resolve();
    });
  });
}).then(()=>{
   renderCheckoutHeader();
   renderOrderSummary();
   renderPaymentSummary();
});
*/

/*
  loadProducts(() =>{
    loadCart(() =>{
      renderCheckoutHeader();
      renderOrderSummary();
      renderPaymentSummary();
    })
  });
  */

 /*
loadProducts(() =>{
renderCheckoutHeader();
renderOrderSummary();
renderPaymentSummary();
});
*/

