
export let cart ;
loadFromStorage();

export function loadFromStorage(){
cart =JSON.parse(localStorage.getItem('cart')) || [
{productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity : 2,
  deliveryOptionId : '1'
},{
  productId :'83d4ca15-0f35-48f5-b7a3-1ea210004f2e' ,
  quantity : 3 ,
  deliveryOptionId : '2'
}  
] ;
}
function saveToStorage() {
  localStorage.setItem('cart',JSON.stringify(cart))
}
export function  addToCart(productId){
  let matchingItem;
  
    cart.forEach((cartItem)=>{
      if (productId === cartItem.productId){
        matchingItem =cartItem ;
      }
    });
    
    if(matchingItem) {
      matchingItem.quantity += 1;
    }
    else {
       cart.push({
        productId ,
        quantity : 1 ,
        deliveryOptionId : '3'
    });
    }
    saveToStorage();
  }

  export function removeFromCart(productId){
    const newCart =[];
    cart.forEach((cartItem) =>{
      if (cartItem.productId !== productId){
        newCart.push(cartItem);
      }
    });
    cart =newCart;
    saveToStorage();
  }

 export function calculateCartQuantity(){
   let cartQuantity =0;

    cart.forEach((cartItem) => {
      cartQuantity +=cartItem.quantity;
    });
    return cartQuantity ;
}
 
 export function updateQuantity(productId ,newQuantity){
  let matchingItem ;

  cart.forEach((cartItem) =>{
    if(cartItem.productId === productId){
      matchingItem = cartItem ;
    }
  });
   
  matchingItem.quantity = newQuantity ;

  saveToStorage();
 }

export function updateDeliveryOption(productId ,deliveryOptionId){
   let matchingItem;
   
    cart.forEach((cartItem)=>{
      if (productId === cartItem.productId){
        matchingItem =cartItem ;
      }
    });

    if(!matchingItem){
    return;
   }
    matchingItem.deliveryOptionId=deliveryOptionId;
    saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load' , () =>{
  console.log(xhr.response);
  fun();
  });
  
  xhr.open('GET' , 'https://supersimplebackend.dev/cart') ;
  xhr.send();
}

export async function loadCartFetch(){
  const response =await fetch('https://supersimplebackend.dev/cart');
  const text = await response.text();
  console.log(text);
  return text;
}

