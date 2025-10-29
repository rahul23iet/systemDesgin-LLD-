

// assocation represent the relationship between two classes where one object uses, communicate with other objects

//1. based on direction (directionality)


//1.1 unidirectional
// unidirectional association is a one way relationship between two classes where one object uses, communicate with other objects

//Example :  An "Order" object uses a "PaymentGateway" to process transcation, but "PaymentGateeWay" does not  keep track of any orders.


class PaymentGateWay{
    processPayment(amount){
        console.log("payment processed for amount " + amount);
    }
}

class Order{

    constructor(gateWay){
        this.PaymentGateWay = gateWay;
    }

    checkout(amount){
        this.PaymentGateWay.processPayment(amount);
    }
}

const payment = new PaymentGateWay();
const order = new Order(payment);
order.checkout(129);


//1.2 bidirectional
// bidirectional association is a two way relationship between two classes where one object uses, communicate with other objects

//Example :  A "Team" has list of Developer and each Developer knows which Team they are part of


class Developer{
    constructor(){
        this.team = null;
    }
  setTeam(team){
    this.team = team;
  }
}

class Team{

    constructor(){
        this.developers=[];
    }


    addDeveloper(dev){
        this.developers.push(dev);
        dev.setTeam(this);
    }

}

const team = new Team();

const dev1 = new Developer();
const dev2 = new Developer();

team.addDeveloper(dev1);
team.addDeveloper(dev2);


// Based on Multiplicity 
// multiplicity defines how many instances of one class can be associtated with instance of another class.


//2.1 // one-to-one

class Proffile{

    setUser(user){
        this.user = user;
    }
}

class User {
    setProfile(profile){
        profile.setUser(profile);
    }
}


const profile = new Proffile();
const user1 = new User(profile);

user1.setProfile(profile);


// Many - to - Many 

class User{
    constructor(){
        this.roles = [];
    }
    addRole(role){
        this.roles.push(role);
    }
}

class Group {
    constructor(){
        this.users = [];
    }
    addUser(user){
        this.users.push(user);
        user.addRole(this);
    }
}