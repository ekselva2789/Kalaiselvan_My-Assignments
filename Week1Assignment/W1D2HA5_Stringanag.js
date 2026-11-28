//Example 1

let string1 = "Hello World"

  const words = string1.trim().split(/\s+/);
  
  if (words.length === 1 && words[0] === "") {
    return 0;
  }

  const lastWord = words[words.length - 1];

  console.log("Example1");
  console.log("Given Sentence:", string1);
  console.log("Array of words:", words);
  console.log("Last word:", lastWord);
  console.log("Length of last word:", lastWord.length);

//Example 2
let string2 = " fly me to the moon "

  const words2 = string2.trim().split(/\s+/);
  
  if (words2.length === 1 && words[0] === "") {
    return 0;
  }

  const lastWord2 = words2[words2.length - 1];

  console.log("Example2");
  console.log("Given Sentence:", string2);
  console.log("Array of words:", words2);
  console.log("Last word:", lastWord);
  console.log("Length of last word:", lastWord2.length);

  //Example 3: Write a function to check if two strings are anagrams.
 
  function AnagramCheck(str1, str2) {
  // Remove non-alphanumeric characters and convert to lowercase
  const word1 = str1.replace(/[^a-z0-9]/gi, '').toLowerCase();
  const word2 = str2.replace(/[^a-z0-9]/gi, '').toLowerCase();

  if (word1.length !== word2.length) {
    return false;
  }

  const charCount = {};

  for (const char of word1) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  for (const char of word2) {
    if (!charCount[char]) {
      return false;
    }
    charCount[char]--;
  }

  return true;
}

// Checking Anangram of words by calling the function
console.log("String1 is the Anagram of String2:",AnagramCheck("listen", "silent"));       // true
console.log("String1 is the Anagram of String2:",AnagramCheck("Dormitory", "dirty room")); // true
console.log("String1 is the Anagram of String2:",AnagramCheck("hello", "world"));          // false
