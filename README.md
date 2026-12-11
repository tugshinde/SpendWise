# SpendWise - Expense Tracker

A simple web app to track income and expenses. It is made with HTML, CSS and JavaScript, and saves data in the browser using localStorage.

![SpendWise dashboard](screenshot.png)

## Features

- Add income and expenses
- Delete a transaction
- See this month's income, expenses and balance
- Track spending against a monthly limit of ₹25,000
- View amounts in INR, USD, EUR or GBP (fixed exchange rates)
- Data stays saved after refreshing the page
- Works on mobile and desktop

## Technologies

- HTML
- CSS
- JavaScript
- localStorage

## How to run

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

## Files

| File | Purpose |
|---|---|
| `index.html` | Structure of the page |
| `style.css` | Design of the page |
| `app.js` | Logic: add, delete, totals, currency and saving |

## How it works

All transactions are kept in an array of objects:

```js
{
  id: 1796979420835,
  type: 'expense',
  amount: 500,
  category: 'Food',
  description: 'Groceries',
  date: '2026-12-11',
  payment: 'UPI'
}
```

When a transaction is added or deleted, the app updates the array, saves it in localStorage and shows the page again.

## Future improvements

- Edit a transaction
- Search and filter
- Charts
- Live exchange rates from an API

## Credits

Layout inspired by Codynn's expense tracker live stream.

## Author

Tushar Shinde
