let numbers = [10, 20, 30, 40, 50]

let copy = [...numbers]

copy[0] = 100
copy[copy.length - 1] = 500

numbers = [...numbers, 60]

console.log(numbers)
console.log(copy)