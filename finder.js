
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const finder = document.getElementById("housing-finder");

  if (!finder) return;

  const searchInput = document.getElementById("resource-search");
  const categoryFilter = document.getElementById("resource-category");
  const resultsContainer = document.getElementById("resource-results");
  const countElement = document.getElementById("resource-count");

  function createResourceCard(resource) {
    const card = document.createElement("article");
    card.className = "resource-card";

    const title = document.createElement("h3");
    title.textContent = resource.name;

    const category = document.createElement("p");
    category.className = "resource-category";
    category.textContent = resource.category;

    const description = document.createElement("p");
    description.textContent = resource.description;

    const who = document.createElement("p");
    who.innerHTML = "<strong>Who it may help:</strong> ";
    who.append(document.createTextNode(resource.whoItMayHelp));

    const access = document.createElement("p");
    access.innerHTML = "<strong>How to access:</strong> ";
    access.append(document.createTextNode(resource.howToAccess));

    const status = document.createElement("p");
    status.innerHTML = "<strong>Access status:</strong> ";
    status.append(document.createTextNode(resource.status));

    const note = document.createElement("p");
    note.innerHTML = "<strong>Important:</strong> ";
    note.append(document.createTextNode(resource.availabilityNote));

    const phone = document.createElement("p");
    phone.innerHTML = "<strong>Phone:</strong> ";
    phone.append(document.createTextNode(resource.phone || "Not listed"));

    const verified = document.createElement("p");
    verified.className = "resource-verified";
    verified.textContent =
      "Information last reviewed: " + resource.lastVerified;

    const link = document.createElement("a");
    link.href = resource.applicationUrl;
    link.textContent = "Visit resource website";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const source = document.createElement("a");
    source.href = resource.sourceUrl;
    source.textContent = "View information source";
    source.target = "_blank";
    source.rel = "noopener noreferrer";

    card.append(
      title,
      category,
      description,
      who,
      access,
      status,
      note,
      phone,
      verified,
      link,
      document.createTextNode(" | "),
      source
    );

    return card;
  }

  function displayResources() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredResources = housingResources.filter(function (resource) {
      const searchableText = [
        resource.name,
        resource.category,
        resource.area,
        resource.description,
        resource.whoItMayHelp,
        resource.howToAccess
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "all" ||
        resource.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    resultsContainer.replaceChildren();

    countElement.textContent =
      filteredResources.length +
      (filteredResources.length === 1 ? " resource found" : " resources found");

    if (filteredResources.length === 0) {
      const message = document.createElement("p");
      message.textContent =
        "No matching resources found. Try a different search or category.";
      resultsContainer.append(message);
      return;
    }

    filteredResources.forEach(function (resource) {
      resultsContainer.append(createResourceCard(resource));
    });
  }

  const categories = [...new Set(
    housingResources.map(function (resource) {
      return resource.category;
    })
  )];

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });

  searchInput.addEventListener("input", displayResources);
  categoryFilter.addEventListener("change", displayResources);

  displayResources();
});
