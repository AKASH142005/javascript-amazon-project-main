class Cart{
cartItem ;
#localStorageKey ;

   constructor (localStorageKey) {
        
    this.#localStorageKey =localStorageKey;
    this.#loadFromStorage();
    
   }

 #loadFromStorage(){
      this.cartItem =JSON.parse(localStorage.getItem(this.#localStorageKey)) || [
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
     localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItem));
    }
  
   addToCart(productId){
      let matchingItem;
      
        this.cartItem.forEach((cartItem)=>{
          if (productId === cartItem.productId){
            matchingItem =cartItem ;
          }
        });
        
        if(matchingItem) {
          matchingItem.quantity += 1;
        }
        else {
          this.cartItem.push({
            productId ,
            quantity : 1 ,
            deliveryOptionId : '3'
        });
        }
        this.saveToStorage();
      }
      
    removeFromCart(productId){
        const newCart =[];
        this.cartItem.forEach((cartItem) =>{
          if (cartItem.productId !== productId){
            newCart.push(cartItem);
          }
        });
        this.cartItem =newCart;
        this.saveToStorage();
      }
      
      updateQuantity(productId ,newQuantity){
          let matchingItem ;

          this.cartItem.forEach((cartItem) =>{
            if(cartItem.productId === productId){
              matchingItem = cartItem ;
            }
          });
          
          matchingItem.quantity = newQuantity ;

          this.saveToStorage();
        }
           updateDeliveryOption(productId ,deliveryOptionId){
            let matchingItem;
            
              this.cartItem.forEach((cartItem)=>{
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
}


     

export const cart = new Cart('cart-oop');
const businessCart =new Cart('cart-business');


console.log(cart);
console.log(businessCart);

console.log(businessCart instanceof Cart);

