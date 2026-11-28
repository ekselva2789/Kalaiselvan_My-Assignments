//Assigment2: var vs let vs const
//Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave differently when printed.

const browserVersion = "Chrome"

function getBrowserVersionVar() {
  var browserVersion = "Edge"
  console.log("BrowserVersion Inside var function:", browserVersion); // Output: Edge
}

function getBrowserVersionLet() {
  let browserVersion = "FireFox"
  console.log("BrowserVersion Inside let function:", browserVersion); // Output: FireFox
}

getBrowserVersionVar()
getBrowserVersionLet()
console.log("Outside functions:", browserVersion)   // Output: Chrome