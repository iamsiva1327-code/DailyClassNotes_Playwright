// Export the AccountDetails class so it can be imported into another file.
export class AccountDetails {

    // Declare a public method that can be accessed from outside the class.
    public accountNumber() {
        console.log("7687676t762");
    }

    // Declare a protected method that can be accessed within this class and its child classes.
    protected atmPassword() {
        console.log("123");
    }

    // Declare a public method to access the protected method internally.
    public callAtmPassword() {
        this.atmPassword();
    }

}

// Create an object for the AccountDetails class.
let accountObj = new AccountDetails();

// Call the public accountNumber method directly.
accountObj.accountNumber();

// Call the public method that internally invokes the protected method.
accountObj.callAtmPassword();
