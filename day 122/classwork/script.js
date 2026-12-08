class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }

    getInfo(){
        return `${this.brand} ${this.model} ${this.year} ${this.color}`
    }

    changeColor(newColor) {
        this.color = newColor
    }

    getAge() {
        return 2026 - this.year
    }

    startEngine() {
        console.log(`${this.brand} ${this.model} engine started`)
    }
}

const myCar = new Car("bmw", "m5", 2020, "black")

console.log(myCar.getInfo())
myCar.changeColor("red")
console.log(myCar.getInfo())
console.log(myCar.getAge())
myCar.startEngine()