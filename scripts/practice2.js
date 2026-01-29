
export default function isWeekend(date) {
   const  WeekendDays = date.format('dddd');
   return WeekendDays === 'Sunday' || WeekendDays === 'Saturday';
}