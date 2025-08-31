/**
 * Why use or avoid var?
 * var is considered less safe than let or const due
 * to its function scope and re-declaration ability.
 * 
 */

//Re-declaration and Re-assigning:
var data; // declaration
data = "Shrii"; // assinging
data = "Vrishaa"; // re-assigning
console.log(data);

let a; //declaration
a = 21; //assinging
a = 27; //re-assigning
console.log(a);

const pi = 3.14; //declaration and assinging

console.log(name1);
var name1;
console.log(name1);

let name2 = "Vrishaa";
console.log(name2);

console.PI1 = 3.14;

//Function scope and Block scope:
/**
 * Function Svope:
 * Syntax:
 * function function_name() {
 *      statement;
 * }
 * function_name(); --> function call
 * --------------------------------------------------
 * Block Scope:
 * Syntax:
 * function Function_name(){
 *      if(condition){
 *         statement; --> Block scope
 *     }
 * }
 * function_name();  --> function call
 * 

//Hoisting with function(Example):
greet();
function greet(){
    console.log("Hellow!");
}

//Hoisting with functional expressions:
//say Hello();
var sayHello = function(){
    console.log("Function Expression");
}

//Real-Time example for hoisting:
function processData(){
if(true){
    console.log(data); //undefined
    var data= "Data Loaded";
    console.log(data); //Data Loaded
    }
}
processData();

//Re-decalaration with function scope:
function test(){
    var data1 = 25;  //declaration
    var data1 = 27;  //Allowed
    console.log(data1); //35 --> output verified
}
test();

//Re-declaration in Different Scope:
var num1 = 10;
{
   var num1 = 27;
   console.log(num1); //Output: 27
}
console.log(num1) //Output: 10

//Reassigning in array using const:
const arr = [1,2,3];
arr[0]=10;
console.log(arr); //Output: [10,2,3]

//Reassigning properties in const object:
const obj= {name: "Shrii", age: 21};
obj.age = 20;
console.log(obj);

//Reassiging in Loops:
let sum = 0;
for(i=1;i<=5;i++){
    sum += i;  //Reassigning sum in each iteration
}
console.log(sum);  //Output: 15
 */
