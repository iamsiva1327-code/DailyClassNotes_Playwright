// Import the LoginPage class from another file.
import { LoginPage } from "./loginpage";

// Create CreateLead as a child class of LoginPage.
class CreateLead extends LoginPage {

    // Define a method to create a lead.
    createLead() {

        // Print a message to the console.
        console.log("Lead is created");
    }
}

// Create an object of the CreateLead class.
let createLeadObj = new CreateLead();