// Import the LaunchBrowser parent class.
import { LaunchBrowser } from "./launch_browser";

// Create ChromeBrowser as a child class of LaunchBrowser.
class ChromeBrowser extends LaunchBrowser {

    // Override the launch method of the parent class.
    launch() {

        // Call the launch method from the parent class.
        super.launch();
    }
}

// Create an object of the ChromeBrowser class.
let chromeOptions = new ChromeBrowser();

// Call the launch method using the child class object.
chromeOptions.launch();