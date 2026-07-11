let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let balance = 0;
let totalIncome = 0;
let totalExpense = 0;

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
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateDashboard() {

    balance = 0;
    totalIncome = 0;
    totalExpense = 0;

    transactions.forEach(t => {

        if (t.type === "income") {
            balance += Number(t.amount);
            totalIncome += Number(t.amount);
        } else {
            balance -= Number(t.amount);
            totalExpense += Number(t.amount);
        }

    });

    document.getElementById("balance").innerHTML =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("income").innerHTML =
        "₹" + totalIncome.toLocaleString("en-IN");

    document.getElementById("expense").innerHTML =
        "₹" + totalExpense.toLocaleString("en-IN");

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

    transactions.push({

        id: Date.now(),

        reason: reason,

        amount: amount,

        type: type,

        date: new Date().toISOString()

    });

    saveTransactions();

    renderTransactions();

    document.getElementById("reason").value = "";

    document.getElementById("amount").value = "";

}

function renderTransactions() {

    const history =
        document.getElementById("history");

    history.innerHTML = "";

    updateDashboard();

    const grouped = {};

    transactions.forEach(transaction => {

        const d = new Date(transaction.date);

        const monthYear =
            months[d.getMonth()] +
            " " +
            d.getFullYear();

        if (!grouped[monthYear]) {

            grouped[monthYear] = [];

        }

        grouped[monthYear].push(transaction);

    });

    const keys = Object.keys(grouped);

    keys.sort((a, b) => {

        const da = new Date(grouped[a][0].date);

        const db = new Date(grouped[b][0].date);

        return db - da;

    });

    keys.forEach(month => {

        const section =
            document.createElement("div");

        section.innerHTML =
            `<h3 class="month-heading">${month}</h3>`;

        const ul =
            document.createElement("ul");

        ul.className = "month-list";

        grouped[month]

        .sort((a, b) =>
            new Date(b.date) -
            new Date(a.date)
        )

        .forEach(transaction => {

            ul.appendChild(
                createTransactionCard(transaction)
            );

        });

        section.appendChild(ul);

        history.appendChild(section);

    });

}
function createTransactionCard(transaction) {

    const li = document.createElement("li");

    li.className = "transaction " + transaction.type;

    li.dataset.id = transaction.id;

    const d = new Date(transaction.date);

    const date = d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const time = d.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const sign = transaction.type === "income" ? "+" : "-";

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

                <button class="edit-btn"
                    onclick="editTransaction(${transaction.id})">
                    ✏️
                </button>

                <button class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">
                    🗑️
                </button>

            </div>

        </div>
    `;

    return li;

}

function deleteTransaction(id) {

    if (!confirm("Delete this transaction?")) return;

    transactions = transactions.filter(t => t.id != id);

    saveTransactions();

    renderTransactions();

}

function editTransaction(id) {

    const transaction = transactions.find(t => t.id == id);

    if (!transaction) return;

    document.getElementById("reason").value =
        transaction.reason;

    document.getElementById("amount").value =
        transaction.amount;

    document.getElementById("type").value =
        transaction.type;

    transactions = transactions.filter(t => t.id != id);

    saveTransactions();

    renderTransactions();

}

window.onload = function () {

    renderTransactions();

};
