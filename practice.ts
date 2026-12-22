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