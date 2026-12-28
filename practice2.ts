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