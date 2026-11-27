
"use strict";

(function () {
  const container = document.getElementById("housing-assessment");

  if (!container) return;

  container.innerHTML = `
    <form id="homeward-assessment-form">

      <div class="assessment-field">
        <label for="housingStatus">What is your current housing situation?</label>
        <select id="housingStatus" name="housingStatus" required>
          <option value="">Select your situation</option>
          <option value="unsheltered">Living outside or unsheltered</option>
          <option value="vehicle">Living in a vehicle</option>
          <option value="temporary">Staying temporarily with others</option>
          <option value="shelter">Staying in a shelter</option>
          <option value="at-risk">At risk of losing housing</option>
          <option value="housed">Currently housed but need assistance</option>
        </select>
      </div>

      <div class="assessment-field">
        <label for="location">City and county where you need assistance</label>
        <input type="text" id="location" name="location"
          placeholder="Example: Sacramento County, California" required>
      </div>

      <div class="assessment-field">
        <label for="householdSize">How many people are in your household?</label>
        <input type="number" id="householdSize" name="householdSize"
          min="1" value="1" required>
      </div>

      <div class="assessment-field">
        <label for="children">Are children under 18 in your household?</label>
        <select id="children" name="children" required>
          <option value="">Select an answer</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="assessment-field">
        <label for="disability">Does anyone in your household have a disability or condition that may affect housing needs?</label>
        <select id="disability" name="disability" required>
          <option value="">Select an answer</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="prefer-not">Prefer not to answer</option>
        </select>
      </div>

      <div class="assessment-field">
        <label for="income">Total monthly household income ($)</label>
        <input type="number" id="income" name="income"
          min="0" step="0.01" value="0" required>
      </div>

      <div class="assessment-field">
        <label for="incomeType">What type of income does your household receive?</label>
        <select id="incomeType" name="incomeType" required>
          <option value="">Select an answer</option>
          <option value="employment">Employment</option>
          <option value="ssi-ssdi">SSI / SSDI</option>
          <option value="calworks">CalWORKs or other cash assistance</option>
          <option value="unemployment">Unemployment</option>
          <option value="other">Other income</option>
          <option value="none">No income</option>
          <option value="mixed">Multiple sources</option>
        </select>
      </div>

      <fieldset class="assessment-field">
        <legend>What barriers are making it harder to secure housing?</legend>
        <label><input type="checkbox" name="barriers" value="credit"> Poor credit or no credit</label>
        <label><input type="checkbox" name="barriers" value="eviction"> Eviction history</label>
        <label><input type="checkbox" name="barriers" value="criminal"> Criminal record</label>
        <label><input type="checkbox" name="barriers" value="rental-history"> Limited or no rental history</label>
        <label><input type="checkbox" name="barriers" value="income-requirements"> Income requirements</label>
        <label><input type="checkbox" name="barriers" value="deposit"> Deposit or move-in costs</label>
        <label><input type="checkbox" name="barriers" value="identification"> Missing identification or documents</label>
        <label><input type="checkbox" name="barriers" value="none"> None of these</label>
      </fieldset>

      <fieldset class="assessment-field">
        <legend>Do you need help with any of the following right now?</legend>
        <label><input type="checkbox" name="urgentNeeds" value="shelter"> Emergency shelter or somewhere safe to stay</label>
        <label><input type="checkbox" name="urgentNeeds" value="food"> Food</label>
        <label><input type="checkbox" name="urgentNeeds" value="transportation"> Transportation</label>
        <label><input type="checkbox" name="urgentNeeds" value="documents"> Documents or identification</label>
        <label><input type="checkbox" name="urgentNeeds" value="storage"> Storage for belongings</label>
        <label><input type="checkbox" name="urgentNeeds" value="safety"> Safety concerns</label>
        <label><input type="checkbox" name="urgentNeeds" value="legal"> Legal assistance</label>
        <label><input type="checkbox" name="urgentNeeds" value="health"> Medical or behavioral health support</label>
        <label><input type="checkbox" name="urgentNeeds" value="childcare"> Childcare</label>
      </fieldset>

      <button type="submit" class="assessment-submit">
        Build My Housing Action Plan
      </button>
    </form>

    <div id="assessment-results" style="display:none;"></div>
  `;

  const form = document.getElementById("homeward-assessment-form");
  const results = document.getElementById("assessment-results");

  function getCheckedValues(name) {
    return Array.from(
      form.querySelectorAll('input[name="' + name + '"]:checked')
    ).map(function (input) {
      return input.value;
    });
  }

  function createSection(title, items, description) {
    const section = document.createElement("section");
    section.className = "assessment-result-section";

    const heading = document.createElement("h3");
    heading.textContent = title;
    section.appendChild(heading);

    if (description) {
      const intro = document.createElement("p");
      intro.textContent = description;
      section.appendChild(intro);
    }

    const list = document.createElement("ul");

    items.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    section.appendChild(list);
    return section;
  }

  function addResourceCards(resourceList) {
    const section = document.createElement("section");
    section.className = "assessment-result-section matched-resources";

    const heading = document.createElement("h3");
    heading.textContent = "5. Resources That May Help";
    section.appendChild(heading);

    const intro = document.createElement("p");
    intro.textContent =
      "These resources were selected from the HOMEWARD AI directory based on your answers and the service area listed by each provider.";
    section.appendChild(intro);

    if (resourceList.length === 0) {
      const message = document.createElement("p");
      message.textContent =
        "We do not currently have matching resources listed for this location and set of needs. Contact 211 for local referrals, and check back as our directory grows.";
      section.appendChild(message);
      return section;
    }

    resourceList.forEach(function (resource) {
      const card = document.createElement("article");
      card.className = "matched-resource-card";

      const name = document.createElement("h4");
      name.textContent = resource.name;
      card.appendChild(name);

      const category = document.createElement("p");
      category.textContent = resource.category + " | " + resource.area;
      card.appendChild(category);

      const description = document.createElement("p");
      description.textContent = resource.description;
      card.appendChild(description);

      if (resource.whoItMayHelp) {
        const who = document.createElement("p");
        who.textContent = "Who it may help: " + resource.whoItMayHelp;
        card.appendChild(who);
      }

      if (resource.howToAccess) {
        const access = document.createElement("p");
        access.textContent = "How to access: " + resource.howToAccess;
        card.appendChild(access);
      }

      if (resource.phone) {
        const phone = document.createElement("p");
        phone.textContent = "Contact: " + resource.phone;
        card.appendChild(phone);
      }

      if (resource.status) {
        const status = document.createElement("p");
        status.textContent = "Program status: " + resource.status;
        card.appendChild(status);
      }

      if (resource.availabilityNote) {
        const availability = document.createElement("p");
        availability.textContent =
          "Important: " + resource.availabilityNote;
        card.appendChild(availability);
      }

      if (resource.applicationUrl) {
        const applicationLink = document.createElement("a");
        applicationLink.href = resource.applicationUrl;
        applicationLink.textContent = "Visit program website";
        applicationLink.target = "_blank";
        applicationLink.rel = "noopener noreferrer";
        card.appendChild(applicationLink);
      }

      if (resource.sourceUrl) {
        const sourceLink = document.createElement("a");
        sourceLink.href = resource.sourceUrl;
        sourceLink.textContent = "View information source";
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        card.appendChild(sourceLink);
      }

      if (resource.lastVerified) {
        const verified = document.createElement("p");
        verified.textContent =
          "Last directory verification: " + resource.lastVerified;
        card.appendChild(verified);
      }

      section.appendChild(card);
    });

    return section;
  }

  function resourceMatchesLocation(resource, location) {
    const area = (resource.area || "").toLowerCase();
    const place = location.toLowerCase();

    if (area.includes("california")) return true;

    const areaTerms = area.split(/,| and /).map(function (term) {
      return term.trim()
        .replace(/\bcounties\b/g, "")
        .replace(/\bcounty\b/g, "")
        .trim();
    });

    return areaTerms.some(function (term) {
      return term.length > 0 &&
        (place.includes(term) || term.includes(place));
    });
  }

  function getMatchingResources(answers) {
    if (
      typeof housingResources === "undefined" ||
      !Array.isArray(housingResources)
    ) {
      return [];
    }

    const ids = new Set([
      "sacramento-211",
      "sacramento-coordinated-access"
    ]);

    if (
      ["unsheltered", "vehicle", "temporary", "shelter"].includes(
        answers.housingStatus
      ) ||
      answers.urgentNeeds.includes("shelter")
    ) {
      ids.add("next-move-family-shelter");
      ids.add("shelter-inc-deposit-assistance");
    }

    if (
      answers.housingStatus === "at-risk" ||
      answers.housingStatus === "housed"
    ) {
      ids.add("calworks-homeless-assistance");
      ids.add("calworks-housing-support");
      ids.add("legal-services-northern-california");
      ids.add("salvation-army-utility-rental");
      ids.add("shelter-inc-deposit-assistance");
    }

    if (answers.children === "yes") {
      ids.add("next-move-family-shelter");
      ids.add("voa-family-transitional-housing");
      ids.add("calworks-homeless-assistance");
      ids.add("calworks-housing-support");
    }

    if (answers.disability === "yes") {
      ids.add("shelter-plus-care");
      ids.add("ril-accessible-housing");
    }

    if (answers.income === 0 || answers.incomeType === "none") {
      ids.add("sacramento-general-assistance");
      ids.add("shra-waitlists");
      ids.add("shra-public-housing");
      ids.add("shra-project-based-vouchers");
      ids.add("shra-affordable-rentals");
    }

    if (
      answers.barriers.includes("eviction") ||
      answers.urgentNeeds.includes("legal")
    ) {
      ids.add("legal-services-northern-california");
      ids.add("unlawful-detainer-advisory-clinic");
    }

    if (answers.barriers.includes("deposit")) {
      ids.add("shelter-inc-deposit-assistance");
      ids.add("calworks-housing-support");
      ids.add("united-way-housing-navigation");
    }

    if (
      answers.barriers.includes("credit") ||
      answers.barriers.includes("rental-history") ||
      answers.barriers.includes("income-requirements")
    ) {
      ids.add("shra-waitlists");
      ids.add("shra-public-housing");
      ids.add("shra-project-based-vouchers");
      ids.add("shra-affordable-rentals");
      ids.add("cada-affordable-housing");
    }

    if (answers.barriers.includes("identification")) {
      ids.add("sacramento-211");
    }

    if (answers.urgentNeeds.includes("safety")) {
      ids.add("weave-safehouse");
      ids.add("my-sisters-house");
      ids.add("sacramento-family-justice-center");
    }

    if (answers.urgentNeeds.includes("health")) {
      ids.add("ril-accessible-housing");
    }

    if (answers.urgentNeeds.includes("food")) {
      ids.add("sacramento-211");
    }

    if (answers.urgentNeeds.includes("transportation")) {
      ids.add("sacramento-211");
    }

    if (answers.urgentNeeds.includes("documents")) {
      ids.add("sacramento-211");
    }

    if (answers.urgentNeeds.includes("storage")) {
      ids.add("sacramento-211");
    }

    if (answers.urgentNeeds.includes("childcare")) {
      ids.add("voa-family-transitional-housing");
    }

    return housingResources.filter(function (resource) {
      return ids.has(resource.id) &&
        resourceMatchesLocation(resource, answers.location);
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    results.innerHTML = "";

    const answers = {
      housingStatus: form.querySelector("#housingStatus").value,
      location: form.querySelector("#location").value.trim(),
      householdSize: Number(form.querySelector("#householdSize").value),
      children: form.querySelector("#children").value,
      disability: form.querySelector("#disability").value,
      income: Number(form.querySelector("#income").value),
      incomeType: form.querySelector("#incomeType").value,
      barriers: getCheckedValues("barriers"),
      urgentNeeds: getCheckedValues("urgentNeeds")
    };

    const immediate = [];
    const housing = [];
    const barrierSolutions = [];
    const nextSteps = [];

    // 1. IMMEDIATE PRIORITIES

    if (
      ["unsheltered", "vehicle", "temporary", "shelter"].includes(
        answers.housingStatus
      )
    ) {
      immediate.push(
        "Contact your local homelessness access system and ask about assessment, emergency shelter, housing problem-solving and available referrals."
      );
    }

    if (answers.housingStatus === "unsheltered") {
      immediate.push(
        "Prioritize immediate safety and access to a safe place to stay."
      );
    }

    if (answers.housingStatus === "vehicle") {
      immediate.push(
        "Ask about safe parking programs, vehicle-based shelter options and alternatives to sleeping in a vehicle."
      );
    }

    if (answers.housingStatus === "temporary") {
      immediate.push(
        "Determine how long your current temporary arrangement is available and seek housing assistance before it ends."
      );
    }

    if (answers.housingStatus === "shelter") {
      immediate.push(
        "Ask shelter staff about housing case management, Coordinated Access and housing exit planning."
      );
    }

    if (answers.housingStatus === "at-risk") {
      immediate.push(
        "Seek homelessness prevention, rental assistance, landlord mediation and tenant legal support before losing housing."
      );
    }

    if (answers.housingStatus === "housed") {
      immediate.push(
        "Identify the issue threatening your housing and seek prevention assistance before it becomes an emergency."
      );
    }

    if (answers.urgentNeeds.includes("shelter")) {
      immediate.push(
        "You identified an immediate shelter need. Prioritize contacting local emergency housing providers."
      );
    }

    if (answers.urgentNeeds.includes("safety")) {
      immediate.push(
        "Prioritize personal safety. If you are in immediate danger, contact emergency services or move to a safer place if possible."
      );
    }

    if (answers.urgentNeeds.includes("food")) {
      immediate.push(
        "Seek food assistance through local food banks, meal programs and public benefits resources."
      );
    }

    if (answers.urgentNeeds.includes("health")) {
      immediate.push(
        "Connect with appropriate healthcare or behavioral health services."
      );
    }

    if (answers.urgentNeeds.includes("transportation")) {
      immediate.push(
        "Ask providers about transportation help for appointments, applications and housing-related travel."
      );
    }

    if (answers.urgentNeeds.includes("childcare")) {
      immediate.push(
        "Ask about subsidized childcare and services that accommodate families attending housing appointments."
      );
    }

    if (answers.urgentNeeds.includes("documents")) {
      immediate.push(
        "Identify missing documents and ask agencies what alternative documentation they accept."
      );
    }

    if (answers.urgentNeeds.includes("storage")) {
      immediate.push(
        "Ask about emergency storage assistance and moving support."
      );
    }

    if (answers.urgentNeeds.includes("legal")) {
      immediate.push(
        "Seek free legal aid or tenant advocacy for your housing-related legal issue."
      );
    }

    if (immediate.length === 0) {
      immediate.push(
        "Identify the most time-sensitive issue affecting your ability to obtain or maintain housing."
      );
    }

    // 2. HOUSING PATHWAYS

    housing.push(
      "Explore subsidized housing, public housing, project-based vouchers and income-restricted rentals. Waiting lists and eligibility vary."
    );

    housing.push(
      "Ask housing providers about application assistance, housing navigation and referrals to additional programs."
    );

    if (answers.children === "yes") {
      housing.push(
        "Explore family shelters, family transitional housing and rapid rehousing options for households with children."
      );
    }

    if (answers.disability === "yes") {
      housing.push(
        "Explore accessible housing, supportive housing, disability-related accommodations and independent living support."
      );
    }

    if (answers.income === 0 || answers.incomeType === "none") {
      housing.push(
        "Ask subsidized housing providers whether they accept zero-income households and what income documentation they require."
      );
    } else {
      housing.push(
        "Compare your household income with each program's published income limits and rent requirements."
      );
    }

    if (
      answers.housingStatus === "at-risk" ||
      answers.housingStatus === "housed"
    ) {
      housing.push(
        "Investigate rental assistance, utility assistance and homelessness prevention programs."
      );
    }

    // 3. BARRIERS AND SOLUTIONS

    if (answers.barriers.includes("credit")) {
      barrierSolutions.push(
        "Ask about alternative screening criteria, rental references and individualized consideration."
      );
    }

    if (answers.barriers.includes("eviction")) {
      barrierSolutions.push(
        "Seek tenant legal aid and ask whether your eviction record can be corrected or challenged where legally appropriate."
      );
    }

    if (answers.barriers.includes("criminal")) {
      barrierSolutions.push(
        "Ask about individualized screening, appeal procedures and programs with less restrictive screening policies."
      );
    }

    if (answers.barriers.includes("rental-history")) {
      barrierSolutions.push(
        "Prepare alternative references, proof of prior payments and letters documenting housing stability."
      );
    }

    if (answers.barriers.includes("income-requirements")) {
      barrierSolutions.push(
        "Prioritize income-restricted housing and subsidy programs instead of relying only on market-rate rentals."
      );
    }

    if (answers.barriers.includes("deposit")) {
      barrierSolutions.push(
        "Ask about security deposit assistance, move-in grants, nonprofit support and flexible payment arrangements."
      );
    }

    if (answers.barriers.includes("identification")) {
      barrierSolutions.push(
        "Contact document assistance providers about replacing identification and obtaining required records."
      );
    }

    if (
      answers.barriers.length === 0 ||
      answers.barriers.includes("none")
    ) {
      barrierSolutions.push(
        "Prepare an application packet with identification, income information, references and household details."
      );
    }

    // 4. NEXT STEPS

    nextSteps.push(
      "Step 1: Contact the housing access system or housing navigation provider serving your area."
    );

    nextSteps.push(
      "Step 2: Ask to be screened for every relevant pathway, including prevention, emergency assistance, rapid rehousing, supportive housing and subsidized housing."
    );

    nextSteps.push(
      "Step 3: Gather available documents and identify anything missing."
    );

    nextSteps.push(
      "Step 4: Address the barriers identified in your assessment and ask about accommodations or alternative documentation."
    );

    nextSteps.push(
      "Step 5: Track contacts, applications, referrals, waitlists, follow-up dates and decisions."
    );

    // 5. MATCH REAL DIRECTORY RESOURCES

    const matchedResources = getMatchingResources(answers);

    // DISPLAY THE ACTION PLAN

    const title = document.createElement("h2");
    title.textContent = "Your Housing Action Plan";
    results.appendChild(title);

    const intro = document.createElement("p");
    intro.textContent =
      "Your answers have been used to organize recommended actions and identify potentially relevant resources.";
    results.appendChild(intro);

    const householdInfo = document.createElement("p");
    householdInfo.textContent =
      "Location: " + answers.location +
      " | Household size: " + answers.householdSize +
      " | Monthly income: $" +
      answers.income.toLocaleString("en-US");
    results.appendChild(householdInfo);

    results.appendChild(
      createSection(
        "1. Immediate Priorities",
        immediate,
        "Address these needs first based on your current circumstances."
      )
    );

    results.appendChild(
      createSection(
        "2. Housing Pathways to Explore",
        housing,
        "Potential options to investigate. Eligibility and availability vary."
      )
    );

    results.appendChild(
      createSection(
        "3. Barriers & Possible Solutions",
        barrierSolutions,
        "Practical suggestions for addressing common housing application obstacles."
      )
    );

    results.appendChild(
      createSection(
        "4. Your Next Steps",
        nextSteps,
        "Use these steps to organize your housing search and track your progress."
      )
    );

    results.appendChild(addResourceCards(matchedResources));

    const disclaimer = document.createElement("p");
    disclaimer.className = "assessment-disclaimer";
    disclaimer.textContent =
      "Important: Resource matches are based on directory information and your answers. A match does not confirm eligibility, open applications, funding, waitlist status or placement. Contact each provider to verify current requirements and availability. Resource information should be independently rechecked before relying on it.";
    results.appendChild(disclaimer);

    results.style.display = "block";
    results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
})();
