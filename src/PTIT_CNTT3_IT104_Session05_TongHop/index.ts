class Animal {
    private name: string;
    protected age: number;
    public species: string;

    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }

    speak(): void {
        console.log(`${this.species} makes a sound.`);
    }

    getName(): string {
        return this.name;
    }

    setName(n: string): void {
        this.name = n;
    }

    getAge(): number {
        return this.age;
    }

    setAge(a: number): void {
        this.age = a;
    }
}

class Dog extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Dog");
        this.breed = breed;
    }

    speak(): void {
        console.log("Woof");
    }
}

class Cat extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Cat");
        this.breed = breed;
    }

    speak(): void {
        console.log("Meow");
    }
}

class Rabbit extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Rabbit");
        this.breed = breed;
    }

    speak(): void {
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