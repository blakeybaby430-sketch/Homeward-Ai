
(function () {
  const container = document.getElementById("exhaustive-pathways");

  if (!container) return;

  const resourceList =
    typeof housingResources !== "undefined" && Array.isArray(housingResources)
      ? housingResources
      : [];

  if (resourceList.length === 0) {
    container.textContent =
      "The housing resource directory could not be loaded. Please refresh the page or check the resource files.";
    return;
  }

  container.innerHTML = `
    <div class="pathway-intro">
      <h3>Explore Every Possible Housing Route</h3>
      <p>
        Tell us a little about your situation. We'll identify relevant
        housing resources, alternative pathways, and practical next steps.
      </p>
    </div>

    <form id="pathway-form">
      <div class="pathway-question">
        <label for="pathway-household">Who needs housing?</label>
        <select id="pathway-household" required>
          <option value="">Choose an answer</option>
          <option value="family">A household with children</option>
          <option value="adult">One or more adults without children</option>
          <option value="survivor">Someone seeking safety from abuse</option>
          <option value="any">Other or multiple situations</option>
        </select>
      </div>

      <div class="pathway-question">
        <label for="pathway-income">What best describes household income?</label>
        <select id="pathway-income" required>
          <option value="">Choose an answer</option>
          <option value="none">No income right now</option>
          <option value="benefits">Public benefits or fixed income</option>
          <option value="employment">Employment or self-employment income</option>
          <option value="irregular">Irregular or changing income</option>
        </select>
      </div>

      <div class="pathway-question">
        <label for="pathway-barrier">What is the biggest housing barrier?</label>
        <select id="pathway-barrier" required>
          <option value="">Choose an answer</option>
          <option value="shelter">No safe place to stay</option>
          <option value="affordable">Cannot find affordable housing</option>
          <option value="deposit">Cannot afford deposits or move-in costs</option>
          <option value="disability">Disability or accessibility needs</option>
          <option value="denial">Denied housing or turned away from programs</option>
          <option value="eviction">Facing eviction or losing current housing</option>
          <option value="utilities">Utility bills or shutoff problems</option>
          <option value="multiple">Several of these problems</option>
        </select>
      </div>

      <button type="submit" class="btn">Find My Housing Pathways</button>
    </form>

    <div id="pathway-results" aria-live="polite"></div>
  `;

  const pathwayForm = document.getElementById("pathway-form");
  const results = document.getElementById("pathway-results");

  const resourceGroups = {
    family: [
      "next-move-family-shelter",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "voa-family-transitional-housing"
    ],
    adult: [
      "sacramento-general-assistance",
      "sacramento-211"
    ],
    survivor: [
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center"
    ],
    noIncome: [
      "sacramento-general-assistance",
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "sacramento-211"
    ],
    benefits: [
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "united-way-housing-navigation"
    ],
    employment: [
      "shra-waitlists",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],
    irregular: [
      "shra-waitlists",
      "cada-affordable-housing",
      "sacramento-211"
    ],
    shelter: [
      "next-move-family-shelter",
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center"
    ],
    affordable: [
      "shra-waitlists",
      "shelter-plus-care",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],
    deposit: [
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "shelter-inc-deposit-assistance",
      "sacramento-family-justice-center"
    ],
    disability: [
      "shelter-plus-care",
      "ril-accessible-housing",
      "sacramento-211"
    ],
    denial: [
      "renters-helpline",
      "legal-services-northern-california",
      "unlawful-detainer-advisory-clinic"
    ],
    eviction: [
      "renters-helpline",
      "legal-services-northern-california",
      "unlawful-detainer-advisory-clinic"
    ],
    utilities: [
      "community-resource-project-heap",
      "salvation-army-utility-rental",
      "calworks-housing-support"
    ]
  };

  const additionalPathways = [
    {
      id: "coordinated-entry",
      title: "Coordinated Entry and housing assessment",
      description:
        "Ask the local Continuum of Care or designated access point about assessment, prioritization, referrals, and available housing pathways. Ask whether your household needs a new assessment or an update."
    },
    {
      id: "direct-applications",
      title: "Apply directly to affordable housing providers",
      description:
        "Do not rely only on a general housing waitlist. Ask individual affordable housing properties about their own applications, eligibility rules, accessible units, and upcoming openings."
    },
    {
      id: "prevention",
      title: "Homelessness prevention and housing stabilization",
      description:
        "Ask about prevention funds, rental arrears assistance, utility assistance, and short-term help that could keep a household housed. Funding and eligibility vary."
    },
    {
      id: "landlord",
      title: "Alternative landlord and move-in arrangements",
      description:
        "Ask about properties with flexible screening, nonprofit landlord partnerships, deposit assistance, rental guarantees, or other lawful move-in support. Never misrepresent income or rental history."
    },
    {
      id: "appeals",
      title: "Denial reviews, grievances, and escalation",
      description:
        "Request the reason for a denial in writing. Ask about reconsideration, appeal, grievance, reasonable accommodation, or supervisor review when applicable. Deadlines and rights depend on the program and situation."
    },
    {
      id: "disability",
      title: "Disability-related housing access",
      description:
        "Ask about accessible units, reasonable accommodations, disability-related preferences, and supportive housing options. A disability does not automatically guarantee a particular placement."
    }
  ];

  function addUnique(set, items) {
    items.forEach(function (id) {
      set.add(id);
    });
  }

  function makeElement(tag, className, content) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (content !== undefined) {
      element.textContent = content;
    }

    return element;
  }

  function renderResource(resource) {
    const card = makeElement("article", "resource-card");
    card.appendChild(makeElement("h4", "", resource.name));

    if (resource.category) {
      card.appendChild(makeElement("p", "resource-category", resource.category));
    }

    if (resource.description) {
      card.appendChild(makeElement("p", "", resource.description));
    }

    if (resource.whoItMayHelp) {
      card.appendChild(
        makeElement("p", "", "Who it may help: " + resource.whoItMayHelp)
      );
    }

    if (resource.howToAccess) {
      card.appendChild(
        makeElement("p", "", "How to access: " + resource.howToAccess)
      );
    }

    if (resource.phone) {
      card.appendChild(makeElement("p", "", "Contact: " + resource.phone));
    }

    if (resource.status) {
      card.appendChild(
        makeElement("p", "resource-verified", "Listed status: " + resource.status)
      );
    }

    if (resource.availabilityNote) {
      card.appendChild(makeElement("p", "", resource.availabilityNote));
    }

    if (resource.applicationUrl) {
      const applicationLink = makeElement("a", "", "Application or access link");
      applicationLink.href = resource.applicationUrl;
      applicationLink.target = "_blank";
      applicationLink.rel = "noopener noreferrer";
      card.appendChild(applicationLink);
    }

    if (resource.sourceUrl) {
      const sourceLink = makeElement("a", "", "View source");
      sourceLink.href = resource.sourceUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      card.appendChild(sourceLink);
    }

    return card;
  }

  function renderPathway(pathway) {
    const card = makeElement("article", "pathway-card");
    card.appendChild(makeElement("h4", "", pathway.title));
    card.appendChild(makeElement("p", "", pathway.description));
    return card;
  }

  pathwayForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const household = document.getElementById("pathway-household").value;
    const income = document.getElementById("pathway-income").value;
    const barrier = document.getElementById("pathway-barrier").value;

    if (!household || !income || !barrier) {
      results.textContent = "Please answer all three questions.";
      return;
    }

    const selectedResources = new Set(["sacramento-211"]);

    if (household === "family") {
      addUnique(selectedResources, resourceGroups.family);
    }

    if (household === "adult") {
      addUnique(selectedResources, resourceGroups.adult);
    }

    if (household === "survivor") {
      addUnique(selectedResources, resourceGroups.survivor);
    }

    if (income === "none") {
      addUnique(selectedResources, resourceGroups.noIncome);
    } else {
      addUnique(selectedResources, resourceGroups[income]);
    }

    if (resourceGroups[barrier]) {
      addUnique(selectedResources, resourceGroups[barrier]);
    }

    if (barrier === "multiple") {
      addUnique(selectedResources, [
        ...resourceGroups.shelter,
        ...resourceGroups.deposit,
        ...resourceGroups.affordable,
        ...resourceGroups.utilities
      ]);
    }

    const matchedResources = resourceList.filter(function (resource) {
      return selectedResources.has(resource.id);
    });

    const selectedPathways = additionalPathways.filter(function (pathway) {
      if (pathway.id === "coordinated-entry") return true;
      if (pathway.id === "direct-applications") return true;
      if (pathway.id === "prevention") {
        return ["shelter", "deposit", "utilities", "eviction", "multiple"].includes(barrier);
      }
      if (pathway.id === "landlord") {
        return ["affordable", "deposit", "denial", "multiple"].includes(barrier);
      }
      if (pathway.id === "appeals") {
        return ["denial", "eviction"].includes(barrier);
      }
      if (pathway.id === "disability") {
        return barrier === "disability";
      }
      return false;
    });

    results.replaceChildren();

    results.appendChild(
      makeElement("h3", "", "Your Potential Housing Pathways")
    );

    results.appendChild(
      makeElement(
        "p",
        "",
        "These are possible routes based on your answers. They are starting points for follow-up, not confirmed openings or eligibility decisions."
      )
    );

    results.appendChild(
      makeElement("h4", "", matchedResources.length + " matching resource listings")
    );

    if (matchedResources.length) {
      matchedResources.forEach(function (resource) {
        results.appendChild(renderResource(resource));
      });
    } else {
      results.appendChild(
        makeElement(
          "p",
          "",
          "No matching local listings were found in the current directory. Contact 211 and ask about additional options."
        )
      );
    }

    results.appendChild(
      makeElement("h4", "", "Additional routes to investigate")
    );

    selectedPathways.forEach(function (pathway) {
      results.appendChild(renderPathway(pathway));
    });

    const reminders = makeElement("div", "notice");
    reminders.appendChild(makeElement("h4", "", "Important next steps"));
    reminders.appendChild(
      makeElement(
        "p",
        "",
        "Ask each provider about current openings, funding, eligibility, required documents, application deadlines, and whether a referral is required."
      )
    );
    reminders.appendChild(
      makeElement(
        "p",
        "",
        "If you are denied or turned away, request the reason in writing and ask what review or grievance process applies."
      )
    );
    reminders.appendChild(
      makeElement(
        "p",
        "",
        "A resource listing does not confirm that assistance is currently available. Verify directly with the provider."
      )
    );

    results.appendChild(reminders);
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
