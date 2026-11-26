const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"]

const [firstStudent, secondStudent, ...otherStudents] = students

console.log(firstStudent)
console.log(secondStudent)
console.log(otherStudents)

const updated= [...otherStudents, "Saba"]

console.log(updated)