class Student {
    constructor(firstName, lastName, age, grade){
        this.firstName = firstName
        this.lastName = lastName
        this.age = age
        this.grade = grade
    }
}

const student1 = new Student("Gabriel", "Gogolashvili", 15, "A3")

console.log(student1.firstName)
console.log(student1.lastName)
console.log(student1.age)
console.log(student1.grade)