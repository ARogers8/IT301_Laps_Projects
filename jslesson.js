/*let numbers = [2, 3, 4, 5, 6, 'eight', true];
console.log(Array.isArray(numbers));
console.log(numbers[0]);
console.log(numbers.length);
numbers[0] = 1;
console.log(numbers[0]);
let newNumbers = numbers;
newNumbers = newNumbers.push(7);
console.log(numbers); */

/*let operation = {add: function(a, b) {return a + b}, sub: function(a, b) {return a - b}};
console.log(operation.add(5, 3));
console.log(operation.sub(5, 3));*/

/*let fruits = {name: 'apple', color: ['red', 'yellow', 'green'], calories: 56};
let key = 'color';
console.log(fruits.name);
console.log(fruits[key]);
console.log(fruits['calories']);
fruits.type = 'Granny smith';
fruits.calories = 95;
console.log(fruits);
console.log(fruits.color[1]);*/

/*let student = {name: 'John', greet: function(item){return `Welcome ${item}`}};
console.log(student.greet(student.name));*/

/*let fruits = [{name: 'apple', color: ['red', 'yellow', 'green'], calories: 56}, {name: 'banana', color: ['yellow', 'green'], calories: 105}, {name: 'orange', color: ['orange'], calories: 62}];

console.log(fruits[1].color[1]);

let colors = ['red', 'green', 'blue'];
for (let color of colors){
    console.log(color);
}

for (let key in fruits[0]){
    console.log(fruits[0][key]);
}*/

let numbers = [1, 2, 3, 4];
numbers.forEach(item => console.log(item *2));
let doubledNumbers = numbers.map(item => item *2);
console.log(doubledNumbers);
let findNumber = numbers.find(item => item === 3);
console.log(findNumber);
let filterNumber = numbers.filter(item => item === 2);
console.log(filterNumber);