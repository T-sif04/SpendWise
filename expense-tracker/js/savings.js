const form = document.getElementById("goalForm");
const resultBox = document.getElementById("result");
const resultText = document.getElementById("resultText");
const goalName = document.getElementById("goalName");
const progressFill = document.getElementById("progressFill");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("goalTitle").value.trim();
  const amount = Number(
    document.getElementById("goalAmount").value
  );
  const unit = document.getElementById("timeUnit").value;
  const duration = Number(
    document.getElementById("duration").value
  );

  if (!title || amount <= 0 || duration <= 0) {
    alert("Please enter valid goal details.");
    return;
  }

  let periods = duration;
  let unitLabel = unit.slice(0, -1);

  if (unit === "years") {
    periods = duration * 12;
    unitLabel = "month";
  }

  const perPeriod = amount / periods;

  goalName.textContent = title;
  resultText.textContent = `You need to save £${perPeriod.toFixed(
    2
  )} per ${unitLabel} for ${duration} ${unit}.`;

  resultBox.classList.remove("hidden");

  // ✅ Animate progress bar
  progressFill.style.width = "0%";

  setTimeout(() => {
    const intensity = Math.min((perPeriod / amount) * 100 * 5, 100);
    progressFill.style.width = intensity + "%";
  }, 100);
});