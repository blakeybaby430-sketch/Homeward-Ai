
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

  function locationMatches(resourceArea, location) {
    const area = resourceArea.toLowerCase();
    const place = location.toLowerCase();

    if (
      place.includes("sacramento") ||
      place.includes("rancho cordova") ||
      place.includes("citrus heights") ||
      place.includes("elk grove") ||
      place.includes("fair oaks") ||
      place.includes("folsom")
    ) {
      return (
        area.includes("sacramento") ||
        area.includes("california") ||
        area.includes("northern california")
      );
    }

    if (place.includes("yolo") || place.includes("davis") ||
        place.includes("woodland")) {
      return (
        area.includes("yolo") ||
        area.includes("california") ||
        area.includes("sacramento and yolo")
      );
    }

    if (
      place.includes("california") ||
      place.includes(", ca") ||
      place.endsWith(" ca")
    ) {
      return (
        area.includes("california") ||
        area.includes("northern california")
      );
    }

    return false;
  }

  function getRelevantResourceIds(data) {
    const ids = new Set();

    // Core housing navigation for people experiencing homelessness.
    if (
      ["unsheltered", "vehicle", "temporary", "shelter"].includes(data.housingStatus)
    ) {
      ids.add("sacramento-211");
      ids.add("sacramento-coordinated-access");
    }

    // Housing stability and prevention.
    if (["at-risk", "housed"].includes(data.housingStatus)) {
      ids.add("sacramento-211");
      ids.add("shelter-inc-deposit-assistance");
      ids.add("calworks-housing-support");
    }

    // Family resources.
    if (data.children === "yes") {
      ids.add("next-move-family-shelter");
      ids.add("voa-family-transitional-housing");
      ids.add("calworks-homeless-assistance");
      ids.add("calworks-housing-support");
    }

    // Disability-related resources.
    if (data.disability === "yes") {
      ids.add("shelter-plus-care");
      ids.add("ril-accessible-housing");
    }

    // Subsidized housing pathways.
    if (data.income <= 0 || data.incomeType === "none") {
      ids.add("shra-waitlists");
      ids.add("shra-public-housing");
      ids.add("shra-project-based-vouchers");
      ids.add("shra-affordable-rentals");
      ids.add("sacramento-general-assistance");
    } else {
      ids.add("shra-waitlists");
      ids.add("shra-public-housing");
      ids.add("shra-project-based-vouchers");
      ids.add("shra-affordable-rentals");
      ids.add("cada-affordable-housing");
    }

    // Deposit and move-in barriers.
    if (data.barriers.includes("deposit")) {
      ids.add("shelter-inc-deposit-assistance");
      ids.add("united-way-housing-navigation");
      ids.add("calworks-housing-support");
      ids.add("calworks-homeless-assistance");
    }

    // Eviction and legal barriers.
    if (
      data.barriers.includes("eviction") ||
      data.urgentNeeds.includes("legal")
    ) {
      ids.add("legal-services-northern-california");
      ids.add("unlawful-detainer-advisory-clinic");
    }

    // Income and rental qualification barriers.
    if (
      data.barriers.includes("income-requirements") ||
      data.barriers.includes("credit") ||
      data.barriers.includes("rental-history")
    ) {
      ids.add("shra-public-housing");
      ids.add("shra-project-based-vouchers");
      ids.add("shra-waitlists");
    }

    // Identification needs.
    if (
      data.barriers.includes("identification") ||
      data.urgentNeeds.includes("documents")
    ) {
      ids.add("sacramento-211");
    }

    // Urgent shelter and safety needs.
    if (
      data.urgentNeeds.includes("shelter") ||
      data.urgentNeeds.includes("safety")
    ) {
      ids.add("sacramento-211");
      ids.add("sacramento-coordinated-access");
    }

    // Survivor-specific resources are only shown when the person
    // specifically indicates a safety need. Ask privately about
    // the type of support before assuming a particular situation.
    if (data.urgentNeeds.includes("safety")) {
      ids.add("weave-safehouse");
      ids.add("my-sisters-house");
      ids.add("sacramento-family-justice-center");
    }

    // Utility assistance.
    if (data.urgentNeeds.includes("health")) {
      ids.add("community-resource-project-heap");
    }

    return ids;
  }

  function createResourceCard(resource) {
    const card = document.createElement("article");
    card.className = "assessment-resource-card";

    const heading = document.createElement("h4");
    heading.textContent = resource.name;
    card.appendChild(heading);

    const category = document.createElement("p");
    category.textContent = resource.category + " | " + resource.area;
    card.appendChild(category);

    const description = document.createElement("p");
    description.textContent = resource.description;
    card.appendChild(description);

    const who = document.createElement("p");
    who.textContent = "Who it may help: " + resource.whoItMayHelp;
    card.appendChild(who);

    const access = document.createElement("p");
    access.textContent = "How to access: " + resource.howToAccess;
    card.appendChild(access);

    const phone = document.createElement("p");
    phone.textContent = "Phone: " + resource.phone;
    card.appendChild(phone);

    const status = document.createElement("p");
    status.textContent = "Program status: " + resource.status;
    card.appendChild(status);

    const availability = document.createElement("p");
    availability.textContent = "Important: " + resource.availabilityNote;
    card.appendChild(availability);

    if (
      resource.applicationUrl &&
      resource.applicationUrl.startsWith("https://")
    ) {
      const applicationLink = document.createElement("a");
      applicationLink.href = resource.applicationUrl;
      applicationLink.target = "_blank";
      applicationLink.rel = "noopener noreferrer";
      applicationLink.textContent = "Visit program or application page";
      card.appendChild(applicationLink);
    }

    if (
      resource.sourceUrl &&
      resource.sourceUrl.startsWith("https://")
    ) {
      const sourceLink = document.createElement("a");
      sourceLink.href = resource.sourceUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.textContent = "View official information";
      card.appendChild(sourceLink);
    }

    return card;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    results.innerHTML = "";

    const data = {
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

    // IMMEDIATE PRIORITIES

    if (
      ["unsheltered", "vehicle", "temporary", "shelter"].includes(data.housingStatus)
    ) {
      immediate.push(
        "Contact your local homelessness access system and request an assessment for shelter, housing problem-solving and available housing interventions."
      );
    }

    if (data.housingStatus === "unsheltered") {
      immediate.push("Prioritize immediate safety and ask about emergency shelter and outreach services.");
    }

    if (data.housingStatus === "vehicle") {
      immediate.push("Ask about safe parking programs, vehicle-based shelter programs and alternatives to sleeping in a vehicle.");
    }

    if (data.housingStatus === "temporary") {
      immediate.push("Determine how long your temporary living arrangement is available and seek housing assistance before it ends.");
    }

    if (data.housingStatus === "shelter") {
      immediate.push("Ask shelter staff about housing case management, referrals and a plan for moving into permanent housing.");
    }

    if (data.housingStatus === "at-risk") {
      immediate.push("Seek rental assistance, eviction prevention, landlord mediation and legal support before losing housing.");
    }

    if (data.housingStatus === "housed") {
      immediate.push("Identify the specific housing stability problem and seek prevention assistance before it worsens.");
    }

    const urgentMessages = {
      shelter: "You indicated that you need somewhere safe to stay. Prioritize emergency shelter and immediate housing assistance.",
      safety: "Prioritize your personal safety. If you are in immediate danger, contact emergency services or move to a safer location if possible.",
      food: "Seek emergency food assistance through local food banks and community meal programs.",
      transportation: "Ask providers about transportation assistance for housing appointments and applications.",
      childcare: "Ask about childcare assistance and programs that accommodate households with children.",
      documents: "Identify missing documents and ask providers what alternative documentation they accept.",
      storage: "Ask about emergency storage assistance and help protecting belongings during homelessness.",
      legal: "Seek free legal aid or tenant advocacy for housing-related legal issues.",
      health: "Connect with accessible healthcare or community health services as needed."
    };

    data.urgentNeeds.forEach(function (need) {
      if (urgentMessages[need]) immediate.push(urgentMessages[need]);
    });

    if (immediate.length === 0) {
      immediate.push("Identify the most time-sensitive issue affecting your ability to obtain or maintain housing.");
    }

    // HOUSING PATHWAYS

    housing.push("Explore subsidized housing, public housing, income-restricted rentals and Housing Choice Voucher opportunities. Waiting lists and availability vary.");

    if (data.children === "yes") {
      housing.push("Explore family-focused housing resources, family shelter, family rapid rehousing and transitional housing.");
    }

    if (data.disability === "yes") {
      housing.push("Explore accessible housing, supportive housing, disability-related accommodations and programs serving people with disabilities.");
    }

    if (data.income <= 0 || data.incomeType === "none") {
      housing.push("Ask subsidized housing providers whether they accept zero-income households and what documentation they require.");
    } else {
      housing.push("Compare your household income with the published income limits for each housing program or property.");
    }

    if (["at-risk", "housed"].includes(data.housingStatus)) {
      housing.push("Investigate homelessness prevention, rental assistance, utility assistance and eviction prevention.");
    }

    // BARRIERS AND SOLUTIONS

    const barrierMessages = {
      credit: "Ask about alternative screening criteria, rental references, guarantors or individualized consideration.",
      eviction: "Seek tenant legal aid and ask whether the eviction record can be corrected, sealed or explained with supporting documentation where legally available.",
      criminal: "Ask about individualized screening, appeal procedures, rehabilitation documentation and programs with less restrictive screening.",
      "rental-history": "Prepare alternative references, proof of payments and letters documenting your housing history.",
      "income-requirements": "Prioritize subsidized housing and programs with income limits rather than market-rate properties requiring high income multiples.",
      deposit: "Ask about deposit assistance, move-in grants, nonprofit assistance and programs that help with moving costs.",
      identification: "Contact document assistance providers about replacing identification and other required paperwork."
    };

    data.barriers.forEach(function (barrier) {
      if (barrierMessages[barrier]) barrierSolutions.push(barrierMessages[barrier]);
    });

    if (barrierSolutions.length === 0) {
      barrierSolutions.push("Prepare a housing application packet with identification, income documentation, references and household information.");
    }

    // NEXT STEPS

    nextSteps.push("Contact the relevant housing access or navigation provider in your area.");
    nextSteps.push("Ask to be screened for every potentially relevant housing and assistance pathway.");
    nextSteps.push("Gather available documents and identify missing paperwork.");
    nextSteps.push("Ask providers about eligibility, application requirements, waitlists, funding and alternative options.");
    nextSteps.push("Keep a record of contacts, referrals, applications and follow-up dates.");

    // BUILD THE ACTION PLAN

    const title = document.createElement("h2");
    title.textContent = "Your Housing Action Plan";
    results.appendChild(title);

    const intro = document.createElement("p");
    intro.textContent = "Your answers have been used to organize recommended actions and identify potentially relevant resources.";
    results.appendChild(intro);

    const locationInfo = document.createElement("p");
    locationInfo.textContent =
      "Search location: " + data.location +
      " | Household size: " + data.householdSize +
      " | Monthly income: $" + data.income.toLocaleString("en-US");
    results.appendChild(locationInfo);

    results.appendChild(createSection(
      "1. Immediate Priorities",
      immediate,
      "Address these needs first."
    ));

    results.appendChild(createSection(
      "2. Housing Pathways to Explore",
      housing,
      "These are potential options to investigate. Requirements and availability vary."
    ));

    results.appendChild(createSection(
      "3. Barriers & Possible Solutions",
      barrierSolutions,
      "These suggestions may help you navigate common housing application barriers."
    ));

    results.appendChild(createSection(
      "4. Your Next Steps",
      nextSteps,
      "Use these steps to organize your housing search."
    ));

    // MATCH EXISTING RESOURCE DIRECTORY

    const resourceHeading = document.createElement("h3");
    resourceHeading.textContent = "Resources That May Match Your Needs";
    results.appendChild(resourceHeading);

    const resourceIntro = document.createElement("p");
    resourceIntro.textContent =
      "These resources come from HOMEWARD AI's directory and were selected using your answers and the service areas currently listed.";
    results.appendChild(resourceIntro);

    const resourceList =
      typeof housingResources !== "undefined" && Array.isArray(housingResources)
        ? housingResources
        : [];

    const relevantIds = getRelevantResourceIds(data);

    const matchedResources = resourceList.filter(function (resource) {
      return (
        relevantIds.has(resource.id) &&
        locationMatches(resource.area || "", data.location)
      );
    });

    if (matchedResources.length > 0) {
      matchedResources.forEach(function (resource) {
        results.appendChild(createResourceCard(resource));
      });
    } else {
      const noResults = document.createElement("p");
      noResults.textContent =
        "No matching resources in the current directory were found for this location and set of answers. This does not mean help is unavailable. Contact a local 211 service or housing access agency to identify resources in your area.";
      results.appendChild(noResults);
    }

    const disclaimer = document.createElement("p");
    disclaimer.className = "assessment-disclaimer";
    disclaimer.textContent =
      "Important: Resource matches are suggestions, not confirmed eligibility or placement. Program requirements, funding, service areas and availability can change. Contact each provider to verify current information. Resource listings may not include every available service.";
    results.appendChild(disclaimer);

    results.style.display = "block";
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
