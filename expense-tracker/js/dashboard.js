const totalEl = document.getElementById("totalSpent");
const budgetEl = document.getElementById("monthlyBudget");
const remainingEl = document.getElementById("remainingBudget");
const toggleBtn = document.getElementById("toggleChart");

const expenses = getExpenses();
const budget = getBudget();

// Totals
const total = expenses.reduce((sum, e) => sum + e.amount, 0);

totalEl.textContent = `£${total.toFixed(2)}`;
budgetEl.textContent = `£${budget.toFixed(2)}`;
remainingEl.textContent = `£${(budget - total).toFixed(2)}`;

// Group by category
const categoryTotals = {};
expenses.forEach((e) => {
  categoryTotals[e.category] =
    (categoryTotals[e.category] || 0) + e.amount;
});

const labels = Object.keys(categoryTotals);
const values = Object.values(categoryTotals);

let chartType = "doughnut";
let chart;

function renderChart() {
  if (chart) chart.destroy();

  const ctx = document.getElementById("categoryChart");

  // Start bars at 0 so they grow up
  const initialData =
    chartType === "bar" ? values.map(() => 0) : values;

  chart = new Chart(ctx, {
    type: chartType,
    data: {
      labels,
      datasets: [
        {
          data: initialData,
          backgroundColor: labels.map(
            (_, i) =>
              [
                "#6366F1",
                "#22C55E",
                "#F59E0B",
                "#EF4444",
                "#3B82F6",
                "#8B5CF6",
                "#EC4899",
              ][i % 7]
          ),
          borderRadius: chartType === "bar" ? 10 : 0,
        },
      ],
    },
    options: {
      responsive: true,
      animation: {
        duration: 1200,
        easing: "easeOutQuart",
      },
      cutout: chartType === "doughnut" ? "65%" : 0,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
      scales:
        chartType === "bar"
          ? {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => `£${value}`,
                },
              },
            }
          : {},
    },
  });

  // Trigger bar growth after initial render
  if (chartType === "bar") {
    setTimeout(() => {
      chart.data.datasets[0].data = values;
      chart.update();
    }, 50);
  }
}

// Toggle chart type
toggleBtn.addEventListener("click", () => {
  chartType = chartType === "doughnut" ? "bar" : "doughnut";
  renderChart();
});

// Initial load
renderChart();