let groupA = ["Nika", "Gio"]
let groupB = ["Ana", "Mariam"]
let groupC = ["Luka", "Saba"]

let allStudents = [...groupA, ...groupB, ...groupC]

allStudents = ["Goga", ...allStudents, "Data", "Tornike"]

let best = [
    ...allStudents.slice(0, 3),
    ...allStudents.slice(-2)
]

console.log(allStudents)
console.log(best)