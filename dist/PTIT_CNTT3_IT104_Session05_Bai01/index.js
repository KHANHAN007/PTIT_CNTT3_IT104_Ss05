"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vahicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo() {
        console.log(`Ten phuong tien: ${this.name}`);
        console.log(`Nam san xuat: ${this.year}`);
        console.log(`Hang xe: ${this.company}`);
    }
}
const vehicle1 = new Vahicle("Toyota Camry", 2020, "Toyota");
const vehicle2 = new Vahicle("Honda Accord", 2019, "Honda");
vehicle1.displayInfo();
vehicle2.displayInfo();
//# sourceMappingURL=index.js.map