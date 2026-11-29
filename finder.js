
document.addEventListener("DOMContentLoaded", function () {
  const resources = typeof housingResources !== "undefined"
    ? housingResources
    : [];

  const finder = document.getElementById("housing-finder");
  const controls = finder?.querySelector(".finder-controls");
  const searchInput = document.getElementById("resource-search");
  const categoryFilter = document.getElementById("resource-category");
  const resultsContainer = document.getElementById("resource-results");
  const countDisplay = document.getElementById("resource-count");

  if (!finder || !controls || !searchInput || !categoryFilter ||
      !resultsContainer || !countDisplay) {
    console.error("HOMEWARD AI: Housing finder elements could not be found.");
    return;
  }

  if (!resources.length) {
    resultsContainer.textContent = "Housing resources could not be loaded. Please check resources.js.";
    countDisplay.textContent = "0 resources found";
    return;
  }

  // --------------------------------------------------
  // AUDIENCE FILTERS
  // --------------------------------------------------

  const audienceGroups = {
    families: [
      "sacramento-211",
      "shra-waitlists",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "next-move-family-shelter",
      "cada-affordable-housing",
      "shra-affordable-rentals",
      "voa-family-transitional-housing",
      "shelter-inc-deposit-assistance",
      "united-way-housing-navigation",
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center"
    ],

    disability: [
      "sacramento-211",
      "shelter-plus-care",
      "ril-accessible-housing"
    ],

    noIncome: [
      "sacramento-general-assistance",
      "sacramento-211",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "community-resource-project-heap",
      "salvation-army-utility-rental",
      "shelter-inc-deposit-assistance"
    ],

    survivors: [
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center",
      "sacramento-211"
    ]
  };

  // --------------------------------------------------
  // TYPE OF HELP FILTERS
  // --------------------------------------------------

  const needGroups = {
    emergency: [
      "sacramento-211",
      "next-move-family-shelter",
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center",
      "voa-family-transitional-housing"
    ],

    permanent: [
      "shra-waitlists",
      "shelter-plus-care",
      "cada-affordable-housing",
      "shra-affordable-rentals",
      "shelter-inc-deposit-assistance",
      "united-way-housing-navigation",
      "voa-family-transitional-housing",
      "weave-safehouse",
      "my-sisters-house"
    ],

    moveIn: [
      "sacramento-211",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "shelter-inc-deposit-assistance",
      "united-way-housing-navigation",
      "sacramento-family-justice-center",
      "salvation-army-utility-rental"
    ],

    utilities: [
      "sacramento-211",
      "calworks-housing-support",
      "community-resource-project-heap",
      "salvation-army-utility-rental",
      "sacramento-family-justice-center"
    ],

    transportation: [
      "sacramento-211"
    ],

    tenant: [
      "sacramento-211",
      "renters-helpline",
      "legal-services-northern-california",
      "unlawful-detainer-advisory-clinic"
    ]
  };

  // --------------------------------------------------
  // CREATE AUDIENCE DROPDOWN
  // --------------------------------------------------

  const audienceWrapper = document.createElement("div");
  audienceWrapper.className = "finder-filter";

  const audienceLabel = document.createElement("label");
  audienceLabel.htmlFor = "resource-audience";
  audienceLabel.textContent = "Who are these resources for?";

  const audienceSelect = document.createElement("select");
  audienceSelect.id = "resource-audience";

  const audienceOptions = [
    { value: "all", label: "All households and needs" },
    { value: "families", label: "Families with children" },
    { value: "disability", label: "Disability & accessible housing" },
    { value: "noIncome", label: "No-income financial support" },
    {
      value: "survivors",
      label: "Survivors of domestic violence or abuse"
    }
  ];

  audienceOptions.forEach(function (option) {
    const item = document.createElement("option");
    item.value = option.value;
    item.textContent = option.label;
    audienceSelect.appendChild(item);
  });

  audienceWrapper.appendChild(audienceLabel);
  audienceWrapper.appendChild(audienceSelect);
  controls.appendChild(audienceWrapper);

  // --------------------------------------------------
  // CREATE TYPE OF HELP DROPDOWN
  // --------------------------------------------------

  const needWrapper = document.createElement("div");
  needWrapper.className = "finder-filter";

  const needLabel = document.createElement("label");
  needLabel.htmlFor = "resource-need";
  needLabel.textContent = "What kind of help do you need?";

  const needSelect = document.createElement("select");
  needSelect.id = "resource-need";

  const needOptions = [
    { value: "all", label: "All types of help" },
    { value: "emergency", label: "Emergency shelter" },
    { value: "permanent", label: "Permanent & subsidized housing" },
    { value: "moveIn", label: "Move-in costs & rental assistance" },
    { value: "utilities", label: "Utility assistance" },
    { value: "transportation", label: "Transportation referrals" },
    { value: "tenant", label: "Tenant rights & housing stability" }
  ];

  needOptions.forEach(function (option) {
    const item = document.createElement("option");
    item.value = option.value;
    item.textContent = option.label;
    needSelect.appendChild(item);
  });

  needWrapper.appendChild(needLabel);
  needWrapper.appendChild(needSelect);
  controls.appendChild(needWrapper);

  // --------------------------------------------------
  // POPULATE CATEGORY DROPDOWN
  // --------------------------------------------------

  const categories = [
    ...new Set(resources.map(resource => resource.category).filter(Boolean))
  ].sort();

  categoryFilter.replaceChildren();

  const allCategories = document.createElement("option");
  allCategories.value = "all";
  allCategories.textContent = "All categories";
  categoryFilter.appendChild(allCategories);

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  // --------------------------------------------------
  // FORMAT VERIFICATION INFORMATION
  // --------------------------------------------------

  function createVerificationSection(resource) {
    const section = document.createElement("div");
    section.className = "resource-verification";

    const heading = document.createElement("h4");
    heading.textContent = "Information verification";
    section.appendChild(heading);

    const rawStatus = resource.verificationStatus;

    const statusItems = Array.isArray(rawStatus)
      ? rawStatus
      : typeof rawStatus === "string"
        ? rawStatus.split(";")
        : [];

    if (!statusItems.length) {
      const message = document.createElement("p");
      message.textContent =
        "Verification status has not yet been recorded.";
      section.appendChild(message);
    } else {
      const list = document.createElement("ul");

      statusItems.forEach(function (item) {
        const status = String(item).trim();

        if (!status) return;

        const normalized = status.toLowerCase();
        let readableStatus = status
          .replace(/[-_]/g, " ")
          .replace(/\s+/g, " ")
          .trim();

        if (normalized.includes("official-source-reviewed")) {
          readableStatus =
            "Published information reviewed against an official source.";
        } else if (
          normalized.includes("live availability not verified") ||
          normalized.includes("availability not verified")
        ) {
          readableStatus =
            "Live openings, waitlists, and current intake have not been confirmed.";
        } else if (
          normalized.includes("live availability verified") ||
          normalized.includes("availability confirmed")
        ) {
          readableStatus =
            "Live availability was checked. Contact the provider to confirm it has not changed.";
        }

        const listItem = document.createElement("li");
        listItem.textContent = readableStatus;
        list.appendChild(listItem);
      });

      section.appendChild(list);
    }

    const reminder = document.createElement("p");
    reminder.className = "verification-reminder";
    reminder.textContent =
      "Program openings, eligibility, and intake procedures can change. Contact the provider before relying on this information.";
    section.appendChild(reminder);

    if (resource.lastVerified) {
      const date = document.createElement("p");
      date.className = "resource-verified";
      date.textContent =
        "Last reviewed: " + resource.lastVerified;
      section.appendChild(date);
    }

    return section;
  }

  // --------------------------------------------------
  // CREATE RESOURCE CARDS
  // --------------------------------------------------

  function createResourceCard(resource) {
    const card = document.createElement("article");
    card.className = "resource-card";

    const title = document.createElement("h3");
    title.textContent = resource.name || "Housing resource";
    card.appendChild(title);

    if (resource.category || resource.area) {
      const details = document.createElement("p");
      details.className = "resource-meta";
      details.textContent = [
        resource.category,
        resource.area
      ].filter(Boolean).join(" • ");
      card.appendChild(details);
    }

    const fields = [
      ["description", "About this resource"],
      ["whoItMayHelp", "Who it may help"],
      ["howToAccess", "How to access"],
      ["status", "Access status"],
      ["availabilityNote", "Availability information"],
      ["phone", "Phone"]
    ];

    fields.forEach(function ([field, label]) {
      if (!resource[field]) return;

      const paragraph = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = label + ": ";

      paragraph.appendChild(strong);
      paragraph.appendChild(
        document.createTextNode(resource[field])
      );

      card.appendChild(paragraph);
    });

    // Display verification information on every resource card.
    card.appendChild(createVerificationSection(resource));

    const links = document.createElement("div");
    links.className = "resource-links";

    if (resource.applicationUrl) {
      const applicationLink = document.createElement("a");
      applicationLink.href = resource.applicationUrl;
      applicationLink.textContent = "Application or access information";
      applicationLink.target = "_blank";
      applicationLink.rel = "noopener noreferrer";
      links.appendChild(applicationLink);
    }

    if (resource.sourceUrl) {
      const sourceLink = document.createElement("a");
      sourceLink.href = resource.sourceUrl;
      sourceLink.textContent = resource.sourceName
        ? "Source: " + resource.sourceName
        : "Visit source website";
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      links.appendChild(sourceLink);
    }

    if (links.children.length) {
      card.appendChild(links);
    }

    return card;
  }

  // --------------------------------------------------
  // FILTER AND DISPLAY RESOURCES
  // --------------------------------------------------

  function displayResources() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedAudience = audienceSelect.value;
    const selectedNeed = needSelect.value;

    const filteredResources = resources.filter(function (resource) {
      const searchableText = [
        resource.name,
        resource.category,
        resource.area,
        resource.description,
        resource.whoItMayHelp,
        resource.howToAccess,
        resource.status,
        resource.availabilityNote,
        resource.phone
      ].filter(Boolean).join(" ").toLowerCase();

      const matchesSearch = !searchTerm ||
        searchableText.includes(searchTerm);

      const matchesCategory = selectedCategory === "all" ||
        resource.category === selectedCategory;

      const matchesAudience = selectedAudience === "all" ||
        audienceGroups[selectedAudience]?.includes(resource.id);

      const matchesNeed = selectedNeed === "all" ||
        needGroups[selectedNeed]?.includes(resource.id);

      return matchesSearch &&
        matchesCategory &&
        matchesAudience &&
        matchesNeed;
    });

    resultsContainer.replaceChildren();

    countDisplay.textContent =
      filteredResources.length +
      (filteredResources.length === 1
        ? " resource found"
        : " resources found");

    if (!filteredResources.length) {
      const message = document.createElement("p");
      message.textContent =
        "No matching resources found. Try changing your search or filters.";
      resultsContainer.appendChild(message);
      return;
    }

    filteredResources.forEach(function (resource) {
      resultsContainer.appendChild(createResourceCard(resource));
    });
  }

  // --------------------------------------------------
  // CONNECT ALL FILTERS
  // --------------------------------------------------

  searchInput.addEventListener("input", displayResources);
  categoryFilter.addEventListener("change", displayResources);
  audienceSelect.addEventListener("change", displayResources);
  needSelect.addEventListener("change", displayResources);

  // Show all resources when the page first loads.
  displayResources();

  console.log("HOMEWARD AI housing finder loaded successfully.");
});
