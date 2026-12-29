// Get the HTML elements

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");

const addExpense = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
let totalExpenses = 0;
let totalBudget = 5000;
let expenses = [];


addExpense.addEventListener("click", function() {

    const name = expenseName.value;
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (name === "" || amount <= 0) {
        alert("Please enter a valid expense name and amount!");
        return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${category}</td>
        <td>₹${amount}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    expenseList.appendChild(row);
    expenses.push({
        name: name,
        amount: amount,
        category: category,
        date: new Date().toISOString()
});


localStorage.setItem("expenses", JSON.stringify(expenses));
    const deleteButton = row.querySelector(".delete-btn");

    deleteButton.addEventListener("click", function() {

    totalExpenses = totalExpenses - amount;

    let remainingBalance = totalBudget - totalExpenses;

    document.getElementById("total").innerText = "₹" + totalExpenses;

    document.getElementById("balance").innerText = "₹" + remainingBalance;

    row.remove();

});
    totalExpenses = totalExpenses + amount;
    let remainingBalance = totalBudget-totalExpenses;
    document.getElementById("total").innerText = "₹" + totalExpenses;
    document.getElementById("balance").innerText = "₹" + remainingBalance;

    expenseName.value = "";
    expenseAmount.value = "";

});