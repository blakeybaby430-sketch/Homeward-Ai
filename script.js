
"use strict";

// HOMEWARD AI
// Main JavaScript file
// Version 0.2.0

document.addEventListener("DOMContentLoaded", function () {

  console.log("HOMEWARD AI website initialized.");

  // Automatically update the copyright year
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // HOUSING AFFORDABILITY CALCULATOR

  const calculator = document.getElementById("affordability-calculator");

  if (calculator) {
    calculator.addEventListener("submit", function (event) {
      event.preventDefault();

      const income = Number(document.getElementById("monthly-income").value) || 0;
      const benefits = Number(document.getElementById("monthly-benefits").value) || 0;
      const expenses = Number(document.getElementById("monthly-expenses").value) || 0;
      const householdSize = Number(document.getElementById("household-size").value) || 1;

      const totalIncome = income + benefits;
      const remainingMoney = totalIncome - expenses;

      // Conservative estimate: up to 30% of monthly income for rent.
      const estimatedRent = Math.max(0, totalIncome * 0.30);

      const result = document.getElementById("calculator-result");

      if (!result) return;

      const money = function (amount) {
        return amount.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0
        });
      };

      let message = "";

      if (totalIncome === 0) {
        message = "You entered no monthly income. That does NOT automatically mean you are ineligible for housing. Some programs serve households with zero income or provide additional support.";
      } else if (remainingMoney <= 0) {
        message = "Your listed expenses use all of your monthly income or more. A housing plan may need rental assistance, additional benefits, or expense support.";
      } else {
        message = "This is a starting estimate, not a program eligibility decision. Actual affordable rent depends on utilities, household needs, program rules, and available assistance.";
      }

      result.innerHTML = `
        <h3>Your Housing Affordability Estimate</h3>
        <p><strong>Household size:</strong> ${householdSize}</p>
        <p><strong>Total monthly income:</strong> ${money(totalIncome)}</p>
        <p><strong>Monthly expenses:</strong> ${money(expenses)}</p>
        <p><strong>Money remaining:</strong> ${money(remainingMoney)}</p>
        <p><strong>Estimated rent target:</strong> ${money(estimatedRent)}</p>
        <p>${message}</p>
        <p><small>This estimate does not determine eligibility for any housing program. Program income limits and calculations vary.</small></p>
      `;

      result.hidden = false;
    });
  }

});
