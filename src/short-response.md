# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. *Composition*. Each house can have a different number of rooms.
2. *Inheritance*. A bicycle is a **type** of vehicle.
3. *Composition*. Each school can have a different number of teachers.
4. *Inheritance*. A penguin is a **type** of bird.
5. *Inheritance*. A order item is a **type** of order. 
6. *Composition*. Each bank account has a different set of checking accounts. A bank account holds the checking accounts, and does not reference the bank account because the bank account has no set values to reference. 

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of making a property *private* is to keep it **safe** from manual changes. For example, in a `BankAccount` class, you would keep `currTotalAmount` a private property because if it were public, not only can you change the value for your own benefit, but others can lower it themselves.

b) The design choice to make `books` and `checkedOut` arrays private is very straightforward. Keeping them public means people can manually change the *values* of the arrays. Some things that could go wrong are the sudden addition of randomly named books to the `books` array, or even worse, the deletion of the array itself. For `checkedOut`, people could potentially steal *books* by just changing the checkout status from `true` to `false`.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The properties that should be made **private** are, `balance` and `transactions` and `ownerName`. Each of these can be modified directly, and the values can change, or worse, be erased. The `balance` can be brought down to the negatives to make it seem you are under a lot of debt, the `transactions` history can be deleted, and someone can steal your bank account and put it under their name by changing `ownerName`!

b) Your rewritten class...

```js
// Write your fixed BankAccount class here
class BankAccount {
  #ownerName;
  #balance = 0;
  #transactions = [];

  constructor(ownerName, initialBalance) {
    this.#ownerName = ownerName;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    if(this.#balance <= amount){
      return `Insufficient funds`
      } else {
        this.#balance -= amount;
        this.#transactions.push({ type: 'withdrawal', amount });
      }
  }

  getOwnerName(){
    return this.#ownerName;
  }

  getBalance(){
    return this.#balance;
  }

  getTransactionsHistory(){
    return this.#transactions;
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Unable to be invoked, can only be accessed through a scoped method
account.transactions = [];   // Unable to be invoked, can only be accessed through a scoped method
```

c) The withdraw method in the original code has a logic flaw because if the person wanted to withdraw $100 from his balance, but only has $50 he should'nt be able to withdraw the **amount** they asked for. So we need to stop this by adding a simple `if` and `else` method to stop such transactions from happening and robbing the bank!
