// Question1
const addNumber = (a, b) => a + b
let sum = addNumber(5, 6)
console.log(sum)


// Question2
const greet = (name, message = "welcome") => {
    return `hey ${name}, ${message}`;
}
let newMessage = greet("Danial", "how are you")
console.log(newMessage)


// Question3
const formatString = (name, age) => {
    return `"Hello, my name is ${name} and I am ${age} years old."`
}
const message = formatString("Aryan", 15);
console.log(message);


// Question4
const person = {
    name: 'Alice',
    age: 25,
    address: {
        city: 'New York',
        country: 'NY'
    }
};

function extractPersonInfo({ name, age, address: { city, country } }) {
    console.log(`${name} lives in ${city}.`)
    console.log(age);
    console.log(city);
    console.log(country);
}

extractPersonInfo(person);




// Question5
function sumInteger(a, b, ...c) {
    aar = c.reduce((a, b) => a + b, 0)
    return a + b + aar;
}
number = sumInteger(5, 8, 98, 5, 2, 3, 8)
console.log(number)


// Question6
function filterEvens(array1) {

    evenArray = array1.filter(a => a % 2 === 0)
    console.log(evenArray)
}

array1 = [8, 6, 3, 5, 2, 18, 9]
filterEvens(array1)



// Question7
function doubleValues(array1) {

    doubleValue = array1.map(a => a * 2)
    console.log(doubleValue)
}

array1 = [8, 6, 3, 5, 2, 18, 9]
doubleValues(array1)


// Question8
function maxElement(arr) {
    let newArray = [...arr]
    maxele = newArray.reduce((acc, curr) => {
        if (acc < curr) {
            return curr
        } else {
            return acc;
        }
    }, 0)
    return maxele
}

arr = [7, 8, 2, 3, 4, 55, 6, 7, 88, 56, 165]
a = maxElement(arr)
console.log(a)

// Question9

const data = [
    {
        name: "Bob",
        age: 24
    },
    {
        name: "Alice",
        age: 21
    }
]

function destructuringa([data, data1]) {
    let { name, age } = data;
    let { name: _name, age: _age } = data1;
    return `${_name}, age is ${age}`
}

p = destructuringa(data)
console.log(p)


// Questin10
a = [{
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    "rating": {
        "rate": 3.9,
        "count": 120
    }
}]


function returnSelectedfeild([a]) {
    let { id, title, rating: { rate, count } } = a;
    return [{ id, title, rate, count }]
}
b = returnSelectedfeild(a);
console.log(b)




// Questin11
const fun = (name = "abc") => {
    if (name) {
        console.log("if", name);
    } else {
        console.log("else", name);
    }
};

fun("");
// output is  else




// Question12

function deepClone(obj) {
    obj.b.c=5

}

const obj = { a: 1, b: { c: 2 } };

deepCloneObj=JSON.parse(JSON.stringify(obj));
deepClone(deepCloneObj);
console.log(obj);
console.log(deepCloneObj)



// Question13

function flattenArray(arr){
    arrp=[]
    for(let i=0;i<arr.length;i++){
        if(Array.isArray(arr[i])){
            arrp = arrp.concat(flattenArray(arr[i]));
        }else{
            arrp.push(arr[i]);
        }
    }
    return arrp;
}

p=flattenArray([1, [2, [3, [4, 5]]]]);
console.log(p)


























