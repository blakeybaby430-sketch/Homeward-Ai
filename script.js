
"use strict";

document.addEventListener("DOMContentLoaded", function () {

  // Update copyright year
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Housing affordability calculator
  const calculator = document.getElementById("affordability-calculator");

  if (!calculator) return;

  calculator.addEventListener("submit", function (event) {
    event.preventDefault();

    // Read a number from an input field
    function getNumber(id) {
      const field = document.getElementById(id);
      if (!field) return 0;

      const value = Number(field.value);
      return Number.isFinite(value) && value >= 0 ? value : 0;
    }

    // Format money
    function money(amount) {
      return amount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
      });
    }

    // Household information
    const adults = getNumber("adults");
    const children = getNumber("children");
    const householdSize = adults + children;
    const bedrooms = getNumber("bedrooms");

    // Monthly income
    const incomeFields = [
      "employment-income",
      "self-employment",
      "ssi-income",
      "ssdi-income",
      "social-security",
      "calworks-income",
      "child-support",
      "unemployment-income",
      "other-income"
    ];

    let totalIncome = 0;

    incomeFields.forEach(function (id) {
      totalIncome += getNumber(id);
    });

    // Monthly expenses
    const expenseFields = [
      "food-expense",
      "utilities-expense",
      "transport-expense",
      "childcare-expense",
      "medical-expense",
      "insurance-expense",
      "debt-expense",
      "other-expenses"
    ];

    let totalExpenses = 0;

    expenseFields.forEach(function (id) {
      totalExpenses += getNumber(id);
    });

    // Remaining money before rent
    const remainingBeforeRent = totalIncome - totalExpenses;

    // Basic rent estimate
    const estimatedRent = totalIncome * 0.30;

    // Move-in costs
    const expectedRent = getNumber("expected-rent");
    const deposit = getNumber("deposit-cost");
    const moving = getNumber("moving-cost");
    const utilityDeposits = getNumber("utility-deposits");
    const availableSavings = getNumber("available-savings");

    const firstMonthRent = expectedRent || estimatedRent;

    const totalMoveInCost =
      firstMonthRent + deposit + moving + utilityDeposits;

    const moveInGap = Math.max(0, totalMoveInCost - availableSavings);

    // Estimate remaining money after expected rent
    const remainingAfterRent = remainingBeforeRent - expectedRent;

    // Determine general affordability indicator
    let affordabilityMessage = "";

    if (totalIncome === 0) {
      affordabilityMessage =
        "No monthly income was entered. Zero income does NOT automatically disqualify someone from housing. Some programs serve households with zero income or provide rental assistance.";
    } else if (remainingBeforeRent <= 0) {
      affordabilityMessage =
        "Your listed expenses use all of your monthly income or more. Additional assistance may be necessary before taking on rent.";
    } else if (expectedRent > 0 && remainingAfterRent < 0) {
      affordabilityMessage =
        "Your expected rent is higher than the money remaining after your listed expenses. This housing option may require rental assistance or a lower rent.";
    } else {
      affordabilityMessage =
        "Your household has money remaining after the expenses entered. This is only an initial estimate, not a guarantee that the rent will be sustainable.";
    }

    // Display results
    const result = document.getElementById("calculator-result");

    if (!result) return;

    result.innerHTML = `
      <h3>Your Housing Affordability Results</h3>

      <h4>Household</h4>
      <p><strong>Adults:</strong> ${adults}</p>
      <p><strong>Children:</strong> ${children}</p>
      <p><strong>Total household members:</strong> ${householdSize}</p>
      <p><strong>Bedrooms requested:</strong> ${bedrooms === 0 ? "Studio" : bedrooms}</p>

      <h4>Monthly Finances</h4>
      <p><strong>Total monthly income:</strong> ${money(totalIncome)}</p>
      <p><strong>Total monthly expenses:</strong> ${money(totalExpenses)}</p>
      <p><strong>Money remaining before rent:</strong> ${money(remainingBeforeRent)}</p>
      <p><strong>Estimated rent target (30% of entered income):</strong> ${money(estimatedRent)}</p>

      <h4>Expected Housing Costs</h4>
      <p><strong>Expected monthly rent:</strong> ${money(expectedRent)}</p>
      <p><strong>Money remaining after expected rent:</strong> ${money(remainingAfterRent)}</p>

      <h4>Move-In Estimate</h4>
      <p><strong>Estimated total move-in cost:</strong> ${money(totalMoveInCost)}</p>
      <p><strong>Money available:</strong> ${money(availableSavings)}</p>
      <p><strong>Potential move-in funding gap:</strong> ${money(moveInGap)}</p>

      <h4>What This May Mean</h4>
      <p>${affordabilityMessage}</p>

      <p>
        <strong>Important:</strong> This estimate does not determine
        eligibility for housing programs. Actual program calculations
        may use different income definitions, deductions, household
        rules, utility allowances, and rent limits.
      </p>
    `;

    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  });

});
