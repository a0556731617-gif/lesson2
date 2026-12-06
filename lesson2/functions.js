//חלק א

function square(n){
    return n**2;
}

console.log(square(5));
function greet(name, greeting="שלום"){
    return greeting + " " + name;
}
console.log(greet("דנה") );
console.log(greet("דנה", "בוקר טוב"));
const calculate=(a, b, operation)=>{
   return operation(a, b)
};
console.log(calculate(6, 3, (a,b)=>a+b));
console.log(calculate(6, 3, (a,b)=>a-b));
console.log(calculate(6, 3, (a,b)=>a*b));