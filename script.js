// Mock Database
const tasks = [
  { id: 1, title: "Build Login Page", status: "Completed" },
  { id: 2, title: "Create Dashboard UI", status: "Pending" },
  { id: 3, title: "API Integration", status: "Completed" },
  { id: 4, title: "Write Documentation", status: "Pending" }
];

const projectPrices = [1000, 1500, 2000, 2500];
const companyExpenses = [5000, 3000, 2000, 4000];

// ===============================
// FILTER
// ===============================
const completedTasks = tasks.filter(task => task.status === "Completed");
const pendingTasks = tasks.filter(task => task.status === "Pending");

// Display Tasks
const completedList = document.getElementById("completedTasks");
const pendingList = document.getElementById("pendingTasks");

completedTasks.forEach(task => {
  const li = document.createElement("li");
  li.textContent = task.title;
  completedList.appendChild(li);
});

pendingTasks.forEach(task => {
  const li = document.createElement("li");
  li.textContent = task.title;
  pendingList.appendChild(li);
});

// ===============================
// MAP (Add 18% Tax)
// ===============================
const taxRate = 0.18;

const pricesWithTax = projectPrices.map(price => price + price * taxRate);

const pricesList = document.getElementById("pricesWithTax");

pricesWithTax.forEach(price => {
  const li = document.createElement("li");
  li.textContent = "₹ " + price.toFixed(2);
  pricesList.appendChild(li);
});

// ===============================
// REDUCE (Total + Average)
// ===============================
const totalBudget = companyExpenses.reduce((total, expense) => total + expense, 0);

const averageExpense = totalBudget / companyExpenses.length;

document.getElementById("totalBudget").textContent =
  "Total Budget: ₹ " + totalBudget;

document.getElementById("averageExpense").textContent =
  "Average Expense: ₹ " + averageExpense.toFixed(2);
