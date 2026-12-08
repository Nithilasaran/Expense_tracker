const form = document.querySelector("form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("transactionType");
const categoryInput = document.getElementById("category");

const transactionList = document.getElementById("transactionList");

const totalIncome = document.getElementById("totalIncome");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");

let transactions = [];

try {
    transactions = JSON.parse(
        localStorage.getItem("transactions")
    ) || [];
} catch (error) {
    transactions = [];
}
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}
function updateOverview() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    totalIncome.textContent = formatCurrency(income);
    totalExpenses.textContent = formatCurrency(expenses);
    balance.textContent = formatCurrency(income - expenses);
}
function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No transactions added yet.";
        transactionList.appendChild(emptyMessage);
        return;
    }

    transactions.forEach(function(transaction) {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");
        details.className = "transaction-details";

        const title = document.createElement("h3");
        title.textContent = transaction.description;

        const info = document.createElement("p");
        info.textContent =
            transaction.category + " | " +
            transaction.type + " | " +
            new Date(transaction.date + "T00:00:00").toLocaleDateString("en-IN");

        const amount = document.createElement("p");
        amount.textContent =
            (transaction.type === "income" ? "+ " : "- ") +
            formatCurrency(transaction.amount);

        amount.className =
            transaction.type === "income"
                ? "income-amount"
                : "expense-amount";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.id = transaction.id;

        details.appendChild(title);
        details.appendChild(info);

        item.appendChild(details);
        item.appendChild(amount);
        item.appendChild(deleteButton);

        transactionList.appendChild(item);
    });
}
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const date = dateInput.value;

    if (!description || !date || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description, amount and date.");
        return;
    }

    const newTransaction = {
        id: Date.now().toString(),
        description: description,
        amount: amount,
        date: date,
        type: typeInput.value,
        category: categoryInput.value
    };

    transactions.push(newTransaction);

    saveTransactions();
    displayTransactions();
    updateOverview();

    form.reset();
});
transactionList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-button")) {

        const transactionId = event.target.dataset.id;

        transactions = transactions.filter(function(transaction) {
            return transaction.id !== transactionId;
        });

        saveTransactions();
        displayTransactions();
        updateOverview();
    }
});
displayTransactions();
updateOverview();
