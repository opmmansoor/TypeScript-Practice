/* Interface vs Type Alias
Both interface and type are used to define the structure of data.


Interface?
An interface defines the structure of an object.
*/ 

//Example
interface Student {
  name: string;
  age: number;
  isActive: boolean;
}

const student1: Student = {
  name: "Mansoor",
  age: 22,
  isActive: true
};


//Type Alias?
//A type alias gives a name to a type.

type Students = {
  name: string;
  age: number;
  isActive: boolean;
};

const students1: Students = {
  name: "Mansoor",
  age: 22,
  isActive: true
};

//- interface → Defines object structure.
//- type → Gives a name to any type.


/* Extending Interfaces
Extending means using an existing interface and adding new properties to it.
One interface can inherit properties from another interface.
*/


interface Person {
  name: string;
  age: number;
}

interface User extends Person {
  course: string;
  mark: number;
}

const user1: User = {
  name: "Mansoor",
  age: 22,
  course: "Web Development",
  mark: 85
};




/* Typed Arrays & Tuples 

Typed Array?
An array stores multiple values.
A typed array means an array that accepts only a specific data type.
*/

let numbers: number[] = [10, 20, 30, 40];

let names: string[] = [
  "Mansoor",
  "Ali",
  "Ahmed"
];



interface Team {
  name: string;
  age: number;
}

const Teams: Team[] = [
  {
    name: "Mansoor",
    age: 22
  },
  {
    name: "Ali",
    age: 20
  }
];


//Tuple?
//A tuple is an array with a fixed structure and specific types at specific positions.

let user: [string, number, boolean] = [
  "Mansoor",
  22,
  true
];





//Generic Functions
// Generic?
// Generics allow us to write reusable code that works with different data types while maintaining type safety.

//One function can work with different types of data.


//Without Generics:
function getString(value: string): string {
  return value;
}

function getNumber(value: number): number {
  return value;
}

console.log(getString("Hello"));
console.log(getNumber(100));

//We need separate functions for different types.



//Using Generics
function getValue<T>(value: T): T {
  return value;
}

console.log(getValue<string>("Mansoor"));

console.log(getValue<number>(100));

console.log(getValue<boolean>(true));




//Generic Interfaces & Type Aliases
// [ We can also use generics inside interfaces and type aliases.]

//Generic Interface

interface Box<T> {
  value: T;
}

const stringBox: Box<string> = {
  value: "Hello"
};

const numberBox: Box<number> = {
  value: 100
};



//Generic Type Alias

type Container<T> = {
  value: T;
};

const myContainer: Container<number> = {
  value: 500
};

//Aother Example

type ApiResult<T> = {
  status: number;
  data: T;
};

const result: ApiResult<string[]> = {
  status: 200,
  data: ["React", "Node.js", "TypeScript"]
};




//Constraints with extends

//A constraint means setting a rule for which types a generic can accept.
//Sometimes we don't want a generic to accept every type.
// We can use extends to restrict it.


function getLength<T extends { length: number }>(
  value: T
): number {
  return value.length;
}

console.log(getLength("Mansoor"));
console.log(getLength([10, 20, 30]));


//T extends { length: number }
//T must have a length property that is a number.





//Utility Types – Partial, Required, Readonly

//[ Utility types are built-in TypeScript tools.
//They help us modify existing types without creating a completely new type.]


//1. Partial
// Partial makes all properties optional.

interface Member {
  name: string;
  age: number;
  course: string;
}

const member: Partial<Member> = {
  name: "Mansoor"
};


//2. Required
//Required makes all optional properties mandatory.

interface Worker {
  name?: string;
  age?: number;
}

const worker: Required<Worker> = {
  name: "Mansoor",
  age: 22
};


//3.Readonly
//Readonly prevents changing properties after creating the object.
interface Product {
  name: string;
  price: number;
}

const product: Readonly<Product> = {
  name: "Laptop",
  price: 50000
};

console.log(product.name);

// Error
//product.price = 60000;


//4. Pick
//Pick selects only the properties we need from an existing type.


interface Receiver {
  id: number;
  name: string;
  age: number;
  email: string;
}

type ReceiverInfo = Pick<Receiver, "name" | "email">;

const reciever: ReceiverInfo = {
  name: "Mansoor",
  email: "mansoor@gmail.com"
};




//5. Omit
//Omit removes selected properties from an existing type.

interface Player {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicPlayer = Omit<Player, "password">;

const player: PublicPlayer = {
  id: 1,
  name: "Mansoor",
  email: "mansoor@gmail.com"
};




//6. Record
//Record creates an object type with specific keys and value types.


type StudentMarks = Record<string, number>;

const marks: StudentMarks = {
  Maths: 90,
  English: 85,
  Science: 95
};





//ReturnType & Parameters
//These utility types help us get types from existing functions.

//ReturnType
//ReturnType extracts the return type of a function.

function getStaff() {
  return {
    name: "Mansoor",
    age: 22
  };
}

type Staff = ReturnType<typeof getStaff>;




//Parameters
//Parameters extracts the parameter types of a function as a tuple.


function createUser(
  name: string,
  age: number,
  isActive: boolean
) {
  return {
    name,
    age,
    isActive
  };
}

type UserParams = Parameters<typeof createUser>;

