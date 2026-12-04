# TypeScript OOP: Inheritance and Polymorphism — Interview Questions & Theory

## 1. OOP Fundamentals

### Q1. What is OOP?
Object-Oriented Programming is a programming approach that organizes software using classes and objects.

### Q2. What are the four pillars of OOP?
1. Encapsulation
2. Inheritance
3. Polymorphism
4. Abstraction

### Q3. What is a class?
A class is a blueprint used to create objects. It can contain properties, constructors, and methods.

### Q4. What is an object?
An object is an instance of a class, commonly created using the `new` keyword.

### Q5. Difference between class and object?
A class defines structure and behavior. An object is an instance created from that class.

## 2. Inheritance

### Q6. What is inheritance?
Inheritance allows a child class to reuse accessible properties and methods from a parent class.

### Q7. Which keyword is used for inheritance in TypeScript?
`extends`.

### Q8. What are other names for a parent class?
Base class and super class.

### Q9. What are other names for a child class?
Subclass and derived class.

### Q10. What is single inheritance?
When one child class directly inherits from one parent class.

Example:

```typescript
// Import the LoginPage parent class.
import { LoginPage } from "./loginpage";

// Define CreateLead as a child class.
class CreateLead extends LoginPage {

    // Define a lead creation method.
    createLead() {
        // Print a message.
        console.log("Lead is created");
    }
}

// Create an object of the child class.
let createLeadObj = new CreateLead();

// Call an inherited parent method.
createLeadObj.enterCredentials();

// Call the child class method.
createLeadObj.createLead();
```

### Q11. What is multilevel inheritance?
When a class inherits from a class that itself inherits from another class.

```text
LoginPage
    ↓
CreateAccountPage
    ↓
DeleteAccount
```

### Q12. Can a child class access grandparent methods?
Yes, if those methods are accessible through the inheritance chain, such as public or protected methods.

### Q13. Can a parent class directly access child methods?
No. A parent class does not automatically gain access to methods defined only in its child class.

### Q14. Can we create a child object and call parent methods?
Yes. An object of the child class can call accessible inherited parent methods.

### Q15. Is a child object also an instance of its parent class?
The object is an instance of the child class and inherits behavior from its parent classes. In TypeScript, it is also assignable to a compatible parent class type.

### Q16. Does TypeScript support multiple class inheritance?
No. A class can extend only one class. Interfaces and composition can combine capabilities.

### Q17. What is hierarchical inheritance?
When multiple child classes inherit from the same parent class.

```text
          LoginPage
          /       \
    CreateLead   CreateAccountPage
```

## 3. `super` and Constructors

### Q18. What is the `super` keyword?
It allows a child class to access the parent class constructor or parent class methods.

### Q19. What does `super.launch()` do?
It calls the `launch()` implementation from the parent class.

### Q20. Difference between `this` and `super`?

| `this` | `super` |
|---|---|
| Refers to the current object | Accesses parent class implementation |
| Accesses current object's members | Accesses parent class members |
| Can call current class methods | Can call parent methods |

### Q21. Why use `super()` in a child constructor?
It invokes the parent class constructor. In a derived class constructor, `super()` must be called before accessing `this`.

### Q22. What if a child class does not define a constructor?
The default derived constructor behavior forwards construction to the parent class.

## 4. Polymorphism

### Q23. What is polymorphism?
Polymorphism means many forms. It allows the same method name or common abstraction to represent different behavior depending on context.

### Q24. What are two common forms of polymorphism?
1. Compile-time polymorphism — method overloading.
2. Runtime polymorphism — method overriding.

### Q25. What is method overloading?
It allows a method to have multiple supported signatures with different parameter lists.

### Q26. Does TypeScript support method overloading?
Yes. TypeScript supports overload signatures followed by one implementation.

### Q27. Can we write multiple separate implementations with the same method name in one TypeScript class?
No. We write multiple overload signatures and one implementation.

### Q28. Explain the Addition program.

```typescript
// Define the Addition class.
class Addition {

    // Declare the two-argument overload.
    add(a: number, b: number): number;

    // Declare the three-argument overload.
    add(a: number, b: number, c: number): number;

    // Implement the overload behavior.
    add(a: number, b: number, c?: number): number {

        // Check whether the third argument exists.
        if (c !== undefined) {
            // Return the sum of three numbers.
            return a + b + c;
        }

        // Return the sum of two numbers.
        return a + b;
    }
}

// Create an object of the Addition class.
let addOptions = new Addition();

// Call the method with two arguments.
console.log(addOptions.add(20, 10));

// Call the method with three arguments.
console.log(addOptions.add(20, 10, 100));
```

Output:

```text
30
130
```

### Q29. What is an overload signature?
It declares one supported way of calling an overloaded method, including parameter and return types.

### Q30. What is an implementation signature?
It is the single method implementation containing the actual logic for all overloads.

### Q31. What does `c?` mean?
The third parameter is optional. If omitted, its value is `undefined`.

## 5. Method Overriding

### Q32. What is method overriding?
It occurs when a child class provides its own implementation of a method inherited from its parent class.

### Q33. Explain LaunchBrowser and ChromeBrowser.

Parent:

```typescript
// Export the parent class.
export class LaunchBrowser {

    // Define the launch method.
    launch() {
        // Print a generic message.
        console.log("Launch any browsers");
    }
}
```

Child:

```typescript
// Import the parent class.
import { LaunchBrowser } from "./launch_browser";

// Define ChromeBrowser as a child class.
class ChromeBrowser extends LaunchBrowser {

    // Override the inherited launch method.
    launch() {
        // Call the parent implementation.
        super.launch();
    }
}

// Create an object of ChromeBrowser.
let chromeOptions = new ChromeBrowser();

// Call the launch method.
chromeOptions.launch();
```

Output:

```text
Launch any browsers
```

### Q34. Is `super` mandatory in method overriding?
No. The child can replace the parent behavior completely. Use `super` only when the parent implementation should also execute.

### Q35. What happens if the child overrides a method but does not call `super`?
Only the child implementation executes when the method is called through the child object.

### Q36. Must an overridden method have a compatible signature?
Yes. The child method must remain compatible with the inherited method's type contract.

## 6. Overloading vs Overriding

### Q37. What is the difference?

| Overloading | Overriding |
|---|---|
| Multiple method signatures | Child redefines inherited method |
| Commonly compile-time polymorphism | Commonly runtime polymorphism |
| Does not require inheritance | Requires inheritance |
| TypeScript uses signatures and one implementation | Child supplies a compatible implementation |
| `add(a,b)` and `add(a,b,c)` | Parent and child `launch()` |

### Q38. Which requires inheritance?
Method overriding requires inheritance. Method overloading does not.

### Q39. Which concept is demonstrated by Addition?
Method overloading.

### Q40. Which concept is demonstrated by LaunchBrowser and ChromeBrowser?
Method overriding.

## 7. Access Modifiers

### Q41. What are access modifiers?
They control where class members can be accessed.

- `public`: accessible from anywhere.
- `protected`: accessible within the class and its subclasses.
- `private`: accessible only within the declaring class.

### Q42. What is the default access modifier?
`public`.

### Q43. Can a child class access a private parent method?
No. A private member is accessible only within the class where it is declared.

### Q44. Can a child class access a protected parent method?
Yes.

## 8. Scenario-Based Questions

### Q45. Multiple pages need common login functionality. What would you do?
Create a suitable common base page or shared helper and reuse the login behavior. Use inheritance when the page classes have a genuine shared relationship.

### Q46. ChromeBrowser and FirefoxBrowser need different `launch()` behavior. Which concept can help?
Method overriding. Each child class can provide browser-specific behavior.

### Q47. You need to add two or three numbers using the same method name. Which concept would you use?
Method overloading.

### Q48. A child needs to execute the parent method and then add its own behavior. What would you use?
Call `super.methodName()` and then execute the child-specific logic.

### Q49. A child object can call a grandparent method. Why?
The method is inherited through the multilevel inheritance chain and is accessible to the child.

### Q50. You need functionality from two existing classes. Can a TypeScript class extend both?
No. A class can extend only one class. Consider interfaces, composition, or helper objects.

## 9. Playwright Framework Questions

### Q51. How is inheritance useful in Playwright POM?
It can share common behavior across page classes, such as navigation or common page operations.

### Q52. Should every page class inherit from another page class?
No. Use inheritance only when there is meaningful shared behavior. Composition or helper classes may be simpler for unrelated functionality.

### Q53. Do the console examples launch a real browser?
No. They demonstrate TypeScript OOP behavior through console messages. Actual Playwright automation requires Playwright APIs such as `Page` and `Browser`.

### Q54. How might a real Playwright page class receive a Page object?
A common approach is to pass the Playwright `Page` through a constructor and store it as a property.

## 10. Coding Practice

### Q55. Predict the output.

```typescript
// Define the parent class.
class Parent {
    // Define a parent method.
    display() {
        // Print a parent message.
        console.log("Parent");
    }
}

// Define the child class.
class Child extends Parent {
    // Define a child method.
    show() {
        // Call the inherited parent method.
        this.display();

        // Print a child message.
        console.log("Child");
    }
}

// Create a child object.
let obj = new Child();

// Call the child method.
obj.show();
```

Answer:

```text
Parent
Child
```

### Q56. Predict the output.

```typescript
// Define the parent class.
class Browser {
    // Define the launch method.
    launch() {
        // Print the parent message.
        console.log("Generic browser");
    }
}

// Define the child class.
class Chrome extends Browser {
    // Override the launch method.
    launch() {
        // Print the child message.
        console.log("Chrome browser");
    }
}

// Create a child object.
let browserObj = new Chrome();

// Call the overridden method.
browserObj.launch();
```

Answer:

```text
Chrome browser
```

### Q57. Predict the output when the child calls `super.launch()`.
Answer:

```text
Generic browser
Chrome browser
```

### Q58. What is the result of `add(5, 10, 15)` in the Addition example?
`30`.

### Q59. What is the result of `add(5, 10)` in the Addition example?
`15`.

## 11. Short Interview Explanations

### Explain inheritance

> Inheritance allows a child class to reuse accessible methods and properties from a parent class using the `extends` keyword. I demonstrated single inheritance with LoginPage and CreateLead, and multilevel inheritance with LoginPage, CreateAccountPage, and DeleteAccount.

### Explain polymorphism

> Polymorphism means many forms. In TypeScript, method overloading allows multiple supported signatures for a method with one implementation, while method overriding allows a child class to provide its own implementation of an inherited method. I demonstrated overloading with an Addition class and overriding with LaunchBrowser and ChromeBrowser. The `super` keyword calls the parent implementation when required.

## 12. Quick Revision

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
