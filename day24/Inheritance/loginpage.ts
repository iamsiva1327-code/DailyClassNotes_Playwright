// Define a class named LoginPage.
export class LoginPage {

    // Define a method to enter username and password.
    enterCredentials() {
        // Print a message to the console.
        console.log("Username and Password entered successfully");
    }

    // Define a method to click the Login button.
    clickLoginButton() {
        // Print a message to the console.
        console.log("Login button clicked successfully");
    }
}

// Create an object of the LoginPage class.
let loginPageObj = new LoginPage();

// Call the enterCredentials method using the object.
loginPageObj.enterCredentials();

// Call the clickLoginButton method using the object.
loginPageObj.clickLoginButton();

