class Car{
  #brand ;
  #model ;
  speed = 0;
  isTrunkopen = false ;
  constructor(carDetails){
     this.#brand =carDetails.brand;
     this.#model =carDetails.model ;
  }
  displayInfo(){
    
    const TrunkStatus =this.isTrunkopen ? 'open' :'closed' ;

    console.log(`${this.#brand} ${this.#model} Speed : ${this.speed} Km/h , Trunk :${TrunkStatus}` );
   
  }

  go(){
    if(!this.isTrunkopen){
    this.speed += 5;

    if(this.speed >200){
      this.speed =200;
    }
  }
  }

  openTrunk(){
    if(this.speed === 0){
      this.isTrunkopen = true ;
    }
  }

  closeTrunk(){
    this.isTrunkopen =false ;
  }

  break(){
    this.speed -= 5;

    if(this.speed < 0){
      this.speed = 0 ;
    }
  }
}

class RaceCar extends Car{
  acceleration;

  constructor(carDetails){
   super(carDetails);
   this.acceleration = carDetails.acceleration;
  }

  go(){
    this.speed += this.acceleration;
    if(this.speed > 300){
      this.speed = 300;
    }
  }

  closeTrunk(){
    console.log('Race cars do not have the trunk')
  }
  openTrunk(){
    console.log('Race cars do not have the trunk')
  }
  displayInfo(){
    console.log(`${this.brand} , model :${this.model} speed :${this.speed} km/hr`);
  }

}



const car1 = new Car({brand :'Toyota' ,model :'Corolla'});

 const car2 = new Car({brand :'Tesla' ,model :'Model 3'});
 const raceCar =new RaceCar({brand :'McLaren' ,model :'F1',acceleration :20});
  
 car1.displayInfo();
 car2.displayInfo();


  car1.go();
   car1.go();
    car1.go();
    car1.displayInfo();
   
    
   car1.break();
    car1.break();
     car1.break();
     car1.openTrunk();
     car1.go();
    
      car1.displayInfo();
     car1.closeTrunk();
    car1.go();
    car1.displayInfo();

    car2.go();
    car2.displayInfo();


    raceCar.go();
    raceCar.go();
    raceCar.displayInfo();
    raceCar.closeTrunk();

//console.log(car1);
//console.log(car2);