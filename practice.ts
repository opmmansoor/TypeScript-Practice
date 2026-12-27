// Primitive and Basic Types

//1 String
// [ String is used to store text values.]

let username: string = "Good Day"
let city: string = "Kerala"

console.log(username);
console.log(city);

// Number
// [ Number is used to store numeric values. ]

let age: number = 25;
let mark: number = 85;

console.log(age);
console.log(mark);


//Boolean
//[  Boolean stores only two values: true or false.]


let isLoggedIn: boolean = false;

if (isLoggedIn) {
    console.log("User not Login");

}

//Null
//[ Null represents an intentional absence of a value. ]

let selectedStudent: null = null;

//Undefined
// [ Undefined means a variable has not been assigned a value.]

let studentName: undefined = undefined;

let userName: string | undefined;

console.log(userName); // undefined



//special types in TypeScript.


//1 Any
// Any allows a variable to store any type of data.

let value: any = "Mansoor";

value = 100;

value = true;

value = { name: "Mansoor" };

console.log(value);



//2 Unknown
//  Unknown can store any type of value, but we must check its type before using it.

let values: unknown = "Mansoor";

values = 100;
values = true;

if(typeof values === "string"){
    console.log(values.toUpperCase());
    
}

//3 Never
// Never represents a value that never occurs.
//It is commonly used for functions that always throw an error or never finish.


// Example : 1 
function throwError(): never {
    throw new Error("Something went wrong");
}


//Example - 2

function infiniteLoop(): never {
    while (true) {
        console.log("Running");
    }
}

//.4 Void
// Void is used for functions that do not return a meaningful value.

function greet(): void {
    console.log("Hello Mansoor");
}

greet();

//The function prints a message but does not return a value.





// These are two ways to define types in TypeScript.

//1 Type Inference
// Type inference means TypeScript automatically understands the data type from the assigned value.

let fullName = "Mansoor";
let points = 22;
let isActive = true;


// 2 Explicit Type Annotation
// Explicit annotation means we manually specify the type of a variable.


let weight: number = 22;
let isstudent: boolean = true;



// Union Types
// Union type allows a variable to store more than one specified type.

// The symbol used is "|".

let id: string | number;

id = 101;
id = "STU101";

// id = true; // Error


//Union with multiple types
let valu: string | number | boolean;

valu = "Mansoor";
valu = 22;
valu = true;

//Union in functions
function displayId(id: string | number): void {
    console.log(id);
}
displayId(101);
displayId("STU101");



//Functions and Type Annotations
/*
In TypeScript, we can define types for:
1. Parameters
2. Return values

1 Function Parameters
Definition: Parameters are values received by a function.

*/ 

function add(a: number, b: number) {
    return a + b;
}

console.log(add(10, 20));



//2 Return Type
/* Return type specifies what type of value a function returns.

Syntax:
function functionName(): returnType {
    // code
}
*/

function multiple(a: number, b: number): number {
    return a * b;
}
console.log(multiple(5,6));



function getName(): string {
    return "Mansoor";
}
console.log(getName());



function isAdult(age: number): boolean {
    return age >= 18;
}
console.log(isAdult(20));



function greets(): void {
    console.log("Welcome");
}
console.log(greets());





//Optional and Default Parameters

//1. Optional Parameters
// Optional parameters are parameters that are not required when calling a function.

// We use ? symbol.


function message(name: string, age?: number): void {
    console.log("Name:", name);

    console.log("Age:", age);
}
message("Mansoor");
message("Ali", 25);

//Both function calls are valid.



//2. Default Parameters
// Default parameters have a predefined value when no argument is provided.


function messages(name: string, city: string = "Kondotty"): void {
    console.log(`Hello ${name} from ${city}`);
}
messages("Mansoor");
messages("Ali", "Calicut");






//Object Types and Type Aliases

//1 Object Types
// Object types describe the structure of an object and the types of its properties.

let students: {
    name: string;
    age: number;
    isActive: boolean;
} = {
    name: "Mansoor",
    age: 22,
    isActive: true
};



/* 2. Type Aliases
Definition: Type alias allows us to create a custom name for a type.

We use the type keyword.
*/

type users = {
    name: string;
    age: number;
    isActive: boolean;
};


//Now we can reuse this type.
let student1: users = {
    name: "Mansoor",
    age: 22,
    isActive: true
};

let student2: users = {
    name: "Ali",
    age: 20,
    isActive: false
};







/*  Optional Properties and Readonly Modifier
1 Optional Properties
Optional properties are object properties that are not required.

We use ? symbol. */

type team = {
    name: string;
    age: number;
    email?: string;
};

const team1: team = {
    name: "Mansoor",
    age: 22
};

const team2: team = {
    name: "Ali",
    age: 20,
    email: "ali@gmail.com"
};



/*
2 Readonly Modifier
Definition: Readonly prevents a property from being changed after the object is created.

We use the readonly keyword.
*/

type People = {
    readonly id: number;
    name: string;
};

const people: People = {
    id: 101,
    name: "Mansoor"
};

people.name = "Ali"; // Allowed
// student.id = 102; // Error