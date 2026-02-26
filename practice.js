// 1. let, const, var scope difference

function scopeExample() {

    var a = "I am var";
    let b = "I am let";
    const c = "I am const";

    console.log(a);
    console.log(b);
    console.log(c);
}

scopeExample();

/*
Difference:

var → function scoped, can redeclare, can update

let → block scoped, cannot redeclare, can update

const → block scoped, cannot redeclare, cannot update
*/


// 2. fruits array and return second fruit

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit() {
    return fruits[1];
}

console.log("Second fruit:", getSecondFruit());



// 3. push and pop example

function modifyArray(arr) {

    arr.push("New Element");
    arr.pop();

    return arr;
}

console.log("Modified array:", modifyArray([1, 2, 3]));



// 4. map() square numbers

let numbers = [1, 2, 3, 4, 5];

function squareNumbers(arr) {

    return arr.map(function(num) {
        return num * num;
    });

}

console.log("Squared:", squareNumbers(numbers));



// 5. filter odd numbers

function getOddNumbers(arr) {

    return arr.filter(function(num) {
        return num % 2 !== 0;
    });

}

console.log("Odd numbers:", getOddNumbers(numbers));



// 6. person object greeting

let person = {
    name: "Samiksha",
    age: 23,
    occupation: "Student"
};

function greetPerson(p) {

    console.log("Hello, my name is " + p.name +
        ", I am " + p.age +
        " years old and I am a " + p.occupation);

}

greetPerson(person);



// 7. rectangle area

function getArea(rectangle) {

    return rectangle.width * rectangle.height;

}

let rect = {
    width: 10,
    height: 5
};

console.log("Area:", getArea(rect));



// 8. Object keys

let obj = {
    name: "Samiksha",
    city: "Pune",
    course: "MCA"
};

function getKeys(object) {

    return Object.keys(object);

}

console.log("Keys:", getKeys(obj));



// 9. Merge two objects

let obj1 = {
    name: "Samiksha"
};

let obj2 = {
    age: 23
};

function mergeObjects(o1, o2) {

    return Object.assign({}, o1, o2);

}

console.log("Merged:", mergeObjects(obj1, obj2));



// 10. reduce sum

let nums = [10, 20, 30, 40];

function getSum(arr) {

    return arr.reduce(function(total, num) {
        return total + num;
    }, 0);

}

console.log("Sum:", getSum(nums));