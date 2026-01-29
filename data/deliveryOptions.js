import  dayjs  from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
export const deliveryOptions =[{
  id : '1',
  deliveryDays : 7 ,
  priceCents : 0
},{
id : '2' ,
deliveryDays : 3,
priceCents : 499
},{
  id :'3' ,
  deliveryDays :1 ,
  priceCents :999
}];

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;
  deliveryOptions.forEach((option) =>{
    if(deliveryOptionId === option.id){
        deliveryOption = option ;
    }
  });
  return deliveryOption || deliveryOption[0];
}

export function calculateDeliveryDate(deliveryOption){
  let remainingDays =deliveryOption.deliveryDays;
  let deliveryDate =dayjs();
  deliveryDate =deliveryDate.add(remainingDays ,'days');     
    while(isWeekend(deliveryDate)){
       deliveryDate = deliveryDate.add(1 ,'days');
      }
     const dateString = deliveryDate.format(
                'dddd, MMMM D'
       );
       return dateString ;
   }

function isWeekend(date){
  let day =date.format('dddd')
   return day === 'Saturday' || day ==='Sunday' ;
}