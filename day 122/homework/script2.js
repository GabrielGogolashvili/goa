class Person {
    constructor(name, surname, age) {
        this.name = name
        this.surname = surname
        this.age = age
    }

    introduce() {
        console.log(`${this.name} ${this.surname}, age: ${this.age}`)
    }
}

class Student extends Person {
    constructor(name, surname, age, grade, subject) {
        super(name, surname, age)
        this.grade = grade
        this.subject = subject
    }

    study() {
        console.log(`${this.name} is studying ${this.subject}`)
    }
}

class Teacher extends Person {
    constructor(name, surname, age, salary, subject) {
        super(name, surname, age)
        this.salary = salary
        this.subject = subject
    }

    teach() {
        console.log(`${this.name} teaches ${this.subject}`)
    }
}

const student1 = new Student("gio", "gvari1", 16, 10, "math")
const student2 = new Student("ana", "gvari2", 17, 11, "physics")
const teacher1 = new Teacher("david", "gvari3", 35, 3000, "georgian")
const teacher2 = new Teacher("sarah", "gvari4", 40, 3500, "english")

student1.introduce()
student1.study()

student2.introduce()
student2.study()

teacher1.introduce()
teacher1.teach()

teacher2.introduce()
teacher2.teach()