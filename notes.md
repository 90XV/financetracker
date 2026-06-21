# async/await notes
Most code runs instantly, line by line.\
Somethings take time like:\
1) Fetching data
2) Reading a file
3) Saving to a database

JavaScript doenst wait for these.\

### Example
```
const data = fetch("https://api.eaxmple.com/transactions");
console.log(data); //prints "Promise {pending}"
```

`fetch` may take time to get data and the next line `console.log` does'nt know to wait for that.

## Promises
A `promise` is JavaScripts way of representing a task that hasn't finished yet.\

Analogy: Ordering a food, the receipt is the Promise.\

**A promise has 3 states**
1) Pending
2) Fulfilled
3) Rejected

## async/await
Lets you write code that waits for a promise to finish before moving on.\

```
async funtion getTransactions(){
    const response = await fetch("https://api.eaxmple.com/transactions");
    const data = await response.json();
    console.log(data);
}
```
**Rules**
1) Put `async` in front of a function to mark it as a **waiting** function.
2) Put `await` in front of anything that returns a Promise. - it will wait for the return.
   
## Handling Errors with try/catch
Scenario: Internet is down.\
Failure: To handled.\

`try/catch` is how to handle it.\
```
async function getTransactions(){
    try{
        const response = await fetch("https://api.example.com/transactions");
        const data = await response.json();
        console.log(data); // success!
    } catch (error){
        console.log("Something went wrong:",error);
    }
}
```

### Summary

| **Concept** | **What it means** |
| --- | --- |
| Promise | A task that will finish sometime later. |
| `async` | Marks a function that has waiting inside it. |
| `await` | Pauses that line until the Promise resolves. |
| `try/catch` | Handles errors if something goes wrong. |