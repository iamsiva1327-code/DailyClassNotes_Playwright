// Define a class named Addition.
class Addition {

    // Declare an overload signature for adding two numbers.
    add(a: number, b: number): number;

    // Declare an overload signature for adding three numbers.
    add(a: number, b: number, c: number): number;

    // Define the single implementation that handles both overloads.
    add(a: number, b: number, c?: number): number {

        // Check whether the third argument was provided.
        if (c !== undefined) {

            // Print the sum of three numbers.
            console.log(a + b + c);

            // Return the sum of three numbers.
            return a + b + c;
        }

        // Print the sum of two numbers.
        console.log(a + b);

        // Return the sum of two numbers.
        return a + b;
    }
}

// Create an object of the Addition class.
let addOptions = new Addition();

// Call the overloaded method with three arguments.
addOptions.add(20, 10, 100);