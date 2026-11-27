
"use strict";

document.addEventListener("DOMContentLoaded", function () {

  // Update copyright year
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Housing affordability calculator
  const calculator = document.getElementById("affordability-form");

  if (!calculator) return;

  calculator.addEventListener("submit", function (event) {
    event.preventDefault();

    // Read and validate numeric input
    function getNumber(id) {
      const field = document.getElementById(id);

      if (!field || field.value.trim() === "") {
        return 0;
      }

      const value = Number(field.value);

      return Number.isFinite(value) && value >= 0 ? value : 0;
    }

    // Format currency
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

    const accessibilityField =
      document.getElementById("accessibility-needs");

    const accessibilityNeeds = accessibilityField
      ? accessibilityField.options[accessibilityField.selectedIndex].text
      : "Not provided";

    // Monthly income sources
    const incomeFields = [
      "employment-income",
      "self-employment",
      "ssi-income",
      "ssdi-income",
      "social-security",
      "calworks-income",
      "child-support",
      "unemployment-income",
      "other-income",
      "irregular-income"
    ];

    let grossMonthlyIncome = 0;

    incomeFields.forEach(function (id) {
      grossMonthlyIncome += getNumber(id);
    });

    // Optional take-home income
    const takeHomeInput = getNumber("take-home-income");

    const monthlyNetIncome =
      takeHomeInput > 0 ? takeHomeInput : grossMonthlyIncome;

    const annualGrossIncome = grossMonthlyIncome * 12;

    // Monthly household expenses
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

    let totalMonthlyExpenses = 0;

    expenseFields.forEach(function (id) {
      totalMonthlyExpenses += getNumber(id);
    });

    // Money remaining before housing costs
    const remainingBeforeHousing =
      monthlyNetIncome - totalMonthlyExpenses;

    // Expected housing costs
    const expectedRent = getNumber("monthly-rent");
    const housingUtilities = getNumber("housing-utilities");

    const totalMonthlyHousingCost =
      expectedRent + housingUtilities;

    // General rent estimates
    const grossIncomeRentTarget =
      grossMonthlyIncome * 0.30;

    const netIncomeRentTarget =
      Math.max(0, remainingBeforeHousing) * 0.30;

    const estimatedAffordableRent =
      Math.min(grossIncomeRentTarget, netIncomeRentTarget);

    // Remaining income after housing
    const remainingAfterHousing =
      remainingBeforeHousing - totalMonthlyHousingCost;

    // Move-in costs
    const deposit = getNumber("security-deposit");
    const movingCosts = getNumber("moving-costs");
    const utilityDeposits = getNumber("utility-deposits");
    const firstLastRent = getNumber("first-last-rent");
    const availableSavings = getNumber("available-savings");

    const firstMonthRent =
      expectedRent > 0 ? expectedRent : estimatedAffordableRent;

    const totalMoveInCosts =
      firstMonthRent +
      deposit +
      movingCosts +
      utilityDeposits +
      firstLastRent;

    const moveInFundingGap = Math.max(
      0,
      totalMoveInCosts - availableSavings
    );

    // Affordability classification
    let affordabilityStatus = "";
    let affordabilityExplanation = "";

    if (grossMonthlyIncome === 0) {
      affordabilityStatus = "Additional housing assistance needed";

      affordabilityExplanation =
        "No monthly income was entered. Zero income does not automatically disqualify a household from housing assistance. Supportive housing, rental subsidies, emergency placement, and programs that do not require earned income may be worth exploring.";

    } else if (remainingBeforeHousing <= 0) {
      affordabilityStatus = "Financial assistance likely needed";

      affordabilityExplanation =
        "Your listed expenses use all of your entered take-home income or more. Taking on additional housing costs without assistance could create financial hardship.";

    } else if (
      totalMonthlyHousingCost > 0 &&
      remainingAfterHousing < 0
    ) {
      affordabilityStatus = "Potentially financially risky";

      affordabilityExplanation =
        "The expected rent and housing utilities exceed the money remaining after your listed expenses. A lower rent or rental assistance may be necessary.";

    } else if (
      totalMonthlyHousingCost > 0 &&
      totalMonthlyHousingCost > estimatedAffordableRent
    ) {
      affordabilityStatus = "Potentially financially risky";

      affordabilityExplanation =
        "The expected housing cost is higher than this calculator's estimated rent target. Review your budget and investigate rental assistance before committing.";

    } else if (totalMonthlyHousingCost > 0) {
      affordabilityStatus = "Potentially affordable";

      affordabilityExplanation =
        "The entered housing costs appear to fit within this initial estimate. Actual sustainability will depend on expenses, unexpected costs, utility allowances, and the household's circumstances.";

    } else {
      affordabilityStatus = "Not enough information";

      affordabilityExplanation =
        "Enter an expected rent and estimated housing utilities to evaluate a specific housing option.";
    }

    // Move-in assistance message
    let moveInMessage = "";

    if (moveInFundingGap > 0) {
      moveInMessage =
        "Your estimated move-in costs exceed the funds entered. Security deposit assistance, rental assistance, utility deposits, moving assistance, or charitable grants may help close this gap.";

    } else if (totalMoveInCosts === 0) {
      moveInMessage =
        "Enter estimated move-in costs to calculate whether additional financial assistance may be needed.";

    } else {
      moveInMessage =
        "The funds entered appear sufficient to cover the estimated move-in costs. Remember to account for any additional fees or household setup expenses.";
    }

    // Generate results
    const result = document.getElementById("calculator-results");

    if (!result) return;

    result.innerHTML = `
      <div class="calculator-result-content">

        <h3>Your Housing Affordability Results</h3>

        <h4>Household Overview</h4>

        <p><strong>Adults:</strong> ${adults}</p>
        <p><strong>Children:</strong> ${children}</p>
        <p><strong>Total household members:</strong> ${householdSize}</p>
        <p><strong>Bedrooms needed:</strong> ${bedrooms === 0 ? "Studio" : bedrooms}</p>
        <p><strong>Accessibility needs:</strong> ${accessibilityNeeds}</p>

        <h4>Household Income</h4>

        <p><strong>Estimated monthly gross income:</strong> ${money(grossMonthlyIncome)}</p>
        <p><strong>Estimated annual gross income:</strong> ${money(annualGrossIncome)}</p>
        <p><strong>Monthly income available after taxes:</strong> ${money(monthlyNetIncome)}</p>

        <h4>Monthly Expenses</h4>

        <p><strong>Total listed monthly expenses:</strong> ${money(totalMonthlyExpenses)}</p>
        <p><strong>Money remaining before housing:</strong> ${money(remainingBeforeHousing)}</p>

        <h4>Estimated Housing Affordability</h4>

        <p><strong>Estimated rent target based on gross income:</strong> ${money(grossIncomeRentTarget)}</p>
        <p><strong>Estimated rent target after listed expenses:</strong> ${money(netIncomeRentTarget)}</p>
        <p><strong>Estimated affordable rent:</strong> ${money(estimatedAffordableRent)}</p>
        <p><strong>Expected monthly rent:</strong> ${money(expectedRent)}</p>
        <p><strong>Estimated housing utilities:</strong> ${money(housingUtilities)}</p>
        <p><strong>Total expected monthly housing cost:</strong> ${money(totalMonthlyHousingCost)}</p>
        <p><strong>Estimated remaining money after housing:</strong> ${money(remainingAfterHousing)}</p>

        <h4>Move-In Costs</h4>

        <p><strong>First month's rent estimate:</strong> ${money(firstMonthRent)}</p>
        <p><strong>Security deposit:</strong> ${money(deposit)}</p>
        <p><strong>Moving expenses:</strong> ${money(movingCosts)}</p>
        <p><strong>Utility deposits:</strong> ${money(utilityDeposits)}</p>
        <p><strong>Additional first or last month's rent:</strong> ${money(firstLastRent)}</p>
        <p><strong>Total estimated move-in costs:</strong> ${money(totalMoveInCosts)}</p>
        <p><strong>Funds currently available:</strong> ${money(availableSavings)}</p>
        <p><strong>Potential move-in funding gap:</strong> ${money(moveInFundingGap)}</p>

        <h4>What This May Mean</h4>

        <p><strong>${affordabilityStatus}</strong></p>
        <p>${affordabilityExplanation}</p>

        <h4>Potential Financial Assistance</h4>

        <p>${moveInMessage}</p>

        <h4>Important Information</h4>

        <p>
          These calculations are preliminary estimates, not official
          housing program eligibility determinations. Different
          programs may use different income definitions, deductions,
          household rules, utility allowances, and rent limits.
        </p>

        <p>
          A household with zero income should still be considered
          for appropriate housing pathways and rental assistance.
        </p>

      </div>
    `;

    result.hidden = false;

    result.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});
