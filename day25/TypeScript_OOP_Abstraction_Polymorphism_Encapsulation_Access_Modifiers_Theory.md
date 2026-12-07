# TypeScript OOP Concepts – Complete Theory and Reference Notes

## Learning Objectives
Understand and explain abstraction, polymorphism, encapsulation, and TypeScript access modifiers using the classroom code examples.

---

# 1. Abstraction

Abstraction exposes essential operations while hiding implementation details. In TypeScript, it can be demonstrated using interfaces and abstract classes.

## 1.1 Interface

An interface defines a contract. A class that implements it must provide the required members.

```typescript
// Define an interface for browser actions.
interface BrowserAction {
    // Declare the click action.
    clickAcion(): void;
    // Declare the fill action.
    fillValue(): void;
}

// Implement the interface in a class.
class BrowserImplementation implements BrowserAction {
    // Implement the click action.
    clickAcion(): void {
        console.log("The Element is Clicked");
    }

    // Implement the fill action.
    fillValue(): void {
        console.log("The Value is entered");
    }
}

// Create an object of the implementing class.
let browserObj = new BrowserImplementation();
// Call the click action.
browserObj.clickAcion();
// Call the fill action.
browserObj.fillValue();
```

**Output**
```text
The Element is Clicked
The Value is entered
```

**Explanation**
- `interface` declares the contract.
- `implements` indicates that a class follows the interface.
- The class must implement all required members unless it is abstract.
- An interface cannot be instantiated directly.
- `void` means the method does not return a value.

The classroom example uses `clickAcion`; the usual spelling is `clickAction`.

## 1.2 Abstract class

An abstract class cannot be instantiated directly. It can contain abstract methods (no implementation) and concrete methods (with implementation).

```typescript
// Declare an abstract class for browser operations.
abstract class AbstractBrowserImplementation {
    // Declare an abstract method for alert handling.
    abstract handleAlert(): void;

    // Define a concrete method for frame handling.
    handleFrame(): void {
        console.log("Frame Handled");
    }
}

// Extend the abstract parent class.
class AbstractImplementation extends AbstractBrowserImplementation {
    // Implement the inherited abstract method.
    handleAlert(): void {
        console.log("Alert is handled");
    }

    // Override the inherited concrete method.
    handleFrame(): void {
        // Invoke the parent implementation.
        super.handleFrame();
    }
}

// Create an object of the concrete child class.
let obj = new AbstractImplementation();
// Call the alert method.
obj.handleAlert();
// Call the frame method.
obj.handleFrame();
```

**Output**
```text
Alert is handled
Frame Handled
```

**Key points**
- `abstract class` declares a class that cannot be instantiated directly.
- A concrete child class must implement inherited abstract methods.
- A concrete method already has a body and can be inherited.
- `extends` establishes class inheritance.
- `super.handleFrame()` calls the parent implementation.

## 1.3 Interface vs abstract class

| Interface | Abstract class |
|---|---|
| Defines a contract | Can define a contract and shared implementation |
| Implemented using `implements` | Inherited using `extends` |
| Cannot be instantiated | Cannot be instantiated |
| Describes required members | Can contain abstract and concrete methods |
| Useful for common structure | Useful for shared behavior or state |

---

# 2. Polymorphism

Polymorphism means “many forms.” A common method name or contract can be associated with different behavior.

Common TypeScript examples include method overloading and method overriding.

## 2.1 Method overriding

A child class overrides a method when it provides its own implementation of an inherited method.

```typescript
// Define the parent browser class.
class LaunchBrowser {
    // Define the parent launch method.
    launch(): void {
        console.log("Browser Launched");
    }
}

// Create a child browser class.
class ChromeBrowser extends LaunchBrowser {
    // Override the inherited launch method.
    launch(): void {
        console.log("Chrome Browser Launched");
    }
}

// Create an object of the child class.
let chromeObj = new ChromeBrowser();
// Call the overridden method.
chromeObj.launch();
```

**Output**
```text
Chrome Browser Launched
```

## 2.2 Overriding with `super`

```typescript
// Define the parent browser class.
class LaunchBrowser {
    // Define the parent launch method.
    launch(): void {
        console.log("Browser Launched");
    }
}

// Extend the parent class.
class ChromeBrowser extends LaunchBrowser {
    // Override the parent method.
    launch(): void {
        // Call the parent implementation.
        super.launch();
        // Add child-specific behavior.
        console.log("Chrome Browser Launched");
    }
}

// Create an object of the child class.
let chromeObj = new ChromeBrowser();
// Invoke the overridden method.
chromeObj.launch();
```

**Output**
```text
Browser Launched
Chrome Browser Launched
```

- `this` refers to the current instance.
- `super` provides access to parent class members.
- `super.launch()` invokes the parent implementation.

## 2.3 Method overloading

TypeScript supports overload signatures followed by one implementation. The implementation handles the supported argument patterns.

```typescript
// Define a calculator class.
class Calculator {
    // Declare an overload for two arguments.
    add(a: number, b: number): number;
    // Declare an overload for three arguments.
    add(a: number, b: number, c: number): number;

    // Provide one implementation for the overloads.
    add(a: number, b: number, c?: number): number {
        // Handle the two-argument call.
        if (c === undefined) {
            return a + b;
        }
        // Handle the three-argument call.
        return a + b + c;
    }
}

// Create a calculator object.
let calculatorObj = new Calculator();
// Call the two-argument overload.
console.log(calculatorObj.add(10, 20));
// Call the three-argument overload.
console.log(calculatorObj.add(10, 20, 30));
```

**Output**
```text
30
60
```

TypeScript does not allow multiple separate method bodies with the same name in a class. Use overload signatures and one implementation.

## 2.4 Overloading vs overriding

| Overloading | Overriding |
|---|---|
| Multiple signatures for supported calls | Child redefines an inherited method |
| One implementation handles the signatures | Child provides its own implementation |
| Does not require inheritance | Requires inheritance |
| Supports different parameter patterns | Supports specialized child behavior |

---

# 3. Encapsulation

Encapsulation groups data and related methods inside a class and controls access to internal data. A common pattern is to make a property private and provide public methods for controlled access.

## 3.1 AccountDetails example

```typescript
// Define the AccountDetails class.
class AccountDetails {
    // Declare a private amount property.
    private amount: number = 1000;

    // Provide public access to the amount.
    public getAmount(): number {
        return this.amount;
    }
}

// Create an AccountDetails object.
let accObj = new AccountDetails();
// Read the private property through the public method.
console.log(accObj.getAmount());
```

**Output**
```text
1000
```

- `private amount` cannot be accessed directly outside the class through normal TypeScript type checking.
- `getAmount()` is public and returns the private value.
- `this.amount` refers to the current object's property.

This direct access causes a TypeScript error:

```typescript
// This produces an error because amount is private.
console.log(accObj.amount);
```

## 3.2 Getter and setter style methods

```typescript
// Define a bank account class.
class BankAccount {
    // Keep the balance private.
    private balance: number = 1000;

    // Return the current balance.
    public getBalance(): number {
        return this.balance;
    }

    // Deposit a positive amount.
    public deposit(amount: number): void {
        // Validate the deposit amount.
        if (amount > 0) {
            this.balance = this.balance + amount;
        }
    }
}

// Create a bank account object.
let bankAccount = new BankAccount();
// Deposit 500.
bankAccount.deposit(500);
// Print the updated balance.
console.log(bankAccount.getBalance());
```

**Output**
```text
1500
```

---

# 4. Access Modifiers

Access modifiers control where class properties and methods can be accessed.

## 4.1 Comparison

| Modifier | Same class | Child class | Outside class |
|---|---:|---:|---:|
| `public` | Yes | Yes | Yes |
| `private` | Yes | No | No |
| `protected` | Yes | Yes | No |

This table describes TypeScript's compile-time access checking for these modifiers.

## 4.2 Public

A public member can be accessed from inside the class, child classes, and outside the class. `public` is the default access level for class members when no modifier is specified.

```typescript
// Define a class with a public method.
class PublicExample {
    // Declare a public method.
    public showMessage(): void {
        console.log("Public method called");
    }
}

// Create an object.
let publicObj = new PublicExample();
// Call the public method from outside the class.
publicObj.showMessage();
```

**Output:** `Public method called`

## 4.3 Private

A private member is accessible only within the class where it is declared.

```typescript
// Define a class with a private method.
class PrivateExample {
    // Declare a private method.
    private showPassword(): void {
        console.log("Password accessed inside the class");
    }

    // Provide a public method to call the private method.
    public accessPassword(): void {
        this.showPassword();
    }
}

// Create an object.
let privateObj = new PrivateExample();
// Call the public wrapper method.
privateObj.accessPassword();
```

**Output:** `Password accessed inside the class`

Calling `privateObj.showPassword()` outside the class causes a TypeScript access error.

## 4.4 Protected – classroom AccountDetails example

```typescript
// Export the AccountDetails class.
export class AccountDetails {
    // Declare a public account number method.
    public accountNumber(): void {
        console.log("7687676t762");
    }

    // Declare a protected ATM password method.
    protected atmPassword(): void {
        console.log("123");
    }

    // Expose a public method that invokes the protected method.
    public callAtmPassword(): void {
        this.atmPassword();
    }
}

// Create an AccountDetails object.
let accountObj = new AccountDetails();
// Call the public method directly.
accountObj.accountNumber();
// Call the public wrapper method.
accountObj.callAtmPassword();
```

**Output**
```text
7687676t762
123
```

`atmPassword()` is protected, so it cannot be called directly from outside the class. It can be called inside the class or a subclass. The public `callAtmPassword()` method invokes it internally.

**Security note:** Never print real passwords or secrets to the console. TypeScript `private` and `protected` are primarily compile-time restrictions, not complete security controls.

## 4.5 Protected member in a child class

```typescript
// Define a parent class.
class ParentAccount {
    // Declare a protected method.
    protected verifyAccount(): void {
        console.log("Account verified");
    }
}

// Define a child class.
class ChildAccount extends ParentAccount {
    // Provide a public method in the child class.
    public checkAccount(): void {
        // Access the inherited protected method.
        this.verifyAccount();
    }
}

// Create an object of the child class.
let childObj = new ChildAccount();
// Call the public child method.
childObj.checkAccount();
```

**Output:** `Account verified`

## 4.6 Default access modifier

When a class member has no explicit access modifier, it is public by default.

---

# 5. Important Keywords

| Keyword | Purpose |
|---|---|
| `interface` | Declares a contract |
| `implements` | Implements an interface |
| `abstract` | Declares an abstract class or method |
| `extends` | Establishes class inheritance |
| `super` | Accesses parent class members |
| `this` | Refers to the current instance |
| `public` | Allows access from anywhere |
| `private` | Restricts access to the declaring class |
| `protected` | Allows access in the declaring class and subclasses |

---

# 6. Common Mistakes

1. Trying to instantiate an abstract class directly.
2. Forgetting to implement an abstract method in a concrete child class.
3. Using `extends` to implement an interface; use `implements`.
4. Accessing private or protected members directly through an object.
5. Assuming `super.method()` calls the child method; it calls the parent implementation.
6. Writing multiple method bodies for TypeScript overloads; use multiple signatures and one implementation.
7. Treating access modifiers as security protection for passwords or secrets.

---

# 7. Quick Revision

| Concept | Meaning | Example |
|---|---|---|
| Abstraction | Expose required operations and hide implementation details | Interface, abstract class |
| Polymorphism | Common name or contract with different behavior | Overloading, overriding |
| Encapsulation | Group data and methods; control access | Private property and public getter |
| Access modifiers | Control member accessibility | `public`, `private`, `protected` |
| `super` | Calls/accesses parent members | `super.handleFrame()` |

---

# 8. Practice Activities

1. Create a `LoginAction` interface with `enterUsername()` and `enterPassword()` methods and implement it.
2. Create an abstract `Browser` class with an abstract `launch()` and concrete `close()` method.
3. Override a parent `display()` method in a child class and call the parent method using `super`.
4. Create a `Calculator` class with overload signatures for adding two and three numbers.
5. Create an `AccountDetails` class with a private amount and public getter.
6. Demonstrate public, private, and protected methods.
7. Access a protected parent method through a public method in a child class.

## Trainer Summary
- **Abstraction:** Focuses on what an object should do.
- **Polymorphism:** Allows a common method name or contract to support different behavior.
- **Encapsulation:** Groups data and methods and controls access to internal data.
- **Access modifiers:** Define where class members can be accessed.
