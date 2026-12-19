class Airplane{
    constructor(brand, model, productionYear){
        this.brand = brand
        this.model = model
        this.productionYear = productionYear
    }

    #fuel = 500
    #ticketPrice = 0

    get fuel(){
        return this.#fuel
    }

    set fuel(value){
        if (value >= 0 && value <= 1000)
            this.#fuel = value
    }

    get ticketPrice(){
        return this.#ticketPrice
    }

    set ticketPrice(cost){
        if (cost <= 0){
            console.log("price should be above 0")            
        } else if (cost > 0){
            this.#ticketPrice = cost
        }
    }
}