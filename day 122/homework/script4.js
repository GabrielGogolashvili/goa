class LibraryItem {
    constructor(title, author, year) {
        this.title = title
        this.author = author
        this.year = year
    }

    showInfo() {
        console.log(`${this.title} by ${this.author}, published in ${this.year}`)
    }

    getAge() {
        return 2026 - this.year
    }
}

class Book extends LibraryItem {
    constructor(title, author, year, pages, genre) {
        super(title, author, year)
        this.pages = pages
        this.genre = genre
    }

    read() {
        console.log(`reading ${this.title}`)
    }
}

class Magazine extends LibraryItem {
    constructor(title, author, year, issueNumber, month) {
        super(title, author, year)
        this.issueNumber = issueNumber
        this.month = month
    }

    open() {
        console.log(`opening ${this.title} magazine`)
    }
}

const book1 = new Book("book1", "author1", 1991, 323, "genre1")
const book2 = new Book("book2", "author2", 1937, 310, "genre2")

const magazine1 = new Magazine("title1", "author3", 2020, 15, "march")
const magazine2 = new Magazine("title2", "author4", 2022, 28, "July")

console.log(book1)
console.log(book2)
console.log(magazine1)
console.log(magazine2)

book1.showInfo()
console.log(book1.getAge())
book1.read()

book2.showInfo()
console.log(book2.getAge())
book2.read()

magazine1.showInfo()
console.log(magazine1.getAge())
magazine1.open()

magazine2.showInfo()
console.log(magazine2.getAge())
magazine2.open()