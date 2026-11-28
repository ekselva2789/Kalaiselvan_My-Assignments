//Odd or Even using if condition
function isOddOrEven(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log(isOddOrEven(1));
console.log(isOddOrEven(2));
console.log(isOddOrEven(6));
console.log(isOddOrEven(9));

//Odd or Even using Ternary Operator (? :)
function isOddOrEven2(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}

console.log(isOddOrEven2(0));
console.log(isOddOrEven2(4));
console.log(isOddOrEven2(8));
console.log(isOddOrEven2(7));
