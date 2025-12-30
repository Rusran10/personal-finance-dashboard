// Initialize arrays
let income = JSON.parse(localStorage.getItem("income")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData() {
  localStorage.setItem("income", JSON.stringify(income));
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateTotals() {
  const totalIncome = income.reduce((acc, i) => acc + i.amount, 0);
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);

  document.getElementById("income").innerText = "$" + totalIncome;
  document.getElementById("expenses").innerText = "$" + totalExpenses;
  document.getElementById("balance").innerText = "$" + (totalIncome - totalExpenses);
}

function renderLists() {
  const incomeList = document.getElementById("incomeList");
  const expenseList = document.getElementById("expenseList");

  incomeList.innerHTML = "";
  income.forEach(i => {
    incomeList.innerHTML += `<tr><td>$${i.amount}</td><td>${i.source || "-"}</td></tr>`;
  });

  expenseList.innerHTML = "";
  expenses.forEach(e => {
    expenseList.innerHTML += `<tr><td>$${e.amount}</td><td>${e.category || "-"}</td></tr>`;
  });
}

function addIncome() {
  const amount = Number(document.getElementById("income-input").value);
  const source = document.getElementById("income-source").value;
  if (!amount) return alert("Enter income amount");

  income.push({ amount, source });
  saveData();
  renderLists();
  updateTotals();
  document.getElementById("income-input").value = "";
  document.getElementById("income-source").value = "";
}

function addExpense() {
  const amount = Number(document.getElementById("expense-input").value);
  const category = document.getElementById("expense-category").value;
  if (!amount) return alert("Enter expense amount");

  expenses.push({ amount, category });
  saveData();
  renderLists();
  updateTotals();
  document.getElementById("expense-input").value = "";
  document.getElementById("expense-category").value = "";
}

// Initialize dashboard
renderLists();
updateTotals();
