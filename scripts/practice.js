import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

import isSatSun from './practice2.js';

const todayDate = dayjs();
const dateString =todayDate.format('MMMM D');
console.log(dateString);

// 1 month
const oneMonthAfter = todayDate.add(1,'month');

console.log(oneMonthAfter.format('MMMM D'))

const oneMonthBefore = todayDate.subtract(1 ,'month')

console.log(oneMonthBefore.format('MMMM D'))

console.log(todayDate.format('dddd'));

//Holiday function  
let date =dayjs();
console.log(date.format('dddd MMMM D'));
console.log(isSatSun(date));

date =dayjs().add(3,'days');
console.log(date.format('dddd MMMM D'));
console.log(isSatSun(date));





