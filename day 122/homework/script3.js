class Character {
    constructor(name, health, level) {
        this.name = name
        this.health = health
        this.level = level
    }

    introduce() {
        console.log(`${this.name}, level: ${this.level}`)
    }

    showHealth() {
        console.log(`${this.name} has ${this.health} health`)
    }
}

class Warrior extends Character {
    constructor(name, health, level, weapon) {
        super(name, health, level)
        this.weapon = weapon
    }

    attack() {
        console.log(`${this.name} attacks the opponent with a ${this.weapon}`)
    }
}

class Mage extends Character {
    constructor(name, health, level, magicType) {
        super(name, health, level)
        this.magicType = magicType
    }

    castSpell() {
        console.log(`${this.name} uses ${this.magicType} magic`)
    }
}

class Archer extends Character {
    constructor(name, health, level, arrowCount) {
        super(name, health, level)
        this.arrowCount = arrowCount
    }

    shoot() {
        console.log(`${this.name} shoots an arrow`)
    }
}

const warrior1 = new Warrior("toko", 150, 10, "axe")
const warrior2 = new Warrior("jim", 120, 8, "sword")

const mage1 = new Mage("aliki", 80, 15, "fire")
const mage2 = new Mage("spyridon", 90, 12, "ice")

const archer1 = new Archer("john", 100, 9, 25)
const archer2 = new Archer("nicholas", 110, 11, 40)

console.log(warrior1)
console.log(warrior2)
console.log(mage1)
console.log(mage2)
console.log(archer1)
console.log(archer2)

warrior1.introduce()
warrior1.showHealth()
warrior1.attack()

warrior2.introduce()
warrior2.showHealth()
warrior2.attack()

mage1.introduce()
mage1.showHealth()
mage1.castSpell()

mage2.introduce()
mage2.showHealth()
mage2.castSpell()

archer1.introduce()
archer1.showHealth()
archer1.shoot()

archer2.introduce()
archer2.showHealth()
archer2.shoot()