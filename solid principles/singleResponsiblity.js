
// S — Single Responsibility Principle (SRP)

// A class should have only one responsibility and only one reason to change.




//❌ Bad Example: One class doing too many things
class Baker {
  bakeBread() {
    console.log("Baking bread...");
  }

  packageBread() {
    console.log("Packaging bread...");
  }

  deliverBread() {
    console.log("Delivering bread...");
  }
}

const baker = new Baker();
baker.bakeBread();
baker.packageBread();
baker.deliverBread();



//✅ Good Example (SRP applied). 

class Baker {
  bakeBread() {
    console.log("Baking bread...");
  }
}

class PackagingService {
  packageBread() {
    console.log("Packaging bread...");
  }
}

class DeliveryService {
  deliverBread() {
    console.log("Delivering bread...");
  }
}

// Orchestrating
const bakers = new Baker();
const packer = new PackagingService();
const delivery = new DeliveryService();

bakers.bakeBread();
packer.packageBread();
delivery.deliverBread();
