// Define an interface that specifies browser actions.
interface BrowserAction {

    // Declare a method for clicking an element.
    clickAcion(): void;

    // Declare a method for entering a value.
    fillValue(): void;

}

// Create a class that implements the BrowserAction interface.
class BrowserImplementation implements BrowserAction {

    // Provide the implementation for the clickAcion method.
    clickAcion(): void {
        console.log("The Element is Clicked");
    }

    // Provide the implementation for the fillValue method.
    fillValue(): void {
        console.log("The Value is entered");
    }

}

// Create an object for the BrowserImplementation class.
let browserObj = new BrowserImplementation();

// Call the clickAcion method.
browserObj.clickAcion();

// Call the fillValue method.
browserObj.fillValue();