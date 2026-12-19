class BankAcc{
    #balance = 1000

    constructor(user, accNum){
        this.user = user
        this.accNum = accNum
    }

    get balance(){
        if (this.#balance === 0){
            return "broke"
        }
        return this.#balance
    }

    set balance(newBalance){
        if (newBalance < 0){
            console.log("invalid balance")
        } else{
            this.#balance = newBalance
        }
    }

    deposit(amount){
        this.balance = this.#balance + amount
    }

    withdraw(amount){
        if (amount > this.#balance) {
            console.log("not enough money")
        } else {
            this.balance = this.#balance - amount
        }
    }

    showAccountInfo(){
        console.log("Owner:", this.username)
        console.log("Account Number:", this.accountNumber)
        console.log("Balance:", this.balance)
    }
}

const account1 = new BankAcc("giorgi", 123456)
const account2 = new BankAcc("nino", 789012)

console.log("account1:")
account1.showAccountInfo()
account1.deposit(500)
console.log("after deposit:", account1.balance)
account1.withdraw(200)
console.log("after withdraw:", account1.balance)
account1.balance = 2000
console.log("after setter:", account1.balance)

console.log("account2:")
account2.showAccountInfo()
account2.deposit(1000)
console.log("After deposit:", account2.balance)
account2.withdraw(500)
console.log("After withdraw:", account2.balance)
account2.balance = -100
console.log("After setter:", account2.balance)
account2.withdraw(5000)
account2.showAccountInfo()