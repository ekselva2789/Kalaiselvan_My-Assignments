//Call Back function

let browser = "Chrome";                                                //Declare a global variable

function checkBrowserVersion(browserValue) {                         //Create the function accepting a callback
 
  setTimeout(() => {                                                 // Simulating an asynchronous check (e.g., fetching browser version)
        browserValue(browser);                                      // Invoke the callback and pass the global variable to it
  }, 2000);
}

function CallbackFunction(browserVersion) {                         // Define a callback function and pass it in
 console.log("Browser version using callback: " + browserVersion);
}

checkBrowserVersion(CallbackFunction);