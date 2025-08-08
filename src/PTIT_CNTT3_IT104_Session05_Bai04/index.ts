class Vahicle {
  name: string;
  protected year: number;
  private company: string;
  readonly id: number;
  constructor(id: number, name: string, year: number, company: string) {
    this.id = id;
    this.name = name;
    this.year = year;
    this.company = company;
  }
  printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Year: ${this.year}`);
    console.log(`Company: ${this.company}`);
  }
}
let car = new Vahicle(1, "Toyota Camry", 2020, "Toyota");

car.printInfo();