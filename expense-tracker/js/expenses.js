const list = document.getElementById("expensesList");
const exportBtn = document.getElementById("export");

function renderExpenses() {
  const expenses = getExpenses();
  list.innerHTML = "";

  // ✅ EMPTY STATE UI
  if (!expenses || expenses.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <h3>No expenses yet</h3>
        <p>
          Start tracking your spending by adding your first expense.
        </p>
        <a href="add-expense.html" class="primary-btn">
          Add Expense
        </a>
      </div>
    `;
    return;
  }

  expenses
    .slice()
    .reverse()
    .forEach((e) => {
      const card = document.createElement("div");
      card.className = "expense-card";

      card.innerHTML = `
        <div class="expense-info">
          <h4>${e.title}</h4>
          <span class="badge ${e.category.toLowerCase()}">
            ${e.category}
          </span>
          <small>${e.date}</small>
        </div>

        <div class="expense-actions">
          <strong>£${e.amount.toFixed(2)}</strong>
          <button class="delete-btn">✖</button>
        </div>
      `;

      card.querySelector(".delete-btn").addEventListener("click", () => {
        card.style.opacity = "0";
        card.style.transform = "translateX(20px)";

        setTimeout(() => {
          deleteExpense(e.id);
        }, 300);
      });

      list.appendChild(card);
    });
}

function deleteExpense(id) {
  let expenses = getExpenses();
  expenses = expenses.filter((e) => e.id !== id);
  saveExpenses(expenses);
  renderExpenses();
}

// ✅ EXPORT CSV
exportBtn.addEventListener("click", () => {
  const expenses = getExpenses();
  let csv = "Title,Amount,Category,Date\n";

  expenses.forEach((e) => {
    csv += `${e.title},${e.amount},${e.category},${e.date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses.csv";
  a.click();
});

// ✅ INITIAL RENDER
renderExpenses();