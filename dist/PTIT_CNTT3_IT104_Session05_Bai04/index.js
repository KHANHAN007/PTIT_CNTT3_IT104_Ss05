"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vahicle {
    name;
    year;
    company;
    id;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Year: ${this.year}`);
        console.log(`Company: ${this.company}`);
    }
}
let car = new Vahicle(1, "Toyota Camry", 2020, "Toyota");
car.printInfo();
//# sourceMappingURL=index.js.map