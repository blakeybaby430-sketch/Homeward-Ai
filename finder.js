
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const finder = document.getElementById("housing-finder");

  if (!finder || typeof housingResources === "undefined") return;

  const searchInput = document.getElementById("resource-search");
  const categoryFilter = document.getElementById("resource-category");
  const resultsContainer = document.getElementById("resource-results");
  const countElement = document.getElementById("resource-count");

  if (!searchInput || !categoryFilter || !resultsContainer || !countElement) {
    return;
  }

  const audienceGroups = {
    families: [
      "sacramento-211",
      "shra-waitlists",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "next-move-family-shelter",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],
    disability: [
      "sacramento-211",
      "shelter-plus-care",
      "ril-accessible-housing"
    ],
    noIncome: [
      "sacramento-general-assistance"
    ]
  };

  const needGroups = {
    emergency: [
      "sacramento-211",
      "next-move-family-shelter"
    ],
    permanent: [
      "shra-waitlists",
      "shelter-plus-care",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],
    moveIn: [
      "sacramento-211",
      "calworks-homeless-assistance",
      "calworks-housing-support"
    ],
    utilities: [
      "sacramento-211",
      "calworks-housing-support"
    ],
    transportation: [
      "sacramento-211"
    ],
    tenant: [
      "sacramento-211",
      "renters-helpline"
    ]
  };

  function createFilter(labelText, id, options) {
    const wrapper = document.createElement("div");

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;

    const select = document.createElement("select");
    select.id = id;

    options.forEach(function (item) {
      const option = document.createElement("option");
      option.value = item[0];
      option.textContent = item[1];
      select.append(option);
    });

    wrapper.append(label, select);
    return { wrapper: wrapper, select: select };
  }

  const audienceFilter = createFilter(
    "Who are you looking for help for?",
    "resource-audience",
    [
      ["all", "All households and needs"],
      ["families", "Families with children"],
      ["disability", "Disability & accessible housing"],
      ["noIncome", "No-income financial support"]
    ]
  );

  categoryFilter.parentElement.insertAdjacentElement(
    "afterend",
    audienceFilter.wrapper
  );

  const needFilter = createFilter(
    "What kind of help do you need?",
    "resource-need",
    [
      ["all", "All types of help"],
      ["emergency", "Emergency shelter"],
      ["permanent", "Permanent & subsidized housing"],
      ["moveIn", "Move-in costs & rental assistance"],
      ["utilities", "Utility assistance"],
      ["transportation", "Transportation referrals"],
      ["tenant", "Tenant rights & housing stability"]
    ]
  );

  audienceFilter.wrapper.insertAdjacentElement(
    "afterend",
    needFilter.wrapper
  );

  function createTextElement(tag, label, value) {
    const element = document.createElement(tag);

    if (label) {
      const strong = document.createElement("strong");
      strong.textContent = label + " ";
      element.append(strong);
    }

    element.append(
      document.createTextNode(value || "Not provided")
    );

    return element;
  }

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

    const who = createTextElement(
      "p",
      "Who it may help:",
      resource.whoItMayHelp
    );

    const access = createTextElement(
      "p",
      "How to access:",
      resource.howToAccess
    );

    const status = createTextElement(
      "p",
      "Access status:",
      resource.status
    );

    const note = createTextElement(
      "p",
      "Important:",
      resource.availabilityNote
    );

    const phone = createTextElement(
      "p",
      "Phone:",
      resource.phone || "Not listed"
    );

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
    const selectedAudience = audienceFilter.select.value;
    const selectedNeed = needFilter.select.value;

    const filteredResources = housingResources.filter(function (resource) {
      const searchableText = [
        resource.name,
        resource.category,
        resource.area,
        resource.description,
        resource.whoItMayHelp,
        resource.howToAccess,
        resource.status
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "all" ||
        resource.category === selectedCategory;

      const matchesAudience =
        selectedAudience === "all" ||
        audienceGroups[selectedAudience].includes(resource.id);

      const matchesNeed =
        selectedNeed === "all" ||
        needGroups[selectedNeed].includes(resource.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAudience &&
        matchesNeed
      );
    });

    resultsContainer.replaceChildren();

    countElement.textContent =
      filteredResources.length +
      (filteredResources.length === 1
        ? " resource found"
        : " resources found");

    if (filteredResources.length === 0) {
      const message = document.createElement("p");
      message.textContent =
        "No matching resources found. Try changing your search or filters.";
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
  audienceFilter.select.addEventListener("change", displayResources);
  needFilter.select.addEventListener("change", displayResources);

  displayResources();
});
