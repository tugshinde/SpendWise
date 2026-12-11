// Get elements from the page

const modal = document.getElementById('transaction-modal');
const form = document.getElementById('transaction-form');
const amountInput = document.getElementById('amount-input');
const categoryInput = document.getElementById('category-input');
const descriptionInput = document.getElementById('description-input');
const dateInput = document.getElementById('date-input');
const paymentInput = document.getElementById('payment-input');
const tableBody = document.getElementById('transactions-body');
const currencySelect = document.getElementById('currency-select');

// Data

const LIMIT = 25000; // monthly spending limit
const today = new Date().toLocaleDateString('en-CA'); // '2026-12-11'
const thisMonth = today.slice(0, 7); // '2026-12'

const categories = {
  income: ['Salary', 'Freelance', 'Gift', 'Other'],
  expense: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Other']
};

// Value of 1 rupee in each currency (11 Dec 2026)
const rates = { INR: 1, USD: 0.0108, EUR: 0.00995, GBP: 0.0083 };
const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };

let currency = localStorage.getItem('currency') || 'INR'; // the saved currency, or rupees
let currentType = 'expense'; // which button was clicked

// Read the saved transactions. If nothing is saved yet, use an empty array.
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Open the pop-up form

function openForm(type) {
  currentType = type;
  form.reset();
  dateInput.value = today;
  document.getElementById('modal-title').textContent = 'Add ' + type;

  // Fill the category dropdown
  categoryInput.innerHTML = '';
  for (const name of categories[type]) {
    const option = document.createElement('option');
    option.textContent = name;
    categoryInput.append(option);
  }

  modal.showModal();
}

function closeForm() {
  modal.close();
}

// Add and delete

function addTransaction(event) {
  event.preventDefault(); // stop the page from reloading

  const amount = Number(amountInput.value);
  const description = descriptionInput.value.trim();
  const date = dateInput.value;

  if (amount <= 0 || description === '' || date === '') {
    alert('Please fill all the fields. Amount must be more than 0.');
    return;
  }

  const transaction = {
    id: Date.now(), // unique id
    type: currentType,
    amount: amount,
    category: categoryInput.value,
    description: description,
    date: date,
    payment: paymentInput.value
  };

  transactions.push(transaction);
  saveAndShow();
  closeForm();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id); // keep all except this one
  saveAndShow();
}

// Currency

function changeCurrency() {
  currency = currencySelect.value;
  localStorage.setItem('currency', currency);
  saveAndShow();
}

// Example: money(500) gives '₹500.00' in INR and '$5.40' in USD
function money(rupees) {
  return symbols[currency] + (rupees * rates[currency]).toFixed(2);
}

// Save and show

function saveAndShow() {
  // localStorage stores only text, so change the array to text first
  localStorage.setItem('transactions', JSON.stringify(transactions));
  showTotals();
  showTable();
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// The cards at the top: only this month's transactions
function showTotals() {
  let income = 0;
  let expense = 0;

  for (const t of transactions) {
    if (t.date.startsWith(thisMonth)) {
      if (t.type === 'income') {
        income = income + t.amount;
      } else {
        expense = expense + t.amount;
      }
    }
  }

  setText('income-amount', money(income));
  setText('expense-amount', money(expense));
  setText('wallet-balance', money(income - expense));

  // Spending limit bar
  const percent = Math.round((expense / LIMIT) * 100);
  const bar = document.getElementById('progress-fill');
  setText('limit-text', money(expense) + ' of ' + money(LIMIT));
  setText('limit-note', percent + '% used');
  bar.style.width = Math.min(percent, 100) + '%'; // never wider than 100%
}

// One table row for each transaction
function showTable() {
  tableBody.innerHTML = ''; // remove the old rows

  for (const t of transactions) {
    const row = tableBody.insertRow();

    addCell(row, 'Date', t.date);
    addCell(row, 'Description', t.description);
    addCell(row, 'Category', t.category);
    addCell(row, 'Payment', t.payment);
    const amountCell = addCell(row, 'Amount', money(t.amount));
    amountCell.className = 'align-right amount-' + t.type; // green or red
    addCell(row, 'Type', t.type);

    const button = document.createElement('button');
    button.textContent = '✕';
    button.className = 'text-expense'; // red text
    button.addEventListener('click', () => deleteTransaction(t.id));
    const actionCell = addCell(row, 'Action', '');
    actionCell.className = 'align-right';
    actionCell.append(button);
  }

  setText('transactions-count', transactions.length + ' transactions');
  document.getElementById('empty-state').hidden = transactions.length > 0;
}

function addCell(row, label, text) {
  const cell = row.insertCell();
  cell.textContent = text;
  cell.dataset.label = label; // the phone layout shows this label
  return cell;
}

// Start

// Hide the parts of the page that this version doesn't use
const unused = document.querySelectorAll(
  '.month-picker, .export-button, .chart-section, .filters, .type-switch, #wallet-menu-button, .sort-button i'
);
for (const element of unused) {
  element.hidden = true;
}

// Run these functions on click and on submit
document.getElementById('add-income-button').addEventListener('click', () => openForm('income'));
document.getElementById('add-expense-button').addEventListener('click', () => openForm('expense'));
document.getElementById('empty-add-button').addEventListener('click', () => openForm('expense'));
document.getElementById('close-modal-button').addEventListener('click', closeForm);
document.getElementById('cancel-button').addEventListener('click', closeForm);
form.addEventListener('submit', addTransaction);
currencySelect.addEventListener('change', changeCurrency);

currencySelect.value = currency;
setText('greeting', 'Hello, Buddy!');
saveAndShow();
