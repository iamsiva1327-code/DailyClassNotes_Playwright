# TypeScript OOP: Inheritance and Polymorphism — Complete Theory & Reference Notes

## 1. Introduction to OOP

Object-Oriented Programming (OOP) organizes code using classes and objects. The four commonly discussed OOP pillars are encapsulation, inheritance, polymorphism, and abstraction.

This document focuses on inheritance and polymorphism using the training examples: LoginPage, CreateLead, CreateAccountPage, DeleteAccount, Addition, LaunchBrowser, and ChromeBrowser.

## 2. Class and Object

A **class** is a blueprint used to create objects. An **object** is an instance of a class, commonly created using `new`.

```typescript
// Export the LoginPage class for use in other files.
export class LoginPage {

    // Define a method to enter credentials.
    enterCredentials() {
        // Print a message.
        console.log("Username and Password entered successfully");
    }

    // Define a method to click the Login button.
    clickLoginButton() {
        // Print a message.
        console.log("Login button clicked successfully");
    }
}

// Create an object of the LoginPage class.
let loginPageObj = new LoginPage();

// Call the credentials method.
loginPageObj.enterCredentials();

// Call the Login button method.
loginPageObj.clickLoginButton();
```

## 3. Inheritance

Inheritance allows a child class to reuse accessible properties and methods from a parent class.

| Term | Meaning |
|---|---|
| Parent class | Class whose members are inherited |
| Base class / Super class | Other names for parent class |
| Child class | Class that inherits from another class |
| Subclass / Derived class | Other names for child class |
| `extends` | TypeScript keyword used to inherit a class |

### Basic syntax

```typescript
// Define the parent class.
class ParentClass {
    // Define a parent method.
    parentMethod() {
        // Print a message.
        console.log("Parent method");
    }
}

// Define a child class that inherits the parent class.
class ChildClass extends ParentClass {
    // Define a child method.
    childMethod() {
        // Print a message.
        console.log("Child method");
    }
}

// Create an object of the child class.
let childObj = new ChildClass();

// Call the inherited parent method.
childObj.parentMethod();

// Call the child class method.
childObj.childMethod();
```

## 4. Single Inheritance: LoginPage and CreateLead

Single inheritance occurs when one child class directly inherits from one parent class.

Parent class `LoginPage` provides `enterCredentials()` and `clickLoginButton()`. Child class `CreateLead` adds `createLead()`.

```typescript
// Import the parent class.
import { LoginPage } from "./loginpage";

// Define CreateLead as a child class of LoginPage.
class CreateLead extends LoginPage {

    // Define a method to create a lead.
    createLead() {
        // Print a message.
        console.log("Lead is created");
    }
}

// Create an object of the child class.
let createLeadObj = new CreateLead();

// Call the inherited credentials method.
createLeadObj.enterCredentials();

// Call the inherited Login button method.
createLeadObj.clickLoginButton();

// Call the child class method.
createLeadObj.createLead();
```

Output:

```text
Username and Password entered successfully
Login button clicked successfully
Lead is created
```

The object is created from `CreateLead`, but it can call accessible inherited methods from `LoginPage`.

## 5. Single Inheritance: LoginPage and CreateAccountPage

`CreateAccountPage` also extends `LoginPage` and adds `accountCreation()`.

```typescript
// Import the LoginPage parent class.
import { LoginPage } from "./loginpage";

// Export CreateAccountPage as a child class of LoginPage.
export class CreateAccountPage extends LoginPage {

    // Define the account creation method.
    accountCreation() {
        // Print a message.
        console.log("Account created");
    }
}

// Create an object of the child class.
let createAccObj = new CreateAccountPage();

// Call the inherited credentials method.
createAccObj.enterCredentials();

// Call the inherited Login button method.
createAccObj.clickLoginButton();

// Call the child class method.
createAccObj.accountCreation();
```

Output:

```text
Username and Password entered successfully
Login button clicked successfully
Account created
```

## 6. Multilevel Inheritance: LoginPage, CreateAccountPage and DeleteAccount

Multilevel inheritance occurs when a class inherits from a class that itself inherits from another class.

```text
LoginPage
    |
    v
CreateAccountPage
    |
    v
DeleteAccount
```

`LoginPage` contains the login methods. `CreateAccountPage` extends `LoginPage` and adds `accountCreation()`. `DeleteAccount` extends `CreateAccountPage` and adds `deleteaAccount()`.

```typescript
// Import the CreateAccountPage class.
import { CreateAccountPage } from "./create_account_page";

// Define DeleteAccount as a child of CreateAccountPage.
class DeleteAccount extends CreateAccountPage {

    // Define the account deletion method.
    deleteaAccount() {
        // Print a message.
        console.log("Account Deleted");
    }
}

// Create an object of the DeleteAccount class.
let deleteObj = new DeleteAccount();

// Call the inherited LoginPage credentials method.
deleteObj.enterCredentials();

// Call the inherited LoginPage Login button method.
deleteObj.clickLoginButton();

// Call the inherited CreateAccountPage method.
deleteObj.accountCreation();

// Call the DeleteAccount method.
deleteObj.deleteaAccount();
```

Output:

```text
Username and Password entered successfully
Login button clicked successfully
Account created
Account Deleted
```

The `deleteObj` object is an instance of `DeleteAccount`. It can access inherited public/protected members through the inheritance chain.

## 7. Polymorphism

Polymorphism means **many forms**. It allows the same method name or common abstraction to represent different behavior depending on context.

Two common forms discussed in OOP are:

1. Compile-time polymorphism — method overloading.
2. Runtime polymorphism — method overriding.

## 8. Method Overloading: Compile-Time Polymorphism

Method overloading allows a method to have multiple supported signatures with different parameter lists.

TypeScript supports overload signatures followed by one implementation.

### Addition example

```typescript
// Define a class named Addition.
class Addition {

    // Declare an overload signature for two numbers.
    add(a: number, b: number): number;

    // Declare an overload signature for three numbers.
    add(a: number, b: number, c: number): number;

    // Implement the method to handle both signatures.
    add(a: number, b: number, c?: number): number {

        // Check whether the third argument was supplied.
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

// Call the method with two arguments.
addOptions.add(20, 10);

// Call the method with three arguments.
addOptions.add(20, 10, 100);
```

Output:

```text
30
130
```

### Understand the declarations

**First overload signature:**

```typescript
add(a: number, b: number): number;
```

Declares a supported call with two numeric arguments.

**Second overload signature:**

```typescript
add(a: number, b: number, c: number): number;
```

Declares a supported call with three numeric arguments.

**Implementation signature:**

```typescript
add(a: number, b: number, c?: number): number
```

Contains the actual logic. `c?` makes the third parameter optional.

**Important TypeScript rule:** TypeScript allows multiple overload signatures but only one implementation for a method name in a class. The implementation signature itself is not exposed as an additional overload signature.

## 9. Method Overriding: Runtime Polymorphism

Method overriding occurs when a child class provides its own implementation of a method inherited from the parent class.

### Parent class: LaunchBrowser

```typescript
// Export the parent class.
export class LaunchBrowser {

    // Define a common browser launch method.
    launch() {
        // Print a generic browser launch message.
        console.log("Launch any browsers");
    }
}
```

### Child class: ChromeBrowser

```typescript
// Import the parent class.
import { LaunchBrowser } from "./launch_browser";

// Define ChromeBrowser as a child of LaunchBrowser.
class ChromeBrowser extends LaunchBrowser {

    // Override the parent class launch method.
    launch() {
        // Call the parent class implementation.
        super.launch();
    }
}

// Create an object of the child class.
let chromeOptions = new ChromeBrowser();

// Call the launch method.
chromeOptions.launch();
```

Output:

```text
Launch any browsers
```

### What is `super`?

`super` is used inside a child class to access the parent class constructor or parent class methods.

In this example, `super.launch()` calls the `launch()` implementation from `LaunchBrowser`.

### Child-specific implementation

```typescript
// Override the inherited launch method.
launch() {
    // Print a Chrome-specific message.
    console.log("Launch Chrome Browser");
}
```

Output:

```text
Launch Chrome Browser
```

### Calling both parent and child behavior

```typescript
// Override the inherited launch method.
launch() {
    // Execute the parent class implementation.
    super.launch();

    // Execute the child class implementation.
    console.log("Launch Chrome Browser");
}
```

Output:

```text
Launch any browsers
Launch Chrome Browser
```

Key points:

- `extends` establishes inheritance.
- Declaring `launch()` again in the child class overrides the inherited method.
- `super.launch()` explicitly calls the parent implementation.
- Overriding does not require calling `super`.

## 10. `this` vs `super`

| `this` | `super` |
|---|---|
| Refers to the current object | Provides access to parent class implementation |
| Accesses current object's members | Accesses parent class members |
| Can call current class methods | Can call parent class methods |

## 11. Overloading vs Overriding

| Method Overloading | Method Overriding |
|---|---|
| Same method name with multiple signatures | Child redefines an inherited method |
| Commonly described as compile-time polymorphism | Commonly described as runtime polymorphism |
| Does not require inheritance | Requires parent-child inheritance |
| TypeScript uses overload signatures and one implementation | Child provides a compatible implementation |
| Example: `add(a,b)` and `add(a,b,c)` | Example: parent and child `launch()` |

## 12. Common Inheritance Patterns

- **Single inheritance:** One child extends one parent.
- **Multilevel inheritance:** Inheritance forms a chain.
- **Hierarchical inheritance:** Multiple child classes extend the same parent.
- **Multiple inheritance:** One class inherits from multiple classes.
- **Hybrid inheritance:** Combination of inheritance patterns.

### TypeScript class limitation

A TypeScript class can extend only one class. This is invalid:

```typescript
// Invalid: a class cannot extend two classes.
class Child extends ParentOne, ParentTwo {
}
```

Interfaces and composition can combine capabilities, but they are not the same as extending multiple classes.

## 13. Access Modifiers and Inheritance

| Modifier | Same class | Child class | Outside class |
|---|---:|---:|---:|
| `public` | Yes | Yes | Yes |
| `protected` | Yes | Yes | No |
| `private` | Yes | No | No |

If no access modifier is specified for a class method or property, it is public by default.

## 14. Constructors and `super()`

If a child class defines a constructor, it must call `super()` before accessing `this`.

```typescript
// Define the parent class.
class LoginPage {

    // Define the parent constructor.
    constructor() {
        // Print a parent constructor message.
        console.log("LoginPage constructor");
    }
}

// Define the child class.
class CreateLead extends LoginPage {

    // Define the child constructor.
    constructor() {

        // Call the parent constructor first.
        super();

        // Print a child constructor message.
        console.log("CreateLead constructor");
    }
}

// Create an object of the child class.
let leadObj = new CreateLead();
```

Output:

```text
LoginPage constructor
CreateLead constructor
```

## 15. Applying OOP to Playwright POM

Inheritance can help share common page functionality, such as login, navigation, common menu interactions, and shared validations.

Possible structure:

```text
pages/
  LoginPage.ts
  CreateLeadPage.ts
  CreateAccountPage.ts
  DeleteAccountPage.ts
```

Use inheritance when there is genuine shared behavior. Avoid deep inheritance chains when composition or reusable helper classes would be simpler.

In a real Playwright POM, page classes commonly receive a Playwright `Page` object through their constructors. The console examples here demonstrate OOP concepts; they do not yet perform actual browser automation.

## 16. Common Mistakes

1. Creating an object but forgetting to call its methods.
2. Trying to access a parent's private member from a child class.
3. Assuming `super` creates a parent object.
4. Confusing method overloading with method overriding.
5. Writing multiple method implementations with the same name in one TypeScript class.
6. Forgetting `super()` in a derived constructor.
7. Assuming TypeScript classes support extending multiple classes.
8. Assuming a child object is an object of the parent class rather than an instance of the child class.

## 17. Quick Revision

```text
INHERITANCE
  extends
  Parent / Base / Super class
  Child / Derived / Sub class
  Single inheritance
  Multilevel inheritance
  super()
  super.method()

POLYMORPHISM
  Method Overloading
    Multiple signatures
    One implementation in TypeScript

  Method Overriding
    Child redefines inherited method
    super.method() optionally calls parent
```

## 18. Interview Summary

> In TypeScript, inheritance allows a child class to reuse accessible properties and methods from a parent class using the `extends` keyword. I demonstrated single inheritance using LoginPage and CreateLead, and multilevel inheritance using LoginPage, CreateAccountPage, and DeleteAccount. Polymorphism allows methods to be used in different forms. TypeScript supports method overloading through multiple overload signatures and one implementation, and method overriding when a child class provides its own implementation of an inherited method. The `super` keyword allows the child class to call the parent implementation. These concepts help with code reuse and organizing Playwright Page Object Model classes.
