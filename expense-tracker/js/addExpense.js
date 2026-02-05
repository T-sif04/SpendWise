const form = document.getElementById("expenseForm");
const categorySelect = document.getElementById("category");
const customBox = document.getElementById("customCategoryBox");
const newCategoryInput = document.getElementById("newCategory");
const dateInput = document.getElementById("date");

dateInput.value = new Date().toISOString().split("T")[0];

/* ✅ Populate categories dynamically */
function loadCategories() {
  const categories = getCategories();
  categorySelect.innerHTML = "";

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });

  const customOption = document.createElement("option");
  customOption.value = "custom";
  customOption.textContent = "+ Add New Category";
  categorySelect.appendChild(customOption);
}

loadCategories();

categorySelect.addEventListener("change", () => {
  customBox.classList.toggle(
    "hidden",
    categorySelect.value !== "custom"
  );
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  let category = categorySelect.value;
  const date = dateInput.value;

  if (category === "custom") {
    category = newCategoryInput.value.trim();
    if (!category) {
      alert("Enter a category name.");
      return;
    }
    saveCategory(category); // ✅ SAVE NEW CATEGORY
  }

  if (!title || amount <= 0) {
    alert("Please enter valid expense details.");
    return;
  }

  const expenses = getExpenses();
  expenses.push({
    id: Date.now(),
    title,
    amount,
    category,
    date,
  });

  saveExpenses(expenses);

  alert("✅ Expense added!");
  form.reset();
  customBox.classList.add("hidden");
  dateInput.value = new Date().toISOString().split("T")[0];
  loadCategories(); // ✅ Refresh dropdown
});