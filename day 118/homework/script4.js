let first = [5, 10, 15]
let second = [20, 25, 30]
let third = [35, 40, 45]

let allNumbers = [...first, ...second, ...third]

let newN = [...third, ...first, ...second]

newN = [0, ...newN, 50, 55]

console.log(allNumbers)
console.log(newN)
console.log(first)
console.log(second)
console.log(third)