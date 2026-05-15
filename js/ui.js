
function renderTransactions(
transactions,
transactionList,
onEdit,
onDelete
){

transactionList.innerHTML = "";

if(transactions.length === 0){

transactionList.innerHTML =
"<p>No transactions found</p>";

return;

}

transactions.forEach(transaction => {

const li = document.createElement("li");

li.classList.add("transaction-item");

li.innerHTML = `
<div>

<h4>${transaction.title}</h4>

<p>Category: ${transaction.category}</p>

<p>Rs. ${transaction.amount}</p>

<span class="badge ${transaction.type}">
${transaction.type}
</span>

</div>

<div class="action-buttons">

<button class="edit-btn">
Edit
</button>

<button class="delete-btn">
Delete
</button>

</div>
`;

li.querySelector(".edit-btn")
.addEventListener("click", () => {
onEdit(transaction.id);
});

li.querySelector(".delete-btn")
.addEventListener("click", () => {
onDelete(transaction.id);
});

transactionList.appendChild(li);

});

}

function updateDashboard(
transactions,
elements
){

let income = 0;
let expenses = 0;

let monthlyIncome = 0;
let monthlyExpenses = 0;

const currentMonth =
new Date().getMonth();

transactions.forEach(transaction => {

const month =
new Date(transaction.date).getMonth();

if(transaction.type === "income"){

income += transaction.amount;

if(month === currentMonth){
monthlyIncome += transaction.amount;
}

}else{

expenses += transaction.amount;

if(month === currentMonth){
monthlyExpenses += transaction.amount;
}

}

});

const savings = income - expenses;
const monthlySavings =
monthlyIncome - monthlyExpenses;

elements.balance.textContent =
`Rs. ${savings}`;

elements.income.textContent =
`Rs. ${income}`;

elements.expenses.textContent =
`Rs. ${expenses}`;

elements.savings.textContent =
`Rs. ${savings}`;

elements.monthlyIncome.textContent =
`Monthly Income: Rs. ${monthlyIncome}`;

elements.monthlyExpenses.textContent =
`Monthly Expenses: Rs. ${monthlyExpenses}`;

elements.monthlySavings.textContent =
`Monthly Savings: Rs. ${monthlySavings}`;

}
