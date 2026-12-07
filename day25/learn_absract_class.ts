// Define an abstract class named AbstractBrowserImplementation.
abstract class AbstractBrowserImplementation {

    // Declare an abstract method without providing an implementation.
    abstract handleAlert(): void;

    // Define a concrete method with an implementation.
    handleFrame(): void {
        console.log("Frame Handled");
    }

}

