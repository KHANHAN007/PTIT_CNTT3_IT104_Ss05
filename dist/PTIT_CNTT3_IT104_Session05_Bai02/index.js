"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let student = [];
student.push(new Student("1", 20, "a@gmail.com"));
student.push(new Student("2", 21, "b@gmail.com"));
student.push(new Student("3", 22, "c@gmail.com"));
student.forEach((s) => console.log(`ID: ${s.id}, Age: ${s.age}, Email: ${s.email}`));
//# sourceMappingURL=index.js.map