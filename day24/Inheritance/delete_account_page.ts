// Import the CreateAccountPage class from another file.
import { CreateAccountPage } from "./create_account_page";

// Create DeleteAccount as a child class of CreateAccountPage.
class DeleteAccount extends CreateAccountPage {

    // Define a method to delete the account.
    deleteaAccount() {
        // Print the account deletion message.
        console.log("Account Deleted");
    }
}

// Create an object of the DeleteAccount class.
let deleteObj = new DeleteAccount();

// Call the method inherited from LoginPage.
deleteObj.enterCredentials();

// Call another method inherited from LoginPage.
deleteObj.clickLoginButton();

// Call the method inherited from CreateAccountPage.
deleteObj.accountCreation();

// Call the method defined inside DeleteAccount.
deleteObj.deleteaAccount();

