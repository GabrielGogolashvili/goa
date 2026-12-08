class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand
        this.model = model
        this.year = year
    }

    start() {
        console.log(`${this.brand} ${this.model} started`)
    }

    stop() {
        console.log(`${this.brand} ${this.model} stopped`)
    }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) {
        super(brand, model, year)
        this.doors = doors
    }

    drive() {
        console.log(`${this.brand} ${this.model} is driving`)
    }
}

class Motorcycle extends Vehicle {
    constructor(brand, model, year, engine) {
        super(brand, model, year)
        this.engine = engine
    }

    wheelie() {
        console.log(`${this.brand} ${this.model} is doing a wheelie`)
    }
}

const car1 = new Car("mercedes", "benz", 2022, 4)
const motorcycle1 = new Motorcycle("yamaha", "r1", 2023, "1000cc")

console.log(car1)
console.log(motorcycle1)

car1.start()
car1.drive()
car1.stop()

motorcycle1.start()
motorcycle1.wheelie()
motorcycle1.stop()