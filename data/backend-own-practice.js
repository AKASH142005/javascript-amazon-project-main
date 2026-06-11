
  const xhr =new XMLHttpRequest();
  xhr.addEventListener('load' ,() =>{
    console.log(xhr.response);
     console.log('------------------------------------');
  });
  xhr.open('GET' ,'https://supersimplebackend.dev/greeting' );
  xhr.send();

fetch('https://supersimplebackend.dev/greeting').then((response) =>
  {
    return response.text();
  }).then((text) =>{
    console.log(text);
    console.log('------------------------------------');
  });
   

  async function greeting() {
   const response = await fetch('https://supersimplebackend.dev/greeting');
   const text = await response.text();
   console.log(text);
      console.log('------------------------------------');
  }
  greeting();


async function postGreeting(){

  const response =await fetch('https://supersimplebackend.dev/greeting' , {
    method :'POST',
    headers :{
      'content-Type':'application/json'
    },
    body :JSON.stringify({
      name :'akash'
    })
  });
    const text =await response.text(); 

    console.log(text);
     console.log('------------------------------------');
}
postGreeting();


async function getamazon(){

  try{
  const response =await fetch('https://amazon.com' );
    const text =await response.text(); 
    console.log(text);

} catch (error){

  console.log('CORS error. You request was blocked by the backend.');
}

}


async function  postGreeting1() {
  try{
    const response =await fetch('https://supersimplebackend.dev/greeting',{
      method :'POST' ,
      headers : {
        'Content-Type':'application/json'
      }
    });
    if(response.status >=400){
    throw response;
     }
    const text =await response.text();
    console.log(text);
  } catch(error){
   if(error.status === 400){
    const errorMessage =await error.json();
    console.log(errorMessage);
   }
   else{
    console.log('Network error');
   }
  }
}
postGreeting1();

