class Rectangle{
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    setSize(width: number, height: number): void {
        if (width > 0 && height > 0) {
            this.width = width;
            this.height = height;
        } else
            console.log("Kich thich phai phai lon hon 0");
    }

    getSize(): { width: number, height: number } {
        return { width: this.width, height: this.height };
    }

    getArea(): number {
        return this.width * this.height;
    }
    getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(5, 10);
console.log(rect.getSize());
console.log(`Chu vi: ${rect.getPerimeter()}, Diện tích: ${rect.getArea()}`);


rect.setSize(7, 14);
console.log(rect.getSize());
console.log(`Chu vi: ${rect.getPerimeter()}, Diện tích: ${rect.getArea()}`);
