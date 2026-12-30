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


