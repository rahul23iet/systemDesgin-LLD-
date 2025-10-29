// ✅ O — Open/Closed Principle (OCP)

// Software entities should be open for extension, but closed for modification.

// Example: Area Calculation



// ❌ Bad Example: Modifying code when new shape is added

class AreaCalculator {
  calculate(shape) {
    if (shape.type === "circle") {
      return Math.PI * shape.radius ** 2;
    } else if (shape.type === "square") {
      return shape.side * shape.side;
    }
  }
}

const circle = { type: "circle", radius: 5 };
const calc = new AreaCalculator();
console.log(calc.calculate(circle));

const square = { type: "square", side: 5 };
console.log(calc.calculate(square));


// 🔴 Problems:
// Every time new shape arrives → modify AreaCalculator → risk breaking existing code
// Violates OCP ❌





// ✅ Good Example: Polymorphism for extensibility
class Shape {
  area() {
    throw new Error("Area method must be implemented");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  area() {
    return this.side ** 2;
  }
}

class AreaCalculator {
  static calculate(shapes) {
    return shapes.reduce((acc, shape) => acc + shape.area(), 0);
  }
}

const shapes = [
  new Circle(5),
  new Square(4),
];

console.log(AreaCalculator.calculate(shapes));

