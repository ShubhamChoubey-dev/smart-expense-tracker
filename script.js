let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// ---------- LOGIN SYSTEM ----------

function login() {
    const username = document.getElementById("username").value.trim();
    if (!username) return;

    localStorage.setItem("loggedInUser", username);
    checkLogin();
}

function logout() {
    localStorage.removeItem("loggedInUser");
    location.reload();
}

function checkLogin() {
    const user = localStorage.getItem("loggedInUser");

    if (user) {
        document.getElementById("authSection").style.display = "none";
        document.getElementById("appSection").style.display = "block";
    } else {
        document.getElementById("authSection").style.display = "block";
        document.getElementById("appSection").style.display = "none";
    }
}

checkLogin();

// ---------- THEME TOGGLE ----------

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// ---------- EXPENSE TRACKER ----------

function updateUI() {
    let balance = 0, income = 0, expense = 0;
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach((t, index) => {
        balance += t;

        if (t > 0) income += t;
        else expense += t;

        const li = document.createElement("li");
        li.innerHTML = `
            ₹${t}
            <button onclick="deleteTransaction(${index})">❌</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("balance").innerText = balance;
    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = Math.abs(expense);
}

function addTransaction() {
    const amount = parseFloat(document.getElementById("amount").value);
    if (isNaN(amount)) return;

    transactions.push(amount);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("amount").value = "";
    updateUI();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateUI();
}

updateUI();
