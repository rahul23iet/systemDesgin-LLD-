

// Subclasses should be usable anywhere the parent class is expected —
// without changing the behavior / correctness of the program.




// ❌ Bad Example (Violating LSP)

// Here, parent requires a startEngine()
// But Bicycle doesn’t have an engine → violates the base contra
class Vehicle {
  startEngine() {
    console.log("Engine started 🚀");
  }
}

class Car extends Vehicle {}

class Bicycle extends Vehicle {
  startEngine() {
    throw new Error("Bicycle does not have an engine!");
  }
}

function startVehicle(v) {
  v.startEngine();
}

startVehicle(new Car());      // ✅ works
startVehicle(new Bicycle());  // ❌ breaks!




// ✅ Good Example (LSP Applied)

// We separate EngineVehicles from NonEngineVehicles
// Both still extend a common base Vehicle that only includes valid common features

class Vehicle {
  move() {
    console.log("Vehicle is moving...");
  }
}

class EngineVehicle extends Vehicle {
  startEngine() {
    console.log("Engine started 🚀");
  }
}

class Car extends EngineVehicle {
  move() {
    console.log("Car driving...");
  }
}

class Bicycle extends Vehicle {
  move() {
    console.log("Bicycle pedaling...");
  }
}

function testDrive(vehicle) {
  vehicle.move();
}

const car = new Car();
const bicycle = new Bicycle();
const scooter = new Car(); // another engine vehicle

testDrive(car);      // ✅ Car driving...
testDrive(bicycle);  // ✅ Bicycle pedaling...
