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

