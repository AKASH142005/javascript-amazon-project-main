class Cart{
cartItem ;
#localStorageKey ;

   constructor (localStorageKey) {
        
    this.#localStorageKey =localStorageKey;
    this.#loadFromStorage();
    
   }

 #loadFromStorage(){
      this.cartItems =JSON.parse(localStorage.getItem(this.#localStorageKey)) || [
      {productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 2,
        deliveryOptionId : '1'
      },{
        productId :'83d4ca15-0f35-48f5-b7a3-1ea210004f2e' ,
        quantity : 3 ,
        deliveryOptionId : '2'
      }];
    }
     saveToStorage() {
     localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems));
    }
  
   addToCart(productId ,selectorQuantity){
      let matchingItem;
      
        this.cartItems.forEach((cartItem)=>{
          if (productId === cartItem.productId){
            matchingItem =cartItem ;
          }
        });
        
        if(matchingItem) {
          matchingItem.quantity += selectorQuantity;
        }
        else {
          this.cartItems.push({
            productId ,
            quantity : 1 ,
            deliveryOptionId : '3'
        });
        }
        this.saveToStorage();
      }
      
    removeFromCart(productId){
        const newCart =[];
        this.cartItems.forEach((cartItem) =>{
          if (cartItem.productId !== productId){
            newCart.push(cartItem);
          }
        });
        this.cartItems =newCart;
        this.saveToStorage();
      }
      
      calculateCartQuantity(){
         let cartQuantity =0;
      
          this.cartItems.forEach((cartItem) => {
            cartQuantity +=cartItem.quantity;
          });
          return cartQuantity ;
      }

      updateQuantity(productId ,newQuantity){
          let matchingItem ;

          this.cartItems.forEach((cartItem) =>{
            if(cartItem.productId === productId){
              matchingItem = cartItem ;
            }
          });
          
          matchingItem.quantity = newQuantity ;

          this.saveToStorage();
        }
           updateDeliveryOption(productId ,deliveryOptionId){
            let matchingItem;
            
              this.cartItems.forEach((cartItem)=>{
                if (productId === cartItem.productId){
                  matchingItem =cartItem ;
                }
              });

              if(!matchingItem){
              return;
            }
              matchingItem.deliveryOptionId=deliveryOptionId;
              this.saveToStorage();
          }
}


     

export const cart = new Cart('cart');
const businessCart =new Cart('cart-business');


console.log(cart);
console.log(businessCart);

console.log(businessCart instanceof Cart);

