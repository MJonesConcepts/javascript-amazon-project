class Car {
#make;
#model;
isTrunkOpen;
speed;

    constructor (carFacts) {
        this.#make = carFacts.make;
        this.#model = carFacts.model;
        this.isTrunkOpen = 'closed';
        this.speed = 0;
    }
    
    openTrunk() {
        if (this.type === 'Race Car') {
            return;
        } else if ( this.speed === 0 && this.isTrunkOpen === 'closed') {
            this.isTrunkOpen = 'open';
        } else {
            return;
        }
    
    }

    closeTrunk() {
        if (this.type === 'Race Car') {
            return;
        } else if (this.isTrunkOpen === 'open') {
            this.isTrunkOpen = 'closed';
        }

    }

    go() {
        if (this.type === 'Race Car' && this.speed >= 300) {
            this.speed = 300;
        } else if (this.type === 'Race Car' && this.speed > 0) {
            this.speed *= 20;
        } else if (this.speed < 200 && this.isTrunkOpen === 'closed') {
            this.speed += 5;
        } else {
            return;
        }
    }
 
    brake() {
       if (this.speed > 0) {
            this.speed -= 5;
        } 
    }

    displayInfo() {
        console.log(`${this.#make} ${this.#model}, Speed: ${this.speed} K/hr, Trunk: ${this.isTrunkOpen} `);
    }
    
}

class RaceCar extends Car {
    type;
    acceleration;

    constructor(carFacts) {
      super(carFacts);
      this.type = 'Race Car'
      this.acceleration = 20;
      
    }
}


export const cars = [
    {
        make: 'Ford',
        model: 'Mustang'
    },
    {
        make: 'Ford',
        model: 'F-150'
    },
    {
        make: 'Honda',
        model: 'Accord'
    },
    {
        make: 'Toyota',
        model: 'Tundra'
    },
].map((carFacts) => {
 return new Car(carFacts);
});

const raceCar1 = new RaceCar({
    make: 'McLaren',
    model: 'F1',
    type: 'Race Car',
    acceleration: 20,
})

const raceCar2 = new RaceCar({
    make: 'Ferrari',
    model: 'F1',
    type: 'Race Car',
    acceleration: 20,
})

const Car1 = new Car({
    make: 'Ford',
    model: 'Mustang'
});
const Car2 = new Car({
    make: 'Honda',
    model: 'Accord'
});

const Car3 = new Car({
    make: 'Toyota',
    model: 'Tundra'
});
    console.log(raceCar1);
    console.log(raceCar2);
    console.log(Car1);
    console.log(Car2);
    console.log(Car3);

    raceCar1.go(); raceCar1.go();
    raceCar2.go(); raceCar2.go(); raceCar2.go(); raceCar2.go(); raceCar2.go();
    Car1.openTrunk();
    Car2.go(); Car2.go(); Car2.go(); Car2.go(); Car2.go(); Car2.brake(); Car2.brake();
    Car2.openTrunk();
    Car3.openTrunk();
    Car3.go(); Car3.go(); Car3.brake(); Car3.go(); Car3.go(); Car3.brake(); Car3.brake();
    
    raceCar1.displayInfo();
    raceCar2.displayInfo();
    Car1.displayInfo();
    Car2.displayInfo();
    Car3.displayInfo();