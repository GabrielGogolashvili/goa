const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
}

const { name, position, ...otherInfo } = employee

console.log(name)
console.log(position)
console.log(otherInfo)

const updated = {
    ...otherInfo,
    department: "IT"
}

console.log(updated)