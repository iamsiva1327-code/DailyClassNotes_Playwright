// LoginPage is the BaseClass, ParentClass or SuperClass.
// CreateAccountPage is the ChildClass, SubClass or DerivedClass.

// Import the LoginPage class from another file.
import { LoginPage } from "./loginpage";

// Create CreateAccountPage as a child class of LoginPage.
export class CreateAccountPage extends LoginPage {

    // Define a method to create an account.
    accountCreation() {

        // Print a message to the console.
        console.log("Account created");
    }
}

// Create an object of the CreateAccountPage class.
let createAccObj = new CreateAccountPage();

// Call the inherited method from LoginPage.
// createAccObj.enterCredentials();

// Call the inherited method from LoginPage.
// createAccObj.clickLoginButton();

// Call the method defined inside CreateAccountPage.
// createAccObj.accountCreation();

