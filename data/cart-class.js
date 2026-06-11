class Cart{
cartItems ;
#localStorageKey ;

   constructor (localStorageKey) {
        
    this.#localStorageKey =localStorageKey;
    this.#loadFromStorage();
    
   }

 #loadFromStorage(){
      this.cartItems =JSON.parse(localStorage.getItem(this.#localStorageKey)) || [
     ];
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
       resetCart() {
        this.cartItems = [];
        console.log('remove');
        this.saveToStorage();
        this.#loadFromStorage();
        }
}


     

export const cart = new Cart('cart');




