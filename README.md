# Finance Tracker 
A personal finance tracker app.

### Current progres
Playing around and getting comfortable with React.

## The motivation
I want to study creating a React Native app AND save up for my wedding in 2028.\
Buliding this app would help me to be BOTH accountable for my lack of programming skills but also my savings. 

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## The `transaction` model
```
{
    id:'103647001364',      //unique ID
    type:'expense';         //boolean 'income' or 'expense'
    amount:15.50;           //number
    category:'Food';        //available options
    note:'Lunch at work';   //description
    date:'20-06-2026';      //date string
}
```
Above is the proposed `transaction` model that will be used to track the money.

## async/await & try/catch study
In this repo, I took the time to understand the use of `async/await` and `try/catch`. 

All notes are written in my [notes.md](notes.md) file.

## Packages to install
```
npx expo install @react-native-async-storage/async-storage
```
For saving data locally.