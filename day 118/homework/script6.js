let student = {
    name: "Nika",
    age: 20,
    city: "Tbilisi"
}

let copy = {
    ...student,
    name: "Giorgi",
    age: 22,
    grade: "A"
}

console.log(student)
console.log(copy)