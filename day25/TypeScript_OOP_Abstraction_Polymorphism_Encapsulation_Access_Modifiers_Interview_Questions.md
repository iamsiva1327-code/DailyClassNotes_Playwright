# TypeScript OOP Concepts – Interview Questions and Answers

## Topics
Abstraction, interfaces, abstract classes, polymorphism, method overloading, method overriding, `this`, `super`, encapsulation, and access modifiers.

---

# 1. Abstraction – Theory

Abstraction exposes essential operations while hiding implementation details. In TypeScript, interfaces and abstract classes can be used to demonstrate abstraction.

An interface defines a contract that an implementing class must follow. An abstract class can contain abstract methods and concrete methods.

## Basic Questions

### Q1. What is abstraction?
**Answer:** Abstraction is an OOP concept that exposes essential functionality while hiding implementation details.

### Q2. How can abstraction be achieved in TypeScript?
**Answer:** By using interfaces and abstract classes.

### Q3. What is an interface?
**Answer:** An interface defines a contract or structure that a class can implement.

### Q4. What is the purpose of `implements`?
**Answer:** A class uses `implements` to declare that it follows an interface contract.

### Q5. Can we create an object for an interface?
**Answer:** No. An interface is a type-level contract, not a class that can be instantiated.

### Q6. What is an abstract class?
**Answer:** An abstract class cannot be instantiated directly. It can contain abstract methods and concrete methods.

### Q7. What is an abstract method?
**Answer:** A method declared without a method body. A concrete child class must implement it.

### Q8. What is a concrete method?
**Answer:** A method that contains an implementation and can be inherited by a child class.

### Q9. Can an abstract class contain concrete methods?
**Answer:** Yes. It can contain both abstract and concrete methods.

### Q10. Can we instantiate an abstract class?
**Answer:** No. Extend it with a concrete child class and instantiate the child class.

## Interface Code Question

**Question:** What is the output?

```typescript
// Define the browser action contract.
interface BrowserAction {
    // Declare the click method.
    clickAcion(): void;
    // Declare the fill method.
    fillValue(): void;
}

// Implement the interface.
class BrowserImplementation implements BrowserAction {
    // Implement the click method.
    clickAcion(): void {
        console.log("The Element is Clicked");
    }

    // Implement the fill method.
    fillValue(): void {
        console.log("The Value is entered");
    }
}

// Create an object.
let browserObj = new BrowserImplementation();
// Call the click method.
browserObj.clickAcion();
// Call the fill method.
browserObj.fillValue();
```

**Answer**
```text
The Element is Clicked
The Value is entered
```

**Follow-up:** What if `fillValue()` is not implemented?

**Answer:** A non-abstract class that implements the interface receives a TypeScript error because it has not implemented all required members.

## Abstract Class Code Question

**Question:** Explain the output.

```typescript
// Declare the abstract parent class.
abstract class AbstractBrowserImplementation {
    // Declare the abstract alert method.
    abstract handleAlert(): void;

    // Define a concrete frame method.
    handleFrame(): void {
        console.log("Frame Handled");
    }
}

// Extend the abstract class.
class AbstractImplementation extends AbstractBrowserImplementation {
    // Implement the abstract method.
    handleAlert(): void {
        console.log("Alert is handled");
    }

    // Override the concrete method.
    handleFrame(): void {
        // Call the parent implementation.
        super.handleFrame();
    }
}

// Create an object of the child class.
let obj = new AbstractImplementation();
// Call the alert method.
obj.handleAlert();
// Call the frame method.
obj.handleFrame();
```

**Answer**
```text
Alert is handled
Frame Handled
```

**Follow-up questions**
- Why must the child implement `handleAlert()`? Because it is abstract.
- Why can the child inherit `handleFrame()`? Because it is concrete.
- What does `super.handleFrame()` do? It invokes the parent implementation.

---

# 2. Polymorphism – Theory

Polymorphism means “many forms.” It allows a common method name or contract to be associated with different behavior.

Two common TypeScript examples are method overloading and method overriding.

## Basic Questions

### Q1. What is polymorphism?
**Answer:** It is an OOP concept that allows the same method name or common contract to represent different behavior.

### Q2. What are common forms of polymorphism in TypeScript?
**Answer:** Method overloading and method overriding.

### Q3. What is method overloading?
**Answer:** Multiple overload signatures describe different supported parameter patterns, and one implementation handles those calls.

### Q4. What is method overriding?
**Answer:** A child class provides its own implementation of a method inherited from the parent class.

### Q5. Does overriding require inheritance?
**Answer:** Yes. It involves redefining an inherited method in a child class.

### Q6. Does TypeScript support method overloading?
**Answer:** Yes. It supports overload signatures followed by one implementation.

### Q7. Can we write multiple separate method implementations with the same name in one TypeScript class?
**Answer:** No. Use overload signatures and one implementation.

### Q8. What is the purpose of `super`?
**Answer:** It allows a child class to access parent class members, including calling a parent method implementation.

### Q9. What is the difference between `this` and `super`?
**Answer:** `this` refers to the current instance. `super` provides access to parent class members.

## Overriding Code Question

**Question:** What is the output?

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
    // Override the launch method.
    launch(): void {
        console.log("Chrome Browser Launched");
    }
}

// Create a child object.
let chromeObj = new ChromeBrowser();
// Call the overridden method.
chromeObj.launch();
```

**Answer**
```text
Chrome Browser Launched
```

## Overriding with `super`

**Question:** What is the output?

```typescript
// Define the parent class.
class LaunchBrowser {
    // Define the parent method.
    launch(): void {
        console.log("Browser Launched");
    }
}

// Extend the parent class.
class ChromeBrowser extends LaunchBrowser {
    // Override the parent method.
    launch(): void {
        // Invoke the parent implementation.
        super.launch();
        // Print the child-specific message.
        console.log("Chrome Browser Launched");
    }
}

// Create an object.
let chromeObj = new ChromeBrowser();
// Invoke the child method.
chromeObj.launch();
```

**Answer**
```text
Browser Launched
Chrome Browser Launched
```

## Overloading Code Question

**Question:** Explain the overloads and output.

```typescript
// Define a Calculator class.
class Calculator {
    // Declare the two-argument overload.
    add(a: number, b: number): number;
    // Declare the three-argument overload.
    add(a: number, b: number, c: number): number;

    // Provide one implementation.
    add(a: number, b: number, c?: number): number {
        // Handle a call with two arguments.
        if (c === undefined) {
            return a + b;
        }
        // Handle a call with three arguments.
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

**Answer**
```text
30
60
```

## Overloading vs Overriding

| Overloading | Overriding |
|---|---|
| Multiple method signatures | Child redefines inherited method |
| One implementation handles the signatures | Child provides its implementation |
| Does not require inheritance | Requires inheritance |
| Supports different call patterns | Supports specialized child behavior |

---

# 3. Encapsulation – Theory

Encapsulation groups data and related methods inside a class and controls access to internal data. A common pattern is to declare a property `private` and expose selected operations through public methods.

## Basic Questions

### Q1. What is encapsulation?
**Answer:** It is the process of grouping data and related methods in a class and controlling access to internal data.

### Q2. How can we achieve encapsulation in TypeScript?
**Answer:** Use classes, access modifiers such as `private`, and public methods that provide controlled access.

### Q3. Why declare a property as private?
**Answer:** To prevent direct access to that property from outside the class through normal TypeScript type checking.

### Q4. How can we read a private property from outside a class?
**Answer:** We cannot read it directly. We can provide a public method, such as a getter method.

### Q5. What is a getter method?
**Answer:** A method that returns a property value, often a private property.

### Q6. What is a setter method?
**Answer:** A method that updates a property and can validate the value before changing it.

## AccountDetails Code Question

**Question:** What is the output and why?

```typescript
// Define the AccountDetails class.
class AccountDetails {
    // Declare a private amount.
    private amount: number = 1000;

    // Provide a public getter method.
    public getAmount(): number {
        return this.amount;
    }
}

// Create an object.
let accObj = new AccountDetails();
// Print the amount through the public method.
console.log(accObj.getAmount());
```

**Answer**
```text
1000
```

The property is private and is read through the public `getAmount()` method.

**Follow-up:** What happens if we write `accObj.amount`?

**Answer:** TypeScript reports an access error because `amount` is private and can only be accessed inside `AccountDetails`.

**Follow-up:** Is `getAmount()` an access modifier?

**Answer:** No. It is a method. `public` is the access modifier.

---

# 4. Access Modifiers – Theory

Access modifiers control where class members can be accessed. TypeScript commonly uses `public`, `private`, and `protected`.

## Basic Questions

### Q1. What are access modifiers?
**Answer:** They define the visibility and accessibility of class properties and methods.

### Q2. What are the three common access modifiers?
**Answer:** `public`, `private`, and `protected`.

### Q3. What is public?
**Answer:** A public member can be accessed inside the class, in child classes, and outside the class.

### Q4. What is private?
**Answer:** A private member can be accessed only within the class where it is declared.

### Q5. What is protected?
**Answer:** A protected member can be accessed within the declaring class and its child classes, but not directly from outside.

### Q6. What is the default access modifier?
**Answer:** `public`.

### Q7. Can a child class access a protected member of its parent?
**Answer:** Yes.

### Q8. Can a child class access a private member of its parent?
**Answer:** No. It is accessible only within the class where it is declared.

### Q9. Can an object directly call a protected method?
**Answer:** No. TypeScript does not allow direct access to a protected member from outside the class hierarchy.

### Q10. Does TypeScript `private` provide runtime security?
**Answer:** TypeScript's `private` is primarily enforced by the type checker at compile time. It should not be treated as a security boundary for secrets. ECMAScript `#private` fields provide runtime privacy.

## Access Modifier Comparison

| Modifier | Same class | Child class | Outside class |
|---|---:|---:|---:|
| `public` | Yes | Yes | Yes |
| `private` | Yes | No | No |
| `protected` | Yes | Yes | No |

## Public and Protected Code Question

**Question:** Explain the output and why the protected method is not called directly.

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

    // Provide a public method that invokes the protected method.
    public callAtmPassword(): void {
        this.atmPassword();
    }
}

// Create an AccountDetails object.
let accountObj = new AccountDetails();
// Call the public method.
accountObj.accountNumber();
// Call the public wrapper method.
accountObj.callAtmPassword();
```

**Answer**
```text
7687676t762
123
```

`accountNumber()` is public and can be called directly. `atmPassword()` is protected, so it is invoked internally through `callAtmPassword()`.

**Real-world note:** Do not print actual passwords or sensitive credentials to the console.

## Protected Method in a Child Class

**Question:** Can a child class call a protected method inherited from its parent?

**Answer:** Yes. It can call the method from within its own class methods.

```typescript
// Define the parent class.
class ParentAccount {
    // Declare a protected verification method.
    protected verifyAccount(): void {
        console.log("Account verified");
    }
}

// Define the child class.
class ChildAccount extends ParentAccount {
    // Define a public child method.
    public checkAccount(): void {
        // Call the inherited protected method.
        this.verifyAccount();
    }
}

// Create an object of the child class.
let childObj = new ChildAccount();
// Call the public child method.
childObj.checkAccount();
```

**Output:** `Account verified`

---

# 5. Scenario-Based Interview Questions

### Q1. All browser classes must provide a `launch()` method, but each browser implements it differently. What can you use?
**Answer:** An interface or abstract class can define the common contract. Each browser class can implement or override the method.

### Q2. Frame handling is common, but alert handling differs between implementations. What design can help?
**Answer:** Use an abstract class with a concrete frame method and an abstract alert method.

### Q3. A child class must execute the parent method and then add its own behavior. What should you use?
**Answer:** Override the method and call `super.methodName()`.

### Q4. An account balance must not be modified directly from outside the class. How would you design it?
**Answer:** Make the balance private and expose public methods such as `getBalance()`, `deposit()`, and `withdraw()` with validation.

### Q5. A method should be available to a class and its subclasses, but not to outside callers. Which modifier is suitable?
**Answer:** `protected`.

### Q6. A class implements an interface but omits a required method. What happens?
**Answer:** TypeScript reports an error unless the implementing class is itself abstract.

### Q7. Can an abstract class have a constructor?
**Answer:** Yes. A child class can call the parent constructor using `super()`.

### Q8. Can a child class override a concrete method?
**Answer:** Yes.

---

# 6. Quick Revision

| Question | Short answer |
|---|---|
| What is abstraction? | Expose essential operations and hide implementation details |
| How does a class implement an interface? | `implements` |
| How does a child inherit an abstract class? | `extends` |
| Can an abstract class be instantiated? | No |
| What is a concrete method? | A method with an implementation |
| What is polymorphism? | A common name or contract with different behavior |
| What is TypeScript method overloading? | Multiple signatures and one implementation |
| What is method overriding? | Child redefines an inherited method |
| What does `super` do? | Accesses parent class members |
| What is encapsulation? | Group data and methods while controlling access |
| What does `private` mean? | Accessible only within the declaring class |
| What does `protected` mean? | Accessible within the class and subclasses |
| What does `public` mean? | Accessible from anywhere |
| What is the default access modifier? | `public` |

---

# 7. Practical Coding Tasks

1. Create a `LoginAction` interface with `enterUsername()` and `enterPassword()` and implement it in a class.
2. Create an abstract `Browser` class with an abstract `launch()` and concrete `close()` method. Extend it in `ChromeBrowser`.
3. Override a parent `display()` method and call the parent implementation using `super`.
4. Create a `Calculator` class with overload signatures for adding two and three numbers.
5. Create an `AccountDetails` class with a private amount and public getter.
6. Create a class with public, private, and protected methods. Demonstrate which methods can be called from outside.
7. Create a parent class with a protected method and access it through a public method in a child class.

---

# 8. Interview Preparation Tips

- Start with a clear definition.
- Explain the TypeScript keyword associated with the concept.
- Use a short code example.
- Explain the expected output.
- Compare related concepts, such as interface vs abstract class and overloading vs overriding.
- Explain how the concept helps in a real application.
- Do not describe access modifiers as complete security controls for sensitive data.
