const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const billingLabels = document.querySelectorAll(".billing-unit");

function setBillingPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  billingLabels.forEach((label) => {
    label.textContent = period === "monthly" ? "per month" : "per year";
  });

  const isMonthly = period === "monthly";
  monthlyButton.classList.toggle("is-active", isMonthly);
  yearlyButton.classList.toggle("is-active", !isMonthly);
  monthlyButton.setAttribute("aria-pressed", String(isMonthly));
  yearlyButton.setAttribute("aria-pressed", String(!isMonthly));
}

monthlyButton.addEventListener("click", () => setBillingPeriod("monthly"));
yearlyButton.addEventListener("click", () => setBillingPeriod("yearly"));

setBillingPeriod("monthly");
