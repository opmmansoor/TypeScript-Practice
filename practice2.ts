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
