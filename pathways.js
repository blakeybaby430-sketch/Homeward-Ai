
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
        Tell us about your household, income, current housing situation,
        and biggest barrier. We'll identify relevant housing resources,
        alternative pathways, and practical next steps.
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
        <label for="pathway-housing">
          What best describes your current housing situation?
        </label>
        <select id="pathway-housing" required>
          <option value="">Choose an answer</option>
          <option value="homeless">
            I have no place of my own right now (shelter, car, outdoors, etc.)
          </option>
          <option value="temporary">
            I'm temporarily staying with someone or in a hotel or motel
          </option>
          <option value="at-risk">
            I have housing now but may lose it soon
          </option>
          <option value="unaffordable">
            I have housing, but it is unaffordable or unsuitable
          </option>
          <option value="unsafe">
            I need to leave an unsafe living situation
          </option>
          <option value="other">
            Another situation or I'm not sure
          </option>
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
      "sacramento-211",
      "shra-waitlists",
      "shra-public-housing",
      "shra-project-based-vouchers"
    ],

    benefits: [
      "united-way-housing-navigation",
      "shra-waitlists",
      "shra-public-housing",
      "shra-project-based-vouchers"
    ],

    employment: [
      "shra-waitlists",
      "shra-public-housing",
      "shra-project-based-vouchers",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],

    irregular: [
      "shra-waitlists",
      "shra-public-housing",
      "shra-project-based-vouchers",
      "cada-affordable-housing",
      "sacramento-211"
    ],

    shelter: [
      "next-move-family-shelter",
      "weave-safehouse",
      "my-sisters-house",
      "sacramento-family-justice-center",
      "sacramento-coordinated-access"
    ],

    affordable: [
      "shra-waitlists",
      "shra-public-housing",
      "shra-project-based-vouchers",
      "shelter-plus-care",
      "cada-affordable-housing",
      "shra-affordable-rentals"
    ],

    deposit: [
      "calworks-homeless-assistance",
      "calworks-housing-support",
      "shelter-inc-deposit-assistance",
      "united-way-housing-navigation",
      "salvation-army-utility-rental"
    ],

    disability: [
      "shelter-plus-care",
      "ril-accessible-housing",
      "shra-public-housing",
      "shra-project-based-vouchers",
      "sacramento-coordinated-access"
    ],

    denial: [
      "legal-services-northern-california",
      "unlawful-detainer-advisory-clinic",
      "renters-helpline"
    ],

    eviction: [
      "legal-services-northern-california",
      "unlawful-detainer-advisory-clinic",
      "sacramento-211",
      "calworks-homeless-assistance",
      "calworks-housing-support"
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
      card.appendChild(
        makeElement("p", "resource-category", resource.category)
      );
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
      card.appendChild(
        makeElement("p", "", "Contact: " + resource.phone)
      );
    }

    if (resource.status) {
      card.appendChild(
        makeElement("p", "resource-verified", "Listed status: " + resource.status)
      );
    }

    if (resource.availabilityNote) {
      card.appendChild(
        makeElement("p", "", resource.availabilityNote)
      );
    }

    if (resource.applicationUrl) {
      const applicationLink = makeElement(
        "a",
        "",
        "Application or access link"
      );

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

  function addScore(scores, id, points) {
    scores[id] = (scores[id] || 0) + points;
  }

  function addGroupScores(scores, ids, points) {
    ids.forEach(function (id) {
      addScore(scores, id, points);
    });
  }

  pathwayForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const household =
      document.getElementById("pathway-household").value;

    const income =
      document.getElementById("pathway-income").value;

    const housing =
      document.getElementById("pathway-housing").value;

    const barrier =
      document.getElementById("pathway-barrier").value;

    if (!household || !income || !housing || !barrier) {
      results.textContent = "Please answer all four questions.";
      return;
    }

    const scores = Object.create(null);

    // Every household receives a starting point for general navigation.
    addScore(scores, "sacramento-211", 1);

    // HOUSEHOLD COMPOSITION

    if (household === "family") {
      addGroupScores(scores, resourceGroups.family, 5);
    }

    if (household === "adult") {
      addGroupScores(scores, resourceGroups.adult, 4);
    }

    if (household === "survivor") {
      addGroupScores(scores, resourceGroups.survivor, 10);
    }

    if (household === "any") {
      addScore(scores, "sacramento-coordinated-access", 3);
      addScore(scores, "shra-waitlists", 2);
    }

    // INCOME CIRCUMSTANCES

    if (income === "none") {
      addGroupScores(scores, resourceGroups.noIncome, 4);
      addScore(scores, "sacramento-general-assistance", 3);

      if (household === "family") {
        addScore(scores, "calworks-homeless-assistance", 3);
        addScore(scores, "calworks-housing-support", 3);
      }
    }

    if (income === "benefits") {
      addGroupScores(scores, resourceGroups.benefits, 4);

      if (household === "family") {
        addScore(scores, "calworks-homeless-assistance", 2);
        addScore(scores, "calworks-housing-support", 2);
      }
    }

    if (income === "employment") {
      addGroupScores(scores, resourceGroups.employment, 4);
    }

    if (income === "irregular") {
      addGroupScores(scores, resourceGroups.irregular, 4);
    }

    // CURRENT HOUSING SITUATION

    if (housing === "homeless") {
      addScore(scores, "sacramento-coordinated-access", 10);
      addScore(scores, "sacramento-211", 5);
      addScore(scores, "shra-public-housing", 3);
      addScore(scores, "shra-project-based-vouchers", 3);
      addScore(scores, "shelter-plus-care", 2);

      if (household === "family") {
        addScore(scores, "next-move-family-shelter", 8);
        addScore(scores, "calworks-homeless-assistance", 3);
        addScore(scores, "calworks-housing-support", 3);
      }
    }

    if (housing === "temporary") {
      addScore(scores, "sacramento-coordinated-access", 8);
      addScore(scores, "sacramento-211", 5);
      addScore(scores, "shra-public-housing", 3);
      addScore(scores, "shra-project-based-vouchers", 3);

      if (household === "family") {
        addScore(scores, "next-move-family-shelter", 5);
      }
    }

    if (housing === "at-risk") {
      addScore(scores, "shelter-inc-deposit-assistance", 5);
      addScore(scores, "sacramento-211", 4);
      addScore(scores, "legal-services-northern-california", 4);
      addScore(scores, "renters-helpline", 2);
      addScore(scores, "salvation-army-utility-rental", 3);

      if (household === "family") {
        addScore(scores, "calworks-homeless-assistance", 3);
        addScore(scores, "calworks-housing-support", 3);
      }
    }

    if (housing === "unaffordable") {
      addScore(scores, "shra-waitlists", 7);
      addScore(scores, "shra-public-housing", 7);
      addScore(scores, "shra-project-based-vouchers", 7);
      addScore(scores, "cada-affordable-housing", 6);
      addScore(scores, "shra-affordable-rentals", 6);
      addScore(scores, "shelter-plus-care", 3);
    }

    if (housing === "unsafe") {
      addScore(scores, "weave-safehouse", 12);
      addScore(scores, "my-sisters-house", 12);
      addScore(scores, "sacramento-family-justice-center", 12);
      addScore(scores, "sacramento-211", 3);
    }

    if (housing === "other") {
      addScore(scores, "sacramento-211", 3);
      addScore(scores, "sacramento-coordinated-access", 2);
    }

    // BIGGEST HOUSING BARRIER

    if (barrier === "shelter") {
      addScore(scores, "sacramento-coordinated-access", 8);
      addScore(scores, "sacramento-211", 5);

      if (household === "family") {
        addScore(scores, "next-move-family-shelter", 8);
      }

      if (household === "survivor" || housing === "unsafe") {
        addScore(scores, "weave-safehouse", 8);
        addScore(scores, "my-sisters-house", 8);
        addScore(scores, "sacramento-family-justice-center", 8);
      }
    }

    if (barrier === "affordable") {
      addGroupScores(scores, resourceGroups.affordable, 7);
    }

    if (barrier === "deposit") {
      addGroupScores(scores, resourceGroups.deposit, 7);
    }

    if (barrier === "disability") {
      addGroupScores(scores, resourceGroups.disability, 8);
      addScore(scores, "sacramento-coordinated-access", 3);
    }

    if (barrier === "denial") {
      addScore(scores, "legal-services-northern-california", 9);
      addScore(scores, "unlawful-detainer-advisory-clinic", 5);
      addScore(scores, "renters-helpline", 2);
      addScore(scores, "sacramento-211", 2);
    }

    if (barrier === "eviction") {
      addScore(scores, "legal-services-northern-california", 9);
      addScore(scores, "unlawful-detainer-advisory-clinic", 7);
      addScore(scores, "sacramento-211", 4);
      addScore(scores, "shelter-inc-deposit-assistance", 3);

      if (household === "family") {
        addScore(scores, "calworks-homeless-assistance", 3);
        addScore(scores, "calworks-housing-support", 3);
      }
    }

    if (barrier === "utilities") {
      addScore(scores, "community-resource-project-heap", 9);
      addScore(scores, "salvation-army-utility-rental", 7);

      if (household === "family") {
        addScore(scores, "calworks-housing-support", 3);
      }
    }

    if (barrier === "multiple") {
      addGroupScores(scores, resourceGroups.shelter, 3);
      addGroupScores(scores, resourceGroups.deposit, 3);
      addGroupScores(scores, resourceGroups.affordable, 3);
      addGroupScores(scores, resourceGroups.utilities, 3);
      addGroupScores(scores, resourceGroups.disability, 2);
      addScore(scores, "sacramento-coordinated-access", 5);
      addScore(scores, "legal-services-northern-california", 3);
    }

    // MATCH DIRECTORY ENTRIES AND RANK BY RELEVANCE.

    const originalOrder = new Map();

    resourceList.forEach(function (resource, index) {
      originalOrder.set(resource.id, index);
    });

    const matchedResources = resourceList
      .filter(function (resource) {
        return (scores[resource.id] || 0) > 0;
      })
      .sort(function (a, b) {
        const scoreDifference =
          (scores[b.id] || 0) - (scores[a.id] || 0);

        if (scoreDifference !== 0) {
          return scoreDifference;
        }

        return originalOrder.get(a.id) - originalOrder.get(b.id);
      });

    // ADDITIONAL HOUSING PATHWAYS

    const selectedPathways = additionalPathways.filter(function (pathway) {
      if (pathway.id === "coordinated-entry") {
        return true;
      }

      if (pathway.id === "direct-applications") {
        return true;
      }

      if (pathway.id === "prevention") {
        return ["at-risk", "shelter", "deposit", "utilities", "eviction", "multiple"].includes(housing === "at-risk" ? "at-risk" : barrier);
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

    // DISPLAY RESULTS

    results.replaceChildren();

    results.appendChild(
      makeElement("h3", "", "Your Potential Housing Pathways")
    );

    results.appendChild(
      makeElement(
        "p",
        "",
        "These recommendations are ranked using your answers. They are possible routes to investigate, not confirmed openings or eligibility decisions."
      )
    );

    if (matchedResources.length === 0) {
      results.appendChild(
        makeElement(
          "p",
          "",
          "No matching local listings were found in the current directory. Contact 211 and ask about additional options."
        )
      );
    } else {
      const priorityCount = Math.min(5, matchedResources.length);

      results.appendChild(
        makeElement(
          "h4",
          "",
          "Highest-priority matches (" + priorityCount + ")"
        )
      );

      matchedResources.slice(0, priorityCount).forEach(function (resource) {
        results.appendChild(renderResource(resource));
      });

      if (matchedResources.length > priorityCount) {
        results.appendChild(
          makeElement(
            "h4",
            "",
            "Other possible resources (" +
              (matchedResources.length - priorityCount) +
              ")"
          )
        );

        matchedResources.slice(priorityCount).forEach(function (resource) {
          results.appendChild(renderResource(resource));
        });
      }
    }

    results.appendChild(
      makeElement("h4", "", "Additional routes to investigate")
    );

    selectedPathways.forEach(function (pathway) {
      results.appendChild(renderPathway(pathway));
    });

    const reminders = makeElement("div", "notice");

    reminders.appendChild(
      makeElement("h4", "", "Important next steps")
    );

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

    results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
})();
