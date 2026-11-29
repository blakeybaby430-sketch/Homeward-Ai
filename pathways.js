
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

  // BUILD ADDITIONAL PATHWAYS BASED ON ALL FOUR ANSWERS.

  function buildAdditionalPathways(household, income, housing, barrier) {
    const selected = new Map();

    function add(id, title, description) {
      if (!selected.has(id)) {
        selected.set(id, {
          id: id,
          title: title,
          description: description
        });
      }
    }

    // GENERAL HOUSING NAVIGATION

    add(
      "navigation",
      "Explore more than one housing access point",
      "Contact 211 and local housing navigation providers. Ask for referrals beyond the first program you are offered, including programs that accept direct applications."
    );

    // EMERGENCY HOMELESSNESS AND TEMPORARY HOUSING

    if (
      housing === "homeless" ||
      housing === "temporary" ||
      barrier === "shelter"
    ) {
      add(
        "emergency",
        "Emergency shelter and immediate housing access",
        "Ask about emergency shelter openings, family or individual placement options, motel or temporary shelter assistance, and alternative safe places to stay. Explain any urgent safety, disability, medical, or household needs."
      );

      add(
        "coordinated-entry",
        "Coordinated Entry and housing assessment",
        "Ask the local Continuum of Care or designated access point about assessment, prioritization, referrals, available housing pathways, and whether an existing assessment needs to be updated."
      );
    }

    // FAMILY-SPECIFIC PATHWAYS

    if (household === "family") {
      add(
        "family-housing",
        "Family-specific shelter and housing programs",
        "Ask about family shelters, family transitional housing, rapid rehousing, family housing navigation, and programs that can accommodate the entire household. Confirm household-size and bedroom requirements."
      );

      if (income === "none" || income === "benefits") {
        add(
          "family-benefits",
          "Family assistance and public benefit screening",
          "Ask whether CalWORKs Homeless Assistance, CalWORKs Housing Support, or other family assistance programs may apply. Confirm household, income, and program-specific eligibility requirements."
        );
      }
    }

    // NO INCOME, FIXED INCOME, OR IRREGULAR INCOME

    if (income === "none") {
      add(
        "zero-income",
        "Housing options for households with no current income",
        "Ask affordable housing providers and housing agencies how they evaluate zero-income households, what alternative documentation they accept, and whether there are programs that do not require employment income. Do not assume that having no income automatically disqualifies you."
      );

      add(
        "income-support",
        "Public benefits and income-support screening",
        "Ask about General Assistance, CalWORKs when applicable, Social Security-related benefits when eligible, and other local assistance that may help stabilize your household."
      );
    }

    if (income === "benefits" || income === "irregular") {
      add(
        "income-documentation",
        "Alternative income documentation",
        "Ask providers how they calculate fixed, benefit-based, seasonal, self-employment, or irregular income. Request a list of accepted documents and ask how changes in income affect eligibility."
      );
    }

    // PREVENTION AND HOUSING STABILIZATION

    if (
      housing === "at-risk" ||
      barrier === "eviction" ||
      barrier === "deposit" ||
      barrier === "utilities" ||
      barrier === "multiple"
    ) {
      add(
        "prevention",
        "Homelessness prevention and housing stabilization",
        "Ask about rental arrears assistance, eviction prevention, utility assistance, short-term financial help, and programs that may prevent the loss of current housing. Funding and eligibility vary."
      );
    }

    if (housing === "at-risk" || barrier === "eviction") {
      add(
        "tenant-legal",
        "Tenant legal assistance and eviction response",
        "If you received a notice, court papers, or an eviction filing, contact a qualified tenant legal service promptly. Ask about deadlines, available defenses, mediation, and whether free legal assistance is available."
      );
    }

    // AFFORDABLE HOUSING AND MOVE-IN COSTS

    if (
      housing === "unaffordable" ||
      barrier === "affordable" ||
      barrier === "deposit"
    ) {
      add(
        "direct-applications",
        "Apply directly to affordable housing providers",
        "Do not rely only on a general housing waitlist. Contact individual affordable housing properties about their own applications, income limits, bedroom sizes, accessible units, and upcoming openings."
      );

      add(
        "move-in",
        "Move-in funding and deposit assistance",
        "Ask about security deposits, first month's rent, utility deposits, moving expenses, furniture assistance, landlord incentives, and nonprofit move-in funding. Confirm whether assistance requires a referral or an approved housing placement."
      );

      add(
        "landlord",
        "Alternative landlord and screening arrangements",
        "Ask about affordable properties with flexible screening, nonprofit landlord partnerships, rental guarantees, or other lawful alternatives for applicants with limited income or rental history. Never misrepresent income or rental history."
      );
    }

    // DISABILITY AND ACCESSIBILITY

    if (barrier === "disability") {
      add(
        "disability-access",
        "Disability-related housing access and reasonable accommodations",
        "Ask about accessible units, reasonable accommodations, disability-related preferences, accessible application formats, and supportive housing options. Explain the functional housing accommodation needed without sharing unnecessary private medical information."
      );

      add(
        "supportive-housing",
        "Supportive housing and independent living services",
        "Ask about supportive housing, independent living services, disability-focused housing navigation, and referral pathways for people who need ongoing support. Confirm program requirements and whether an assessment is needed."
      );

      add(
        "accessibility-search",
        "Search for accessible affordable housing properties",
        "Contact housing providers directly about step-free entrances, accessible bathrooms, mobility features, communication accommodations, and the process for requesting an accessible unit."
      );
    }

    // UNSAFE HOUSING AND SURVIVOR SAFETY

    if (household === "survivor" || housing === "unsafe") {
      add(
        "safety-planning",
        "Confidential safety planning and safe housing",
        "Contact a qualified domestic violence or survivor service provider about confidential safety planning, emergency shelter, relocation assistance, and safe ways to communicate. Avoid sharing information that could reveal your location to an unsafe person."
      );

      add(
        "survivor-housing",
        "Survivor-specific housing and financial assistance",
        "Ask about confidential transitional housing, rapid rehousing, relocation funding, and other survivor-focused housing assistance. Ask about eligibility, confidentiality protections, and referral requirements."
      );
    }

    // DENIALS, DISPUTES, AND APPEALS

    if (barrier === "denial" || barrier === "multiple") {
      add(
        "appeals",
        "Denial reviews, grievances, and escalation",
        "Request the reason for a denial in writing. Ask about reconsideration, appeal, grievance, reasonable accommodation, or supervisor review when applicable. Deadlines and rights depend on the program and situation."
      );

      add(
        "alternative-programs",
        "Alternative programs when an application is denied",
        "Ask the provider which eligibility requirement was not met and whether another property, program, referral route, or funding source may be available. A denial from one program does not automatically mean every housing option is unavailable."
      );
    }

    // UTILITY ASSISTANCE

    if (barrier === "utilities") {
      add(
        "utility-relief",
        "Utility relief and shutoff prevention",
        "Ask about utility payment assistance, energy assistance, shutoff protections, payment arrangements, and emergency utility programs. Contact the utility provider before a shutoff deadline whenever possible."
      );
    }

    // MULTIPLE BARRIERS

    if (barrier === "multiple") {
      add(
        "parallel-applications",
        "Pursue multiple housing routes at the same time",
        "Where program rules allow, pursue several applications and referrals simultaneously instead of waiting for one program to respond before contacting another. Keep a record of contacts, application dates, documents, and follow-up deadlines."
      );
    }

    // OTHER OR UNCLEAR CIRCUMSTANCES

    if (housing === "other" || household === "any") {
      add(
        "individual-assessment",
        "Request an individualized housing assessment",
        "Explain your full situation to a housing navigator and ask which programs fit your household. Ask about options that may not appear on general resource lists, including specialized, local, and referral-based programs."
      );
    }

    // KEEP DIRECT APPLICATIONS AVAILABLE FOR LONG-TERM HOUSING SEARCHES.

    if (
      housing === "homeless" ||
      housing === "temporary" ||
      housing === "other"
    ) {
      add(
        "long-term-housing",
        "Build a longer-term affordable housing plan",
        "Alongside immediate housing assistance, contact affordable housing providers about public housing, project-based vouchers, income-restricted rentals, and other long-term housing opportunities. Ask about every property-specific waiting list."
      );
    }

    return Array.from(selected.values());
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

    // EVERY HOUSEHOLD GETS A GENERAL NAVIGATION STARTING POINT.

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
      addGroupScores(scores, resourceGroups.utilities, 7);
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

    // BUILD PATHWAYS FOR THIS SPECIFIC HOUSEHOLD.

    const selectedPathways = buildAdditionalPathways(
      household,
      income,
      housing,
      barrier
    );

    // DISPLAY RESULTS.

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

    // --------------------------------------------------
    // PERSONAL HOUSING ACTION TRACKER
    // --------------------------------------------------

    const trackerKey = "homewardHousingActionTracker";
    let savedTracker = {};

    try {
      savedTracker = JSON.parse(localStorage.getItem(trackerKey) || "{}");

      if (!savedTracker || typeof savedTracker !== "object") {
        savedTracker = {};
      }
    } catch (error) {
      savedTracker = {};
    }

    const trackerSection = makeElement("section", "housing-action-tracker");

    trackerSection.appendChild(
      makeElement("h3", "", "Your Housing Action Tracker")
    );

    trackerSection.appendChild(
      makeElement(
        "p",
        "",
        "Track the avenues you pursue, what happened, and what needs to happen next. Entries are saved in this browser on this device."
      )
    );

    const trackerItems = [
      ...matchedResources.map(function (resource) {
        return {
          key: "resource:" + resource.id,
          title: resource.name || "Housing resource",
          kind: "Resource"
        };
      }),
      ...selectedPathways.map(function (pathway) {
        return {
          key: "pathway:" + pathway.id,
          title: pathway.title,
          kind: "Additional avenue"
        };
      })
    ];

    const trackerStatuses = [
      "Not started",
      "Contacted",
      "Applied",
      "Waiting",
      "Denied",
      "Completed"
    ];

    trackerItems.forEach(function (item) {
      const entry = savedTracker[item.key] || {};
      const card = makeElement("article", "pathway-card");

      card.appendChild(makeElement("h4", "", item.title));
      card.appendChild(makeElement("p", "resource-meta", item.kind));

      const statusLabel = makeElement("label", "", "Progress status");
      const statusSelect = document.createElement("select");

      statusSelect.setAttribute(
        "aria-label",
        "Progress status for " + item.title
      );

      trackerStatuses.forEach(function (status) {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
      });

      statusSelect.value = trackerStatuses.includes(entry.status)
        ? entry.status
        : "Not started";

      card.appendChild(statusLabel);
      card.appendChild(statusSelect);

      const notesLabel = makeElement("label", "", "Contact notes or outcome");
      const notes = document.createElement("textarea");

      notes.rows = 3;
      notes.placeholder =
        "Record who you spoke with, what they said, or why this avenue did not work.";
      notes.value = entry.notes || "";

      card.appendChild(notesLabel);
      card.appendChild(notes);

      const nextLabel = makeElement("label", "", "Next action");
      const nextAction = document.createElement("textarea");

      nextAction.rows = 2;
      nextAction.placeholder = "What needs to happen next?";
      nextAction.value = entry.nextAction || "";

      card.appendChild(nextLabel);
      card.appendChild(nextAction);

      const dateLabel = makeElement("label", "", "Follow-up date");
      const followUp = document.createElement("input");

      followUp.type = "date";
      followUp.value = entry.followUp || "";

      card.appendChild(dateLabel);
      card.appendChild(followUp);

      const saveMessage = makeElement(
        "p",
        "resource-verified",
        "Changes save automatically."
      );

      card.appendChild(saveMessage);

      function saveEntry() {
        savedTracker[item.key] = {
          status: statusSelect.value,
          notes: notes.value,
          nextAction: nextAction.value,
          followUp: followUp.value
        };

        try {
          localStorage.setItem(
            trackerKey,
            JSON.stringify(savedTracker)
          );

          saveMessage.textContent = "Saved in this browser.";
        } catch (error) {
          saveMessage.textContent =
            "Could not save locally. This browser may block storage or be out of space.";
        }
      }

      statusSelect.addEventListener("change", saveEntry);
      notes.addEventListener("input", saveEntry);
      nextAction.addEventListener("input", saveEntry);
      followUp.addEventListener("change", saveEntry);

      trackerSection.appendChild(card);
    });

    results.appendChild(trackerSection);

    results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
})();
