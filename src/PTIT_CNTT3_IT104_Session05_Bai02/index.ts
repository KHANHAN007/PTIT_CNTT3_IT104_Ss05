class Student{
    id: string;
    age: number;
    email: string;

    constructor(id: string, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}

let student: Student[] = [];
student.push(new Student("1", 20, "a@gmail.com"));
student.push(new Student("2", 21, "b@gmail.com"));
student.push(new Student("3", 22, "c@gmail.com"));

student.forEach((s) => console.log(`ID: ${s.id}, Age: ${s.age}, Email: ${s.email}`));