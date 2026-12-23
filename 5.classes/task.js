// 1. Печатное издание
class PrintEditionItem {
    constructor(name, releaseDate, pagesCount) {
        this.name = name;
        this.releaseDate = releaseDate;
        this.pagesCount = pagesCount;
        this._state = 100;
        this.type = null;
    }

    fix() {
        this.state = this.state * 1.5;
    }

    set state(newState) {
        if (newState < 0) {
            this._state = 0;
        } else if (newState > 100) {
            this._state = 100;
        } else {
            this._state = newState;
        }
    }

    get state() {
        return this._state;
    }
}

class Magazine extends PrintEditionItem {
    constructor(name, releaseDate, pagesCount) {
        super(name, releaseDate, pagesCount);
        this.type = "magazine";
    }
}

class Book extends PrintEditionItem {
    constructor(author, name, releaseDate, pagesCount) {
        super(name, releaseDate, pagesCount);
        this.author = author;
        this.type = "book";
    }
}

class NovelBook extends Book {
    constructor(author, name, releaseDate, pagesCount) {
        super(author, name, releaseDate, pagesCount);
        this.type = "novel";
    }
}

class FantasticBook extends Book {
    constructor(author, name, releaseDate, pagesCount) {
        super(author, name, releaseDate, pagesCount);
        this.type = "fantastic";
    }
}

class DetectiveBook extends Book {
    constructor(author, name, releaseDate, pagesCount) {
        super(author, name, releaseDate, pagesCount);
        this.type = "detective";
    }
}

// 2. Библиотека
class Library {
    constructor(name) {
        this.name = name;
        this.books = [];
    }

    addBook(book) {
        if (book.state > 30) {
            this.books.push(book);
        }
    }

    findBookBy(type, value) {
        return this.books.find((book) => book[type] === value) || null;
    }

    giveBookByName(bookName) {
        const index = this.books.findIndex((book) => book.name === bookName);

        if (index === -1) {
            return null;
        }

        return this.books.splice(index, 1)[0];
    }
}

// Тестовый сценарий
const library = new Library("Городская библиотека");

library.addBook(new Magazine("Мурзилка", 1924, 60));
library.addBook(new NovelBook("Герберт Уэллс", "Машина времени", 1895, 138));
library.addBook(new FantasticBook("Аркадий и Борис Стругацкие", "Пикник на обочине", 1972, 168));

if (library.findBookBy("releaseDate", 1919) === null) {
    library.addBook(new NovelBook("Сомерсет Моэм", "Луна и грош", 1919, 256));
}

const givenBook = library.giveBookByName("Луна и грош");
console.log("Выдана книга: " + givenBook.name);

givenBook.state = 20;
console.log("Состояние после повреждения: " + givenBook.state); // 20

givenBook.fix();
library.addBook(givenBook);
console.log("Состояние: " + givenBook.state + ", книг: " + library.books.length);

givenBook.fix();
library.addBook(givenBook);
console.log("Состояние: " + givenBook.state + ", книг: " + library.books.length);
