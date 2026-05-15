const form =
document.getElementById("transaction-form");

const titleInput =
document.getElementById("title");

const amountInput =
document.getElementById("amount");

const categoryInput =
document.getElementById("category");

const typeInput =
document.getElementById("type");

const transactionList =
document.getElementById("transaction-list");

const errorMessage =
document.getElementById("error-message");

const analysisElement =
document.getElementById("analysis");

const dashboardElements = {
balance: document.getElementById("balance"),
income: document.getElementById("income"),
expenses: document.getElementById("expenses"),
savings: document.getElementById("savings"),
monthlyIncome: document.getElementById("monthly-income"),
monthlyExpenses: document.getElementById("monthly-expenses"),
monthlySavings: document.getElementById("monthly-savings")
};

let transactions = loadTransactions();
let editId = null;

console.log('app: transactions after load', transactions);

if(!form || !titleInput || !amountInput || !categoryInput || !typeInput || !transactionList){
console.error('app: Missing required DOM elements, aborting initialization', {form, titleInput, amountInput, categoryInput, typeInput, transactionList});
} else {

renderApplication();

form.addEventListener("submit", handleSubmit);

}

function handleSubmit(event){

event.preventDefault();

const title = titleInput.value.trim();

const amount =
parseFloat(amountInput.value);

const category =
categoryInput.value;

const type =
typeInput.value;

const validationError =
validateForm(
title,
amount,
category,
type
);

if(validationError){

errorMessage.textContent =
validationError;

return;

}

errorMessage.textContent = "";

if(editId){

transactions = transactions.map(transaction => {

if(transaction.id === editId){

return {
...transaction,
title,
amount,
category,
type
};

}

return transaction;

});

editId = null;

}else{

transactions.push({
id: Date.now(),
title,
amount,
category,
type,
date: new Date().toISOString()
});

}

saveTransactions(transactions);

form.reset();

renderApplication();

console.log('app: saved transaction, total now', transactions.length);

}

function renderApplication(){

renderTransactions(
transactions,
transactionList,
handleEdit,
handleDelete
);

updateDashboard(
transactions,
dashboardElements
);

updateAnalysis();

}

function updateAnalysis(){

if(!analysisElement) return;

let income = 0;
let expenses = 0;
let incomeCount = 0;
let expenseCount = 0;

const categories = {};

transactions.forEach(transaction => {

const amount = Number(transaction.amount) || 0;

if(transaction.type === "income"){

income += amount;
incomeCount += 1;

}else{

expenses += amount;
expenseCount += 1;

categories[transaction.category] =
(categories[transaction.category] || 0) + amount;

}

});

const savings = income - expenses;
const savingsRate =
income > 0 ? (savings / income) * 100 : 0;

let highestCategory = "None";
let highestAmount = 0;

for(const category in categories){

if(categories[category] > highestAmount){

highestAmount = categories[category];
highestCategory = category;

}

}

analysisElement.innerHTML = generateFinancialAnalysis({
income,
expenses,
savings,
savingsRate,
highestCategory,
highestAmount,
expenseCount,
incomeCount
});

}

function handleDelete(id){

transactions = transactions.filter(
transaction => transaction.id !== id
);

saveTransactions(transactions);

renderApplication();

}

function handleEdit(id){

const transaction =
transactions.find(
transaction => transaction.id === id
);

if(!transaction) return;

titleInput.value =
transaction.title;

amountInput.value =
transaction.amount;

categoryInput.value =
transaction.category;

typeInput.value =
transaction.type;

editId = id;

}
