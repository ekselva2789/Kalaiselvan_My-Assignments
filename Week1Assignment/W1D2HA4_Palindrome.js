//Create a JavaScript function that accepts a string, reverses it, and checks if the reversed string is a palindrome,
// test your function with various strings and print the results

function PalindromeCheck(string) {

// 1. Split the string into an array of characters
const chars = string.split("");

let reversedString = "";

for (let i = chars.length - 1; i >= 0; i--) {
  reversedString += chars[i];
}

console.log("Reversed String:",reversedString);
console.log("Is it Palindrome:",string === reversedString)
}

PalindromeCheck("kalaiselvan")
PalindromeCheck("racecar")
