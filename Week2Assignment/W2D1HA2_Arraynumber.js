//Write a JavaScript program to find the total sum of all numbers present in an array

const NumbersOfArray =[2,10,7,15,89,654,9,8];
let sum_Array = 0;

for (let i = 0; i < NumbersOfArray.length; i++) {
  sum_Array += NumbersOfArray[i];
}

console.log("Sum of the Numbers in the given Array:", sum_Array);