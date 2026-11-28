//Create a JavaScript function that determines if a number is positive, negative, or zero and returns a corresponding string indicating the type.
//Use a conditional statement to check if the number is greater than 0, to check if the number is less than 0, and to handle the case when the number is zero. 

// Create a function named that takes a number as a parameter. 
function checkNumberSign(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) {
    return "Invalid input";
  }

  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

// Calling Function with values to be checked
console.log(checkNumberSign(10));  // "Positive"
console.log(checkNumberSign("Numbers")); // Invalid input
console.log(checkNumberSign(-5));  // "Negative"
console.log(checkNumberSign("A")); // Invalid input
console.log(checkNumberSign(0));   // "Zero"
