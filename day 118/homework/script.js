let fruits = ["Apple", "Banana", "Orange"]
let vegetables = ["Carrot", "Potato", "Tomato"]

let food = [...fruits, ...vegetables]

food = ["Cucumber", ...food, "Mango"]

console.log(fruits)
console.log(vegetables)
console.log(food)