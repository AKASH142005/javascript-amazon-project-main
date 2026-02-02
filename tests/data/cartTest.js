import {cart} from '../../data/cart-class.js'



describe('Test suite : addToCart ' , () =>{
    
  beforeEach(() =>{
      spyOn(localStorage ,'setItem');
  });

  it('adds an existing product to the cart' ,    () =>{
  
  cart.cartItems =[
      {
        productId :'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 1,
        deliveryOptionId :'2'
      }
     ];
 


   cart.addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d',1);
   expect(cart.cartItems.length).toEqual(1);

     expect(localStorage.setItem)
     .toHaveBeenCalledTimes(1);

     
     expect(cart.cartItems[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');

       expect(cart.cartItems[0].quantity).toEqual(2);
  }); 


  it('adds a new product to the cart ' ,() =>{
 
 
    
     cart.cartItems=[];
     cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6',1);

     expect(localStorage.setItem).toHaveBeenCalledWith('cart' ,JSON.stringify([{
      productId :'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity :1,
      deliveryOptionId :'3'
     }]));

     expect(cart.cartItems.length).toEqual(1);
     expect(localStorage.setItem)
     .toHaveBeenCalledTimes(1);

     expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

       expect(cart.cartItems[0].quantity).toEqual(1);
     
  });
});

 describe('Test suite: removeFromCart' ,() =>{
  
  beforeEach(() =>{
    spyOn(localStorage, 'setItem');
    
     cart.cartItems = [
      {
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 1,
        deliveryOptionId : '1'
      }
    ]
 });
      

  it('remove a productId that in the cart' ,() =>{

     
      cart.removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      
      expect(cart.cartItems.length).toEqual(0);
      expect((localStorage.setItem)).toHaveBeenCalledTimes(1);
      

  });

  it('does nothing the product is not in the cart' ,() =>{

    cart.removeFromCart('does not exit');
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    

  });

  
 });