class Product {
    constructor(name, price, brand) {
        this.name = name
        this.price = price
        this.brand = brand
    }

    showInfo() {
        console.log(`${this.brand} ${this.name}, price: $${this.price}`)
    }

    showPrice() {
        console.log(`price: $${this.price}`)
    }
}

class Phone extends Product {
    constructor(name, price, brand, storage, camera) {
        super(name, price, brand)
        this.storage = storage
        this.camera = camera
    }

    takePhoto() {
        console.log(`${this.name} is taking a photo`)
    }
}

class Laptop extends Product {
    constructor(name, price, brand, ram, processor) {
        super(name, price, brand)
        this.ram = ram
        this.processor = processor
    }

    runProgram() {
        console.log(`${this.name} is running a program`)
    }
}

class Headphones extends Product {
    constructor(name, price, brand, wireless, battery) {
        super(name, price, brand)
        this.wireless = wireless
        this.battery = battery
    }

    playMusic() {
        console.log(`${this.name} is playing music`)
    }
}

const phone1 = new Phone("phone1", 999, "idk", "idk", "idk")
const phone2 = new Phone("phone2", 899, "idk2", "idk2", "idk2")

const laptop1 = new Laptop("laptop1", 1999, "idk3", "idk3", "idk3")
const laptop2 = new Laptop("laptop1", 1799, "idk4", "idk4", "idk4")

const headphones1 = new Headphones("headphone1", 399, "idk", true, "idk")
const headphones2 = new Headphones("headphone2", 349, "idk", true, "idk")

console.log(phone1)
console.log(phone2)
console.log(laptop1)
console.log(laptop2)
console.log(headphones1)
console.log(headphones2)

phone1.showInfo()
phone1.showPrice()
phone1.takePhoto()

phone2.showInfo()
phone2.showPrice()
phone2.takePhoto()

laptop1.showInfo()
laptop1.showPrice()
laptop1.runProgram()

laptop2.showInfo()
laptop2.showPrice()
laptop2.runProgram()

headphones1.showInfo()
headphones1.showPrice()
headphones1.playMusic()

headphones2.showInfo()
headphones2.showPrice()
headphones2.playMusic()