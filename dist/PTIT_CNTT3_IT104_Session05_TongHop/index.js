"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    age;
    species;
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log(`${this.species} makes a sound.`);
    }
    getName() {
        return this.name;
    }
    setName(n) {
        this.name = n;
    }
    getAge() {
        return this.age;
    }
    setAge(a) {
        this.age = a;
    }
}
class Dog extends Animal {
    breed;
    constructor(name, age, breed) {
        super(name, age, "Dog");
        this.breed = breed;
    }
    speak() {
        console.log("Woof");
    }
}
class Cat extends Animal {
    breed;
    constructor(name, age, breed) {
        super(name, age, "Cat");
        this.breed = breed;
    }
    speak() {
        console.log("Meow");
    }
}
class Rabbit extends Animal {
    breed;
    constructor(name, age, breed) {
        super(name, age, "Rabbit");
        this.breed = breed;
    }
    speak() {
        console.log("Squeak");
    }
}
const dog = new Dog("Buddy", 3, "Golden Retriever");
const cat = new Cat("Kitty", 2, "Persian");
const rabbit = new Rabbit("Bunny", 1, "Angora");
console.log(`Dog: Name=${dog.getName()}, Age=${dog.getAge()}, Species=${dog.species}, Breed=${dog.breed}`);
dog.speak();
console.log(`Cat: Name=${cat.getName()}, Age=${cat.getAge()}, Species=${cat.species}, Breed=${cat.breed}`);
cat.speak();
console.log(`Rabbit: Name=${rabbit.getName()}, Age=${rabbit.getAge()}, Species=${rabbit.species}, Breed=${rabbit.breed}`);
rabbit.speak();
dog.setAge(4);
cat.breed = "Siamese";
console.log(`Updated Dog: Name=${dog.getName()}, Age=${dog.getAge()}, Species=${dog.species}, Breed=${dog.breed}`);
console.log(`Updated Cat: Name=${cat.getName()}, Age=${cat.getAge()}, Species=${cat.species}, Breed=${cat.breed}`);
//# sourceMappingURL=index.js.map