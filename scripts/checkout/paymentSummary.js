import {cart} from '../../data/cart-class.js'
import { getProduct } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import {formatCurrency} from '../utils/money.js'
export function renderPaymentSummary(){
  let productpriceCents = 0;
  let ShippingPriceCents =0;
  let cartQuantity = 0 ;
  cart.cartItem.forEach((cartItem) =>{
   const product =getProduct(cartItem.productId);
    productpriceCents += product.priceCents * cartItem.quantity ;
    cartQuantity += cartItem.quantity ;

    console.log(productpriceCents);

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId) ;
    ShippingPriceCents += deliveryOption.priceCents
      
  });
  const totalBeforTaxCents = productpriceCents+ShippingPriceCents ;
  const taxCents = totalBeforTaxCents * 0.1 ;
  const totalCents = totalBeforTaxCents + taxCents;

  const paymentSummaryHTML = 
  `<div class="payment-summary">
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cartQuantity}):</div>
            <div class="payment-summary-money">$${formatCurrency(productpriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money js-payment-summary-shipping">$${formatCurrency(ShippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money js-payment-summary-total">$${formatCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>` ;

          document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
}
