
"use strict";

// HOMEWARD AI
// Main JavaScript file
// Version 0.1.0

document.addEventListener("DOMContentLoaded", function () {

  console.log("HOMEWARD AI website initialized.");

  // Automatically update the copyright year
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
