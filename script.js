let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let budget = 0;
let total = 0;
let food = 0;
let travel = 0;
let shopping = 0;

// 🔹 Add Expense
function addExpense() {

    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    budget = Number(document.getElementById("budget").value);

    if (amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    // Store data
    let expense = { amount, category };
    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Update total
    total += amount;
    document.getElementById("total").innerText = total;

    // Update category totals
    if (category === "Food") food += amount;
    else if (category === "Travel") travel += amount;
    else shopping += amount;

    // Show breakdown
    document.getElementById("breakdown").innerText =
        "Food: ₹" + food + " | Travel: ₹" + travel + " | Shopping: ₹" + shopping;

    // Display item
    displayExpense(amount, category);

    // 🔥 Smart Analysis
    let msg = "";
    if (food > travel && food > shopping) {
        msg = "You spend the most on Food 🍔";
    } else if (travel > food && travel > shopping) {
        msg = "Travel expenses are highest 🚗";
    } else {
        msg = "Shopping is your top expense 🛍️";
    }
    document.getElementById("analysis").innerText = msg;

    // 🔥 Prediction
    let avg = total / expenses.length;
    let predicted = avg * 30;

    document.getElementById("alert").innerText =
        "Estimated monthly spending: ₹" + Math.round(predicted);

    // Budget warning
    if (total > budget && budget > 0) {
        document.getElementById("alert").innerText += " ⚠️ Budget crossed!";
    }

    // Clear input
    document.getElementById("amount").value = "";
}

// 🔹 Display function (OUTSIDE)
function displayExpense(amount, category) {

    let li = document.createElement("li");
    li.innerText = category + " - ₹" + amount + " ";

    let btn = document.createElement("button");
    btn.innerText = "Delete";

    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(btn);
    document.getElementById("list").appendChild(li);
}

// 🔹 Load old data
function loadExpenses() {
    expenses.forEach(exp => {
        total += exp.amount;

        if (exp.category === "Food") food += exp.amount;
        else if (exp.category === "Travel") travel += exp.amount;
        else shopping += exp.amount;

        displayExpense(exp.amount, exp.category);
    });

    document.getElementById("total").innerText = total;

    document.getElementById("breakdown").innerText =
        "Food: ₹" + food + " | Travel: ₹" + travel + " | Shopping: ₹" + shopping;
}

window.onload = loadExpenses;