
// Create a child class by extending the abstract parent class.
class AbstractImplementation extends AbstractBrowserImplementation {

    // Implement the abstract method inherited from the parent class.
    handleAlert(): void {
        console.log("Alert is handled");
    }

    // Override the concrete method inherited from the parent class.
    handleFrame(): void {

        // Call the parent class implementation of handleFrame().
        super.handleFrame();

    }

}

// Create an object for the child class.
let obj = new AbstractImplementation();

// Call the implemented abstract method.
obj.handleAlert();

// Call the overridden method.
obj.handleFrame();