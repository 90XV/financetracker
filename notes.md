# Notes
## async/await notes
Most code runs instantly, line by line.\
Somethings take time like:
1) Fetching data
2) Reading a file
3) Saving to a database

JavaScript doesn't wait for these.

### Example
```javascript
const data = fetch("https://api.eaxmple.com/transactions");
console.log(data); //prints "Promise {pending}"
```

`fetch` may take time to get data and the next line `console.log` does'nt know to wait for that.

## Promises
A `promise` is JavaScripts way of representing a task that hasn't finished yet.

Analogy: Ordering a food, the receipt is the Promise.

**A promise has 3 states**
1) Pending
2) Fulfilled
3) Rejected

## async/await
Lets you write code that waits for a promise to finish before moving on.

```javascript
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
Failure: To handled.

`try/catch` is how to handle it.
```javascript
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

## Expo Notes
```bash
npx create-expo-app@latest FinanceTracker --template blank
```
Used to create a blank Expo app if wanted.

## Data storage
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
``` 
This allows data to be stored on device.\
When `AsyncStorage.setItem(...)` is called, the data is saved in 
```
/data/data/com.yourname.financetracker/files/
```
Android keeps this [private](https://developer.android.com/training/data-storage/app-specific). More documentation about this [here](https://developer.datalogic.com/mobile-computers/news/scoped_storage_on_android_11).

**How it works**\
`AsyncStorage` is like a mini database that stores key-value pairs. The data is stored in one big JSON file and when it is loaded into JavaScript, it gets turned / parsed into an array.

## useState(); Hook
One of the most important concepts in React.\
a **Hook** is a special function that React provides to use inside the components.\
It is used to hook into React's internal features like memory, lifecycle and more but from inside the component.

**Two rules of Hooks**
1) Only call Hooks at the top of the component - not inside loops, conditions or nested function.
2) Only call Hooks in React components - not in regular JavaScript.

**What is State**
It is data that the components remember. When the data changes, the ui changes to show it.\
Basicaly **a smarter variable**. If you change a varible, the UI wont change but 

### Documenting my steps in development
1) Create the Expo app using default settings.
2) Removed a bunch of pre-existing files.
3) Understood _layout.tsx and tabs.
4) Got the gist of how StyleSheets in React work.
5) Create a `transaction` model.
6) Created `transactions.js` with `import AsyncStorage from '@react-native-async-storage/async-storage';` for on-device storage.
7) Understand where and how the data is stored.
8) Done the home screen
9) Study useState();