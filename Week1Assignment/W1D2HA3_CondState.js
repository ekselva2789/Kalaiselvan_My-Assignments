//  a) launchBrowser need to take input as browserName (string) and do not return any 

function launchBrowser(browserName) {
  let browser = browserName.toString();

  if (browser === "Chrome") {
    console.log("Launching Google Chrome...");
  } else if (browser === "Firefox") {
    console.log("Launching Mozilla Firefox...");
  } else if (browser === "Edge") {
    console.log("Launching Microsoft Edge...");

  } else {
    console.log(`Unsupported browser: "${browserName}". Please choose Chrome, Firefox or Edge.`);
  }
}


// Function to close the browser
function closeBrowser(browserName) {
  console.log(`Closing ${browserName}...`);
}

// Calling both functions
launchBrowser("Chrome");
closeBrowser("Chrome");
launchBrowser("Edge");
closeBrowser("Edge");
launchBrowser("Opera");


//  b) runTests need to take input as testType (string) and do not return any  
function runTests(testType) {
  let message;
  switch (testType.toString()) {
    case "Smoke":
      message = "Running smoke tests: Checking critical system functionality.";
      break;
       case "Sanity":
      message = "Running sanity tests: Checking particular functionlity with deep test.";
      break;
    case "Integration":
      message = "Running integration tests: Verifying how modules work together.";
      break;
      default:
      message = "Running smoke tests: Checking critical system functionality.";
  }
   console.log(message);
  return message;
}

//calling switch function
runTests("testing");
runTests("Sanity");
runTests("Integration");
runTests("Smoke");