//object
const product = {
    title: "Pen",
    rating: 4.5,
    offer: 5,
    price: 10,
};
//arrow function
const add = (a,b) => a+b;

let l = [1,2,3,4,5]; // can be updated but not redeclared
const sum = l.reduce((t,l) => t+l,0);
console.log(sum);

a=10;
if(a===10){
    let a=20; // block scope
    console.log(a);
}