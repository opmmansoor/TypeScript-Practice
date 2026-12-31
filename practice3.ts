// Class Properties with Types
//Class?
//A class is a blueprint for creating objects.


class Student {
  name: string;
  age: number;
  isActive: boolean;

  constructor(name: string, age: number, isActive: boolean) {
    this.name = name;
    this.age = age;
    this.isActive = isActive;
  }
}

const student1 = new Student("Mansoor", 22, true);

console.log(student1.name);
console.log(student1.age);




//public, private, protected, readonly
// These are called access modifiers and property modifiers.


/* public
- Can access anywhere.
- Default access modifier.
- Can change the value. */

class Super {
  public name: string = "Mansoor";
}
const std = new Super();

console.log(std.name);

std.name = "Ali";



//private
// - Can access only inside the same class.
// - Cannot directly access outside the class.

class Boy {
  private age: number = 22;

  showAge() {
    console.log(this.age);
  }
}

const boy = new Boy();

boy.showAge();

// Error:
// console.log(boy.age);




//protected
// - Can access inside the same class.
// - Can access inside child classes.
// - Cannot directly access outside the class.


class Person {
  protected name: string = "Mansoor";
}

class Girl extends Person {
  showName() {
    console.log(this.name);
  }
}

const girl = new Girl();

girl.showName();

// Error:
// console.log(girl.name);




//readonly
// - Value can be assigned during declaration or constructor initialization.
// - Cannot change it after initialization.


class Women {
  readonly id: number = 101;

  showId() {
    console.log(this.id);
  }
}

const women = new Women();

console.log(women.id);

// Error:
// women.id = 102;





//Constructor Shorthand
// Normally, we write properties and assign values inside the constructor.
// But TypeScript provides a shortcut called Constructor Shorthand.


//Normal method

class Team {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}



//Constructor shorthand
class Helper {
  constructor(
    public name: string,
    public age: number
  ) {}
}

const helper = new Helper("Mansoor", 22);

console.log(helper.name);
console.log(helper.age);




//Abstract Classes
//An abstract class is a parent class that cannot create objects directly.
//It is designed to be inherited by child classes.


abstract class Animal {
  abstract makeSound(): void;

  move() {
    console.log("Animal is moving");
  }
}

class Dog extends Animal {
  makeSound() {
    console.log("Dog says: Woof!");
  }
}

const dog = new Dog();

dog.makeSound();
dog.move();




//Numeric & String Enums

//Enum means Enumeration.
//It is used to define a group of named constant values.


//Numeric Enum
//Enum values are numbers by default, starting from 0.


enum Status {
  Pending,
  Processing,
  Completed
}

console.log(Status.Pending);
console.log(Status.Processing);
console.log(Status.Completed);




//String Enum
//String enums use string values.

enum OrderStatus {
  Pending = "PENDING",
  Processing = "PROCESSING",
  Completed = "COMPLETED"
}

let status: OrderStatus = OrderStatus.Pending;

console.log(status);





//Const Enums
//A const enum is similar to a normal enum, but TypeScript can replace enum references with their actual values during compilation.


const enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}

let move: Direction = Direction.Up;

console.log(move);





// typeof & instanceof Guards

// These are used to check the type of a value before using it.
// They help TypeScript understand the correct type. This process is called Type Narrowing.


//typeof Guard
// typeof checks primitive types.

function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

printValue("mansoor");
printValue(25.567);



//instanceof Guard
//instanceof checks whether an object belongs to a particular class.


class DOG {
  bark() {
    console.log("Woof!");
  }
}

class Cat {
  meow() {
    console.log("Meow!");
  }
}

function makeSound(animal: DOG | Cat) {
  if (animal instanceof DOG) {
    animal.bark();
  } else {
    animal.meow();
  }
}

makeSound(new DOG());
makeSound(new Cat());




//Discriminated Unions
//It is a combination of multiple types that share a common property called a discriminant.

type CashPayment = {
  type: "cash";
  amount: number;
};

type CardPayment = {
  type: "card";
  amount: number;
  cardNumber: string;
};

type Payment = CashPayment | CardPayment;


//create a function:

function processPayment(payment: Payment) {
  if (payment.type === "cash") {
    console.log("Cash payment:", payment.amount);
  } else {
    console.log("Card payment:", payment.cardNumber);
  }
}

//Call the function:

processPayment({
  type: "cash",
  amount: 500
});

processPayment({
  type: "card",
  amount: 1000,
  cardNumber: "123456"
});




//Custom Type Guard Functions – is Keyword
//A custom type guard is a function that checks whether a value belongs to a particular type.

// use the is keyword in its return type.

type Members = {
  name: string;
  age: number;
};

type Teacher = {
  name: string;
  subject: string;
};


//Create a custom type guard:

function isMembers(person: Members | Teacher): person is Members {
  return "age" in person;
}


//Use it 

function displayPerson(person: Members | Teacher){
    if (isMembers(person)) {
        console.log("Members age", person.age);
  } else {
    console.log("Teacher subject:", person.subject);
  };

}

//call

displayPerson({
  name: "Mansoor",
  age: 22
});

displayPerson({
  name: "Ali",
  subject: "English"
});





//Type Assertions with as

//Type assertion tells TypeScript to treat a value as a particular type.
// We use the "as" keyword.

let value: unknown = "Hello TypeScript";
let result = (value as string).toUpperCase();

console.log(result);



//Non-null Assertion Operator !
//  The ! operator tells TypeScript:  "This value is not null or undefined."

let username: string | null = "Mansoor";

console.log(username!.toUpperCase());