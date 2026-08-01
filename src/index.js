// Part 1 Coding
// Q1 Convert the string "123" to a number and add 7 
// Ans:
/*
let num="123"
num=Number(num)
num=num+7
console.log(num);
*/




// Q2 Check if the given variable is falsy and return "Invalid" if it is
// Ans:
/*
let f=undefined
if(!f){
    console.log("Invalid"); 
}
else{
    console.log("valid");
}
*/




// Q3 Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
// Ans:
/*
let num=[1,2,3,4,5,6,7,8,9,10]
for (let i = 0; i < num.length; i++) {
    if(num[i]%2==0){
        continue
    }
    else{
        console.log(num[i]);
        
    }}
 */




// Q4 Create an array of numbers and return only the even numbers using filter method
// Ans:
/*
let arr=[1,2,3,4,5]
let even=arr.filter((element)=>{
    return element%2==0

})
console.log(even);
*/





// Q5 Use the spread operator to merge two arrays, then return the merged array
// Ans:
/*
const arr1=[1,2,3]
const arr2=[4,5,6]
const mergeArr=[...arr1,...arr2]
console.log(mergeArr);
*/





// Q6 Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday)
// Ans:
/*
let day=
switch(day){

    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Tuesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
        
}
*/





// Q7Create an array of strings and return their lengths using map method 
// Ans:
/*
let arr=["a", "ab", "abc"] 
let num=arr.map((element)=>{
    return element.length
})
console.log(num);
*/




// Q8 Write a function that checks if a number is divisible by 3 and 5
// Ans:
/*
function mod (num){
    if(num%3==0&&num%5==0){
        console.log("Divisible by both"); 
    }
    else{
        console.log("!Divisible by both");
    }
}
mod(15)
*/





// Q9 Write a function using arrow syntax to return the square of a number
// Ans:
/*
let square =(num)=>{
    num=num**2
    console.log(num);  
}
square(5)
*/



// Q10 Write a function that destructures an object to extract values and returns a formatted string
// Ans:
/*
function des () {
    const person={name: 'John', age: 25}
    const {name,age}=person
    console.log(`${name} is ${age} years old`);  
}
des()
*/




// Q11 Write a function that accepts multiple parameters (two or more) and returns their sum
// Ans:
/*
function sum(...num3){ 
    let sum=0
    for(i=0;i<num3.length;i++){ 
        sum+=num3[i]        
}
return sum}
result=sum(1,2,3,4,5)
console.log(result);
*/





 // Q12 Write a function that returns a promise which resolves after 3 seconds with a 'Success' message
 // Ans:
/*
function new_promise()
{
    return new Promise((resolve, reject) => {
        setTimeout(()=>
        {
            resolve ("Success");
        },3000)
    })
}
new_promise().then((result)=>
{
    console.log(result);
})
*/





// Q13 Write a function to find the largest number in an array
// Ans:
/*
function largest(){
    let arr=[1,3,7,2,4]
    arr.sort((a,b)=>a-b)
    console.log(arr[(arr.length)-1]);   
}
largest()
*/ 
// OR 
/*
function largest(){
    let arr=[1,3,7,2,4]
    let max=arr[0]
    for (let i = 1; i < arr.length; i++) {
        if(arr[i]>max){
            max=arr[i]
        }   
    }
    console.log(max);  
}
largest()
*/





// Q14 Write a function that takes an object and returns an array containing only its keys
// Ans:
/*
function f (user){

    console.log(Object.keys(user));   
}
f({name:"Baraa",age:22})
*/




//Q15 Write a function that splits a string into an array of words based on spaces
// Ans:
/*
function splits(string){
    console.log(string.split(" "));
}
splits("The quick brown fox")
*/




// Part 2 Essay 
// Q1 What is the difference between forEach and for...of? When would you use each?
// Ans: forEach is an array method and for of is a loop used to iterate and use continue and break and await when the code is synchronous both execute the code line by line if it Asynchronous the for of execute code line by line and waiting  Asynchronous code to finish but forEach not waiting Asynchronous code 




// Q2 What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples
// Ans: Hoisting make variables and function declarations available  at the top of code before code execution var is hoisted and take initial value undefined but let and const hoisted but not take initial value because of the TDZ 
/*
console.log(x);
//var x=5
//let x=5
const x=5
*/



// Q3 What are the main differences between == and ===?
// Ans: == require same value but datatype not because it make type coercion if the data types are different === require values same and datatype same in conditions



// Q4 Explain how try-catch works and why it is important in async operations
// Ans:try executes the code line by line If any statement throws an error execution stops and moves to the catch block and handle the error It is important with async/await because an await expression can reject a Promise and try...catch allows us to handle the error instead of crashing the program



// Q5 What’s the difference between type conversion and coercion? Provide examples of each
// Ans: type coercion javaScript convert datatype of variable automatically but type conversion manual
/*
let x="5"
console.log(x+10);
console.log(Number(x)+10);
*/

