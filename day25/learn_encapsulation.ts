// Define a class named AccountDetails.
class AccountDetails {

    // Declare a private property that cannot be accessed directly outside the class.
    private amount: number = 1000;

    // Define a public method to return the private amount.
    public getAmount(): number {
        return this.amount;
    }

}

// Create an object for the AccountDetails class.
let accObj = new AccountDetails();

// Access the private amount through the public getter method.
console.log(accObj.getAmount());