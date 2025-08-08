class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getInfor(): string {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}, Year: ${this.year}`;
    }

    getId(): number {
        return this.id;
    }
    updateInfo(title: string, author: string, year: number): void {
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library {
    private books: Book[] = [];
    addBook(book: Book): void {
        this.books.push(book);
    }
    viewBooks(): void {
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfor()}`);
        });
    }
    deleteBookById(id: number): boolean {
        const index = this.books.findIndex(b => b.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }
    updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): boolean {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor, newYear);
            return true;
        }
        return false;
    }
    searchBooksByTitle(title: string): void {
        const foundBooks = this.books.filter(book =>
            book.getInfor().toLowerCase().includes(title.toLowerCase())
        );
        if (foundBooks.length === 0) {
            console.log("Không tìm thấy sách nào với tên đã nhập.");
        } else {
            foundBooks.forEach((book, index) => {
                console.log(`Tìm thấy ${index + 1}: ${book.getInfor()}`);
            });
        }
    }
}
const b1 = new Book(1, "To Kill a Mockingbird", "Harper Lee", 1960);
const b2 = new Book(2, "1984", "George Orwell", 1949);
const b3 = new Book(3, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const b4 = new Book(4, "The Catcher in the Rye", "J.D. Salinger", 1951);
const b5 = new Book(5, "Pride and Prejudice", "Jane Austen", 1813);

const library = new Library();
library.addBook(b1);
library.addBook(b2);
library.addBook(b3);
library.addBook(b4);
library.addBook(b5);
library.updateBookById(3, "The Great Gatsby (Updated)", "F. Scott Fitzgerald (Updated)", 1926);
library.deleteBookById(2);

library.viewBooks();
library.searchBooksByTitle("gatsby");