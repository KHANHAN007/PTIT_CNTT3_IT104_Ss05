"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    setSize(width, height) {
        if (width > 0 && height > 0) {
            this.width = width;
            this.height = height;
        }
        else
            console.log("Kich thich phai phai lon hon 0");
    }
    getSize() {
        return { width: this.width, height: this.height };
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
const rect = new Rectangle(5, 10);
console.log(rect.getSize());
console.log(`Chu vi: ${rect.getPerimeter()}, Diện tích: ${rect.getArea()}`);
rect.setSize(7, 14);
console.log(rect.getSize());
console.log(`Chu vi: ${rect.getPerimeter()}, Diện tích: ${rect.getArea()}`);
//# sourceMappingURL=index.js.map