function formatRs(amount){

return `Rs. ${Math.round(amount).toLocaleString()}`;

}

function generateFinancialAnalysis(stats){

const {
income,
expenses,
savings,
savingsRate,
highestCategory,
highestAmount,
expenseCount,
incomeCount
} = stats;

if(expenseCount === 0 && incomeCount === 0){

return `
<strong>Summary:</strong>
Add income and expense transactions to generate your financial analysis.

<br><br>

<strong>Suggestions:</strong>

<ul>
<li>Record your salary or other income first.</li>
<li>Log daily expenses so totals and insights stay accurate.</li>
</ul>
`;

}

let summary = "";
let suggestion1 = "";
let suggestion2 = "";

const rateText =
income > 0
? `${savingsRate.toFixed(1)}% savings rate`
: "no income recorded yet";

if(income === 0 && expenses > 0){

summary =
`You have spent ${formatRs(expenses)} with no income logged. Net position: ${formatRs(savings)}.`;

}else if(savings > income * 0.3){

summary =
`Income ${formatRs(income)}, expenses ${formatRs(expenses)}, savings ${formatRs(savings)} (${rateText}). You maintain strong savings with controlled spending.`;

}else if(savings > 0){

summary =
`Income ${formatRs(income)}, expenses ${formatRs(expenses)}, savings ${formatRs(savings)} (${rateText}). Your finances are stable but spending can improve.`;

}else if(savings === 0 && income > 0){

summary =
`Income ${formatRs(income)} matches expenses ${formatRs(expenses)} (${rateText}). You are breaking even.`;

}else{

summary =
`Income ${formatRs(income)}, expenses ${formatRs(expenses)}. You are overspending by ${formatRs(Math.abs(savings))} (${rateText}).`;

}

const categoryLabel =
highestCategory === "None"
? "your top expense category"
: highestCategory;

const categoryShare =
expenses > 0 && highestAmount > 0
? ` (${((highestAmount / expenses) * 100).toFixed(1)}% of expenses)`
: "";

switch(highestCategory){

case "Food":
suggestion1 =
`Food is your largest expense at ${formatRs(highestAmount)}${categoryShare}. Limit restaurant spending by planning weekly meals.`;
break;

case "Shopping":
suggestion1 =
`Shopping totals ${formatRs(highestAmount)}${categoryShare}. Delay non-essential purchases by 48 hours.`;
break;

case "Entertainment":
suggestion1 =
`Entertainment costs ${formatRs(highestAmount)}${categoryShare}. Reduce unused subscriptions and weekend spending.`;
break;

case "Transport":
suggestion1 =
`Transport spending is ${formatRs(highestAmount)}${categoryShare}. Combine trips to reduce transport expenses.`;
break;

case "Health":
suggestion1 =
`Health expenses are ${formatRs(highestAmount)}${categoryShare}. Compare plans and use preventive care to avoid surprise bills.`;
break;

case "Bills":
suggestion1 =
`Bills account for ${formatRs(highestAmount)}${categoryShare}. Review utilities and subscriptions for lower rates.`;
break;

case "Salary":
suggestion1 =
`Track non-salary spending separately from income labeled Salary (${formatRs(highestAmount)} logged).`;
break;

default:
suggestion1 =
highestAmount > 0
? `Review ${categoryLabel} — ${formatRs(highestAmount)}${categoryShare} is your highest expense.`
: "Add more expense transactions to identify your highest spending category.";

}

const targetSave =
income > 0
? formatRs(income * 0.1)
: "10% of income";

suggestion2 =
income > 0
? `Aim to save ${targetSave} per month (${savingsRate.toFixed(1)}% saved now vs 10% goal).`
: "Automatically save 10% of income after payday once income is recorded.";

return `
<strong>Summary:</strong>
${summary}

<br><br>

<strong>Suggestions:</strong>

<ul>
<li>${suggestion1}</li>
<li>${suggestion2}</li>
</ul>
`;

}
