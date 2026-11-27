
"use strict";

(function () {
  const container = document.getElementById("housing-assessment");

  if (!container) return;

  // BUILD THE ASSESSMENT FORM

  container.innerHTML = `
    <form id="housing-assessment-form">

      <div class="form-group">
        <label for="housing-status">Where are you staying right now?</label>
        <select id="housing-status" name="housingStatus" required>
          <option value="">Select your current situation</option>
          <option value="unsheltered">Outside, on the street, or in a place not meant for housing</option>
          <option value="vehicle">In a vehicle</option>
          <option value="temporary">Hotel, motel, or temporarily staying with someone</option>
          <option value="shelter">Emergency shelter or transitional housing</option>
          <option value="at-risk">Currently housed but at risk of losing housing</option>
          <option value="housed">Currently housed and seeking a different housing option</option>
        </select>
      </div>

      <div class="form-group">
        <label for="location">City and county where you need housing</label>
        <input
          type="text"
          id="location"
          name="location"
          placeholder="City, county, and state"
        >
      </div>

      <div class="form-group">
        <label for="household-size">How many people are in your household?</label>
        <input
          type="number"
          id="household-size"
          name="householdSize"
          min="1"
          max="30"
          required
        >
      </div>

      <div class="form-group">
        <label>Are children under 18 part of your household?</label>
        <select name="children" required>
          <option value="">Select an answer</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="form-group">
        <label>Does anyone in your household have a disability or accessibility-related housing need?</label>
        <select name="disability" required>
          <option value="">Select an answer</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="prefer-not">Prefer not to answer</option>
        </select>
      </div>

      <div class="form-group">
        <label for="income">Total monthly household income before taxes ($)</label>
        <input
          type="number"
          id="income"
          name="income"
          min="0"
          step="0.01"
          placeholder="Enter 0 if you have no income"
          required
        >
      </div>

      <div class="form-group">
        <label for="income-type">Primary source of household income</label>
        <select id="income-type" name="incomeType">
          <option value="">Select an option</option>
          <option value="employment">Employment</option>
          <option value="ssi-ssdi">SSI, SSDI, or disability benefits</option>
          <option value="calworks">CalWORKs or TANF</option>
          <option value="social-security">Social Security or retirement</option>
          <option value="unemployment">Unemployment benefits</option>
          <option value="other-benefits">Other benefits or assistance</option>
          <option value="multiple">Multiple income sources</option>
          <option value="none">No current income</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset class="form-group">
        <legend>Do any of these housing barriers apply?</legend>

        <label>
          <input type="checkbox" name="barriers" value="credit">
          Poor credit or limited credit history
        </label>

        <label>
          <input type="checkbox" name="barriers" value="eviction">
          Eviction history or eviction record
        </label>

        <label>
          <input type="checkbox" name="barriers" value="criminal">
          Criminal record or background screening concerns
        </label>

        <label>
          <input type="checkbox" name="barriers" value="rental-history">
          Limited rental history or previous landlord issues
        </label>

        <label>
          <input type="checkbox" name="barriers" value="income-requirements">
          Income requirements or insufficient income
        </label>

        <label>
          <input type="checkbox" name="barriers" value="deposit">
          Unable to afford security deposit or move-in costs
        </label>

        <label>
          <input type="checkbox" name="barriers" value="identification">
          Missing identification or important documents
        </label>

        <label>
          <input type="checkbox" name="barriers" value="none">
          None of these
        </label>
      </fieldset>

      <fieldset class="form-group">
        <legend>What additional help do you currently need?</legend>

        <label>
          <input type="checkbox" name="urgentNeeds" value="shelter">
          Somewhere safe to stay immediately
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="food">
          Food assistance
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="transportation">
          Transportation
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="documents">
          Help obtaining identification or documents
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="storage">
          Storage for belongings
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="safety">
          Safety-related assistance
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="legal">
          Legal assistance
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="health">
          Medical care or healthcare access
        </label>

        <label>
          <input type="checkbox" name="urgentNeeds" value="childcare">
          Childcare or family support
        </label>
      </fieldset>

      <button type="submit" class="button">
        Find My Housing Pathways
      </button>

    </form>

    <div
      id="assessment-results"
      aria-live="polite"
      style="display:none;"
    ></div>
  `;

  const form = document.getElementById("housing-assessment-form");
  const results = document.getElementById("assessment-results");

  // PROCESS ASSESSMENT ANSWERS

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const household = {
      housingStatus: formData.get("housingStatus"),
      location: formData.get("location"),
      householdSize: Number(formData.get("householdSize")),
      children: formData.get("children"),
      disability: formData.get("disability"),
      income: Number(formData.get("income")),
      incomeType: formData.get("incomeType"),
      barriers: formData.getAll("barriers"),
      urgentNeeds: formData.getAll("urgentNeeds")
    };

    const recommendations = [];

    function addRecommendation(title, description, steps) {
      recommendations.push({
        title: title,
        description: description,
        steps: steps || []
      });
    }

    // HOUSING URGENCY

    if (
      ["unsheltered", "vehicle", "temporary", "shelter"]
        .includes(household.housingStatus)
    ) {
      addRecommendation(
        "Explore Immediate Housing Options",
        "Your current housing situation may require immediate housing assistance. Explore emergency shelter, coordinated entry, crisis housing navigation, and rapid rehousing programs.",
        [
          "Contact your local 211 service and ask about emergency shelter and family or individual housing options.",
          "Ask whether your community has a Coordinated Entry System and how to access an assessment.",
          "Ask about emergency housing, motel assistance, diversion, rapid rehousing, and other locally available programs."
        ]
      );
    }

    if (household.housingStatus === "at-risk") {
      addRecommendation(
        "Prevent Housing Loss",
        "If you are at risk of losing your housing, prevention services may help you remain housed or avoid entering homelessness.",
        [
          "Ask about emergency rental assistance and eviction prevention.",
          "Contact tenant legal aid if you received an eviction notice or court papers.",
          "Ask about rental mediation, landlord negotiation, utility assistance, and emergency financial assistance."
        ]
      );
    }

    if (household.housingStatus === "housed") {
      addRecommendation(
        "Explore Alternative Housing",
        "You may be able to explore affordable housing, rental assistance, subsidized housing, and housing programs while maintaining your current housing.",
        [
          "Explore affordable housing listings and subsidized housing waitlists.",
          "Compare housing costs with your household income.",
          "Ask housing providers about eligibility, application requirements, and waitlist status."
        ]
      );
    }

    // HOUSEHOLD NEEDS

    if (household.children === "yes") {
      addRecommendation(
        "Family Housing Resources",
        "Households with children may qualify for family-focused shelter, rapid rehousing, homelessness prevention, transitional housing, or other family assistance programs.",
        [
          "Ask whether your community has family-specific shelter programs.",
          "Explore family rapid rehousing and homelessness prevention programs.",
          "Ask about family prioritization policies and eligibility requirements."
        ]
      );
    }

    if (household.disability === "yes") {
      addRecommendation(
        "Disability-Inclusive Housing",
        "Disability-related housing needs may affect eligibility, accessibility requirements, reasonable accommodations, and supportive housing opportunities.",
        [
          "Explore supportive housing and disability-related housing programs.",
          "Ask about accessible units and reasonable accommodations.",
          "Explore SSI, SSDI, disability-related housing supports, and applicable housing assistance."
        ]
      );
    }

    // INCOME

    if (household.income === 0) {
      addRecommendation(
        "Housing Options Without Income",
        "Some housing programs do not require employment or a minimum income. Eligibility varies, but a lack of income should not automatically end your housing search.",
        [
          "Explore programs with no minimum income requirement.",
          "Ask about subsidized housing, supportive housing, and emergency housing.",
          "Ask whether benefits, assistance, or future income can be considered when applying."
        ]
      );
    } else {
      addRecommendation(
        "Income-Based Housing Opportunities",
        "Your household income may help determine eligibility for subsidized housing, affordable housing, rental assistance, and other programs.",
        [
          "Explore income-restricted apartments and subsidized housing.",
          "Check local, state, and federal housing program income limits.",
          "Ask providers how household income is calculated and what documentation is required."
        ]
      );
    }

    // HOUSING BARRIERS

    if (household.barriers.includes("credit")) {
      addRecommendation(
        "Navigate Credit Barriers",
        "Some landlords have credit screening requirements, but screening policies vary. Alternative landlords, housing programs, and advocacy may help.",
        [
          "Ask landlords whether they consider applicants with poor or limited credit.",
          "Explore affordable housing providers with flexible screening criteria.",
          "Ask about rental references, alternative documentation, and reasonable accommodations when applicable."
        ]
      );
    }

    if (household.barriers.includes("eviction")) {
      addRecommendation(
        "Navigate Eviction History",
        "An eviction history does not automatically disqualify you from every housing opportunity. Screening policies and applicable laws vary.",
        [
          "Explore landlords and programs with flexible rental history policies.",
          "Ask whether records can be sealed, expunged, corrected, or otherwise addressed under applicable law.",
          "Seek tenant legal aid if your record contains errors or if you may qualify for record relief."
        ]
      );
    }

    if (household.barriers.includes("criminal")) {
      addRecommendation(
        "Navigate Background Screening",
        "Housing providers use different screening policies. Some programs and landlords may consider applicants with criminal records.",
        [
          "Ask providers about their screening policies before paying application fees.",
          "Explore housing programs with individualized screening or flexible criteria.",
          "Seek legal assistance if a screening report is inaccurate or screening violates applicable law."
        ]
      );
    }

    if (household.barriers.includes("rental-history")) {
      addRecommendation(
        "Build an Alternative Rental History",
        "Some housing providers may accept alternative documentation or references when traditional rental history is unavailable.",
        [
          "Ask whether personal references, payment records, or other documentation can be considered.",
          "Explore smaller landlords and housing providers with flexible requirements.",
          "Ask housing navigators about landlord partnerships and housing placement programs."
        ]
      );
    }

    if (household.barriers.includes("income-requirements")) {
      addRecommendation(
        "Address Income Requirements",
        "Income requirements differ between housing providers. Subsidies, benefits, cosigners, or alternative programs may help in some situations.",
        [
          "Explore subsidized housing and income-restricted programs.",
          "Ask whether vouchers or other rental subsidies can be accepted.",
          "Ask about alternative income documentation and flexible screening."
        ]
      );
    }

    if (household.barriers.includes("deposit")) {
      addRecommendation(
        "Find Move-In Financial Assistance",
        "Security deposits, utility deposits, application fees, and moving expenses may be covered by certain assistance programs.",
        [
          "Ask about deposit assistance and move-in assistance.",
          "Explore rapid rehousing and homelessness prevention funding.",
          "Ask about utility assistance, moving assistance, and local charitable funds."
        ]
      );
    }

    if (household.barriers.includes("identification")) {
      addRecommendation(
        "Replace Missing Documents",
        "Missing identification or paperwork can create barriers, but assistance may be available to help replace documents.",
        [
          "Ask housing programs which documents are essential at the initial application stage.",
          "Explore assistance obtaining state identification, birth certificates, and Social Security documents.",
          "Ask whether alternative documentation or temporary verification can be accepted."
        ]
      );
    }

    // ADDITIONAL NEEDS

    const needGuidance = {
      shelter: [
        "Immediate Shelter Assistance",
        "Explore emergency shelter, crisis housing, motel assistance, diversion, and other safe temporary housing options."
      ],
      food: [
        "Food Assistance",
        "Explore food banks, SNAP, community meal programs, and emergency food resources."
      ],
      transportation: [
        "Transportation Assistance",
        "Explore bus passes, transportation vouchers, community transportation programs, and assistance reaching housing appointments."
      ],
      documents: [
        "Document Assistance",
        "Explore assistance replacing identification, birth certificates, Social Security cards, and other essential documents."
      ],
      storage: [
        "Storage Assistance",
        "Explore emergency storage assistance, charitable programs, and homelessness prevention resources that may help protect your belongings."
      ],
      safety: [
        "Safety Resources",
        "Explore emergency services, crisis support, confidential shelter, and safety planning resources appropriate to your situation."
      ],
      legal: [
        "Legal Assistance",
        "Explore free legal aid, tenant rights assistance, housing advocacy, and legal clinics."
      ],
      health: [
        "Healthcare Access",
        "Explore community clinics, medical assistance, insurance enrollment, and healthcare access programs."
      ],
      childcare: [
        "Childcare and Family Support",
        "Explore childcare assistance, family support programs, and services that may help with housing appointments and applications."
      ]
    };

    household.urgentNeeds.forEach(function (need) {
      if (needGuidance[need]) {
        addRecommendation(
          needGuidance[need][0],
          needGuidance[need][1],
          [
            "Ask your local housing navigator or community resource provider about services available in your area.",
            "Ask whether the service has eligibility requirements, funding limits, or waitlists."
          ]
        );
      }
    });

    // DEFAULT PATHWAY

    if (recommendations.length === 0) {
      addRecommendation(
        "Start Your Housing Search",
        "Explore housing navigation, affordable housing, rental assistance, and local housing programs.",
        [
          "Contact your local housing resource provider.",
          "Explore subsidized housing and affordable housing opportunities.",
          "Ask about eligibility, applications, and waitlists."
        ]
      );
    }

    // DISPLAY RESULTS

    results.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Your Housing Pathways";
    results.appendChild(heading);

    const intro = document.createElement("p");
    intro.textContent =
      "These suggestions are based on your answers. They are starting points for further exploration, not confirmed program eligibility. Resources, availability, and rules vary by location.";
    results.appendChild(intro);

    if (household.location.trim()) {
      const locationNote = document.createElement("p");
      locationNote.textContent =
        "Housing search location: " + household.location.trim();
      results.appendChild(locationNote);
    }

    recommendations.forEach(function (recommendation) {
      const card = document.createElement("article");
      card.className = "assessment-result-card";

      const title = document.createElement("h4");
      title.textContent = recommendation.title;

      const description = document.createElement("p");
      description.textContent = recommendation.description;

      card.appendChild(title);
      card.appendChild(description);

      if (recommendation.steps.length > 0) {
        const list = document.createElement("ul");

        recommendation.steps.forEach(function (step) {
          const item = document.createElement("li");
          item.textContent = step;
          list.appendChild(item);
        });

        card.appendChild(list);
      }

      results.appendChild(card);
    });

    // NEXT STEP NOTICE

    const nextStep = document.createElement("p");
    nextStep.textContent =
      "Your next step is to identify and verify actual housing programs in your area. HOMEWARD AI is under development and does not yet verify live availability or eligibility.";
    results.appendChild(nextStep);

    results.style.display = "block";

    results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
})();
