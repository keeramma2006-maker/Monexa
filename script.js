// ===============================
// MONEXA v2
// Part 1/5
// ===============================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

function updateDashboard() {

    let balance = 0;
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            balance += Number(transaction.amount);
            income += Number(transaction.amount);

        }

        else {

            balance -= Number(transaction.amount);
            expense += Number(transaction.amount);

        }

    });

    document.getElementById("balance").innerHTML =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("income").innerHTML =
        "₹" + income.toLocaleString("en-IN");

    document.getElementById("expense").innerHTML =
        "₹" + expense.toLocaleString("en-IN");

}

function addTransaction() {

    const reason =
        document.getElementById("reason").value.trim();

    const amount =
        Number(document.getElementById("amount").value);

    const type =
        document.getElementById("type").value;

    if (reason === "" || amount <= 0) {

        alert("Please enter valid details.");

        return;

    }

    const transaction = {

        id: Date.now(),

        reason: reason,

        amount: amount,

        type: type,

        date: new Date().toISOString()

    };

    transactions.push(transaction);

    saveTransactions();

    renderTransactions();

    document.getElementById("reason").value = "";

    document.getElementById("amount").value = "";

}
function renderTransactions() {

    const history = document.getElementById("history");

    history.innerHTML = "";

    updateDashboard();

    const groupedTransactions = {};

    transactions.sort((a, b) => {

        return new Date(b.date) - new Date(a.date);

    });

    transactions.forEach(transaction => {

        const currentDate = new Date(transaction.date);

        const monthYear =
            months[currentDate.getMonth()] +
            " " +
            currentDate.getFullYear();

        if (!groupedTransactions[monthYear]) {

            groupedTransactions[monthYear] = [];

        }

        groupedTransactions[monthYear].push(transaction);

    });

    Object.keys(groupedTransactions).forEach(month => {

        const section = document.createElement("div");

        const heading = document.createElement("h3");

        heading.className = "month-heading";

        heading.innerText = month;

        section.appendChild(heading);

        const list = document.createElement("ul");

        list.className = "month-list";

        groupedTransactions[month].forEach(transaction => {

            list.appendChild(createTransaction(transaction));

        });

        section.appendChild(list);

        history.appendChild(section);

    });

}

function createTransaction(transaction) {

    const li = document.createElement("li");

    li.className = "transaction " + transaction.type;

    const currentDate = new Date(transaction.date);

    const date = currentDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

    const time = currentDate.toLocaleTimeString(
        "en-IN",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

    const sign =
        transaction.type === "income"
            ? "+"
            : "-";

    li.innerHTML = `

        <div class="left">

            <span class="reason">

                ${transaction.reason}

            </span>

            <span class="datetime">

                ${date} • ${time}

            </span>

        </div>

        <div class="right">

            <span class="amount">

                ${sign} ₹${Number(transaction.amount).toLocaleString("en-IN")}

            </span>

            <div class="buttons">

                <button
                    class="edit-btn"
                    onclick="editTransaction(${transaction.id})">

                    ✏️

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">

                    🗑️

                </button>

            </div>

        </div>

    `;

    return li;

}
function deleteTransaction(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) {

        return;

    }

    transactions = transactions.filter(transaction => {

        return transaction.id !== id;

    });

    saveTransactions();

    renderTransactions();

}

function editTransaction(id) {

    const transaction = transactions.find(transaction => {

        return transaction.id === id;

    });

    if (!transaction) {

        return;

    }

    document.getElementById("reason").value =
        transaction.reason;

    document.getElementById("amount").value =
        transaction.amount;

    document.getElementById("type").value =
        transaction.type;

    transactions = transactions.filter(transaction => {

        return transaction.id !== id;

    });

    saveTransactions();

    renderTransactions();

}

function clearInputs() {

    document.getElementById("reason").value = "";

    document.getElementById("amount").value = "";

    document.getElementById("type").value = "income";

}

function getBalance() {

    let balance = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            balance += Number(transaction.amount);

        }

        else {

            balance -= Number(transaction.amount);

        }

    });

    return balance;

}

function getIncome() {

    let income = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            income += Number(transaction.amount);

        }

    });

    return income;

}

function getExpense() {

    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "expense") {

            expense += Number(transaction.amount);

        }

    });

    return expense;

}
function showEmptyMessage() {

    const history = document.getElementById("history");

    if (transactions.length === 0) {

        history.innerHTML = `

            <div class="empty-history">

                <h3>No Transactions Yet</h3>

                <p>Add your first transaction to get started.</p>

            </div>

        `;

    }

}

function sortTransactions() {

    transactions.sort((a, b) => {

        return new Date(b.date) - new Date(a.date);

    });

}

function loadTransactions() {

    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {

        transactions = JSON.parse(savedTransactions);

    }

    else {

        transactions = [];

    }

    sortTransactions();

    renderTransactions();

    showEmptyMessage();

}

function resetApplication() {

    const confirmReset = confirm(

        "This will permanently delete all your transactions.\n\nContinue?"

    );

    if (!confirmReset) {

        return;

    }

    transactions = [];

    saveTransactions();

    renderTransactions();

    showEmptyMessage();

}

window.addEventListener("storage", function () {

    loadTransactions();

});

document.addEventListener("DOMContentLoaded", function () {

    loadTransactions();

});
// ======================================
// MONEXA v2
// Part 5/5
// Final Initialization & Safety Checks
// ======================================

function migrateOldTransactions() {

    let updated = false;

    transactions.forEach(transaction => {

        if (!transaction.id) {

            transaction.id = Date.now() + Math.floor(Math.random() * 100000);

            updated = true;

        }

        if (!transaction.date) {

            transaction.date = new Date().toISOString();

            updated = true;

        }

    });

    if (updated) {

        saveTransactions();

    }

}

function validateTransactions() {

    transactions = transactions.filter(transaction => {

        return (

            transaction.reason &&
            transaction.amount > 0 &&
            (transaction.type === "income" ||
             transaction.type === "expense")

        );

    });

}

function initializeApp() {

    try {

        const storedData =
            localStorage.getItem("transactions");

        if (storedData) {

            transactions = JSON.parse(storedData);

        }

        else {

            transactions = [];

        }

    }

    catch (error) {

        console.log("Corrupted Local Storage found.");

        transactions = [];

        saveTransactions();

    }

    validateTransactions();

    migrateOldTransactions();

    sortTransactions();

    renderTransactions();

    showEmptyMessage();

}

window.onload = function () {

    initializeApp();

};

console.log("💎 Monexa Loaded Successfully");
