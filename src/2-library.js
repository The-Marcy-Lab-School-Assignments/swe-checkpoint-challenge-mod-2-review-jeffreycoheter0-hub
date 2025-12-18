// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }
}

class Library {
    #books = [];
    #checkedOut = [];

    constructor(name) {
        this.name = name;
    }

    getBooks() {
        return this.#books;
    }

    getCheckedOut() {
        return this.#checkedOut;
    }

    addBook(book) {
        this.#books.push(book);
    }

    checkoutBook(title) {
        const book = this.#books.findIndex(book => book.title === title);

        if (book.isAvailable === false) {
            return false;
        } else {
            this.#checkedOut.push(this.#books[book]);
            this.#books.splice(book, 1);
            book.isAvailable = false;
            return true;
        }
    }

    returnBook(title) {
        const book = this.#checkedOut.findIndex(book => book.title === title);

        if (book === -1) {
            return false;
        } else {
            this.#checkedOut.push(this.#books[book]);
            this.#checkedOut.splice(book, 1);
            book.isAvailable = true;
            return true;
        }
    }
}

module.exports = { Book, Library };
