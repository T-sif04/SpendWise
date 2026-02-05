const input = document.getElementById("budgetInput");
const spentEl = document.getElementById("spentAmount");
const remainingEl = document.getElementById("remainingAmount");
const fill = document.getElementById("progressFill");
const message = document.getElementById("budgetMessage");

const expenses = getExpenses();
const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

const budget = getBudget();
input.value = budget || "";

spentEl.textContent = `£${totalSpent.toFixed(2)}`;
remainingEl.textContent = `£${(budget - totalSpent).toFixed(2)}`;

updateProgress(budget, totalSpent);

document.getElementById("saveBudget").addEventListener("click", () => {
  const value = Number(input.value);

  if (value <= 0) {
    message.textContent = "Please enter a valid budget amount.";
    message.style.color = "#ef4444";
    return;
  }

  saveBudget(value);
  location.reload();
});

function updateProgress(budget, spent) {
  if (!budget) return;

  const percent = Math.min((spent / budget) * 100, 100);
  fill.style.width = percent + "%";

  if (spent > budget) {
    fill.style.background = "#ef4444";
    message.textContent = "⚠️ You have exceeded your budget!";
    message.style.color = "#ef4444";
  } else {
    fill.style.background = "#22c55e";
    message.textContent = "✅ You are within your budget.";
    message.style.color = "#22c55e";
  }
}