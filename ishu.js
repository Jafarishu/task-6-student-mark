
1) Even or Odd Requirement
const check = (number) => {
    return number % 2 === 0 ? "Even" : "odd";
}
console.log(check(5));
console.log(check(6));
console.log(check(8));

2) Result Evaluator — Pass or Fail
Requirement
const evaluateResult = (marks) => {
    if(marks < 0 || marks < 50) {
        console.log("invalid marks");
        return null;
    }
    return marks <= 50 ? "pass" : "fail";
}

console.log(evaluateResult(75));
console.log(evaluateResult(40));
console.log(evaluateResult(120));

3) Maximum Finder — Largest of Three Numbers
Requirement
const maximumfinder = (num1,num2,num3) => {
    if(num1 >= num2 && num2 >= num3){
        return num1;
    }
    else if(num2 >= num3){
        return num2;
    }
    else{
        return num3;
    }
}
console.log(maximumfinder(10,15,9));
4. Accumulator — Sum from 1 to N
Requirement
const sumton = (n) => {
    let sum = 0;

    for(let i = 1; i <= n; i++) {
        sum += i;

    }
    return sum;

} 
console.log(sumton(5));
console.log(sumton(15));

5) Multiplication Table Generator
 Requirement
 const table = (number) => {
     for(let i=1; i<=10; i++){
         console.log(`${number} X ${i} = ${number * i}`);
     }
 };
 table(3);
6) Digit Counter — Number Length Finder
Requirement

const countDigits = (number) => {
    if (number === 0) {
        return 1;
    }

    let count = 0;
    
    while (number > 0) {
        number = Math.floor(number / 10);
        
        count++;
    }

    return count;
};


console.log(countDigits(1234));  
console.log(countDigits(9));     
console.log(countDigits(10000)); 
7) Number Reverser
Requirement
const reverseNumber = (number) => {
    let reversed = 0; 

    while (number > 0) {
        let lastDigit = number % 10;
        reversed = (reversed * 10) + lastDigit;

        number = Math.floor(number / 10);
    }

    return reversed;
};

console.log(reverseNumber(1234)); 
console.log(reverseNumber(500));  
console.log(reverseNumber(91));   
8) Factorial Engine
Requirement
const factorial = (n) => {

    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1; 
    for (let i = n; i >= 1; i--) {
        result *= i; 
    }

    return result;
};


console.log(factorial(5));
console.log(factorial(3)); 
console.log(factorial(1)); 
9) Prime Validator
Requirement
const isPrime = (number) => {
    if (number <= 1) return false;
    
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }
    
    return true; 
};

console.log(isPrime(7)); 
console.log(isPrime(10)); 
console.log(isPrime(2));  
10) Pattern Builder — Star Triangle
Requirement
const printPattern = (rows) => {
    for (let i = 1; i <= rows; i++) {
        let line = ""; 
        
        for (let j = 1; j <= i; j++) {
            line += "*"; 
        }
        
        console.log(line); 
    }
};
printPattern(4);
