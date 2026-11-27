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

  function getCheckedValues(name) {
    return Array.from(
      form.querySelectorAll('input[name="' + name + '"]:checked')
    ).map(function (input) {
      return input.value;
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    results.innerHTML = "";

    const housingStatus = form.querySelector("#housingStatus").value;
    const location = form.querySelector("#location").value.trim();
    const householdSize = Number(form.querySelector("#householdSize").value);
    const children = form.querySelector("#children").value;
    const disability = form.querySelector("#disability").value;
    const income = Number(form.querySelector("#income").value);
    const incomeType = form.querySelector("#incomeType").value;
    const barriers = getCheckedValues("barriers");
    const urgentNeeds = getCheckedValues("urgentNeeds");

    const immediate = [];
    const housing = [];
    const barrierSolutions = [];
    const nextSteps = [];

    // IMMEDIATE PRIORITIES

    if (
      housingStatus === "unsheltered" ||
      housingStatus === "vehicle" ||
      housingStatus === "temporary" ||
      housingStatus === "shelter"
    ) {
      immediate.push(
        "Contact your local Coordinated Entry system or homeless access point to request an assessment and learn about available shelter, housing programs and prioritization."
      );

      immediate.push(
        "Ask specifically about emergency shelter, family shelter if applicable, motel or temporary placement programs, rapid rehousing and housing navigation."
      );
    }

    if (housingStatus === "unsheltered") {
      immediate.push(
        "Prioritize immediate safety, access to basic necessities and safe alternatives to sleeping outside."
      );
    }

    if (housingStatus === "vehicle") {
      immediate.push(
        "Ask local outreach providers about safe parking programs, vehicle-based shelter programs and alternatives to sleeping in a vehicle."
      );
    }

    if (housingStatus === "temporary") {
      immediate.push(
        "Clarify how long your current temporary arrangement is available and whether you need an emergency housing referral before it ends."
      );
    }

    if (housingStatus === "shelter") {
      immediate.push(
        "Ask shelter staff about housing case management, Coordinated Entry referrals, rapid rehousing and exit-planning assistance."
      );
    }

    if (housingStatus === "at-risk") {
      immediate.push(
        "Seek homelessness prevention assistance before losing housing, including rental assistance, landlord mediation, legal aid and emergency financial assistance."
      );
    }

    if (housingStatus === "housed") {
      immediate.push(
        "Identify the specific housing instability issue and seek prevention, utility assistance, rental support or legal advocacy before the situation worsens."
      );
    }

    if (urgentNeeds.includes("shelter")) {
      immediate.push(
        "You indicated that you need somewhere safe to stay. Prioritize emergency shelter and immediate housing assistance."
      );
    }

    if (urgentNeeds.includes("safety")) {
      immediate.push(
        "Prioritize your personal safety. If you are in immediate danger, contact emergency services or move to a safer location if possible."
      );
    }

    if (urgentNeeds.includes("food")) {
      immediate.push(
        "Seek emergency food assistance through local food banks, community meal programs and public benefits resources."
      );
    }

    if (urgentNeeds.includes("health")) {
      immediate.push(
        "Connect with accessible healthcare, community clinics or behavioral health services as needed."
      );
    }

    if (urgentNeeds.includes("transportation")) {
      immediate.push(
        "Ask housing providers about transportation assistance for appointments, housing applications, shelter access and document collection."
      );
    }

    if (urgentNeeds.includes("childcare")) {
      immediate.push(
        "Ask about childcare assistance, subsidized childcare and programs that accommodate households with children during housing appointments."
      );
    }

    if (urgentNeeds.includes("documents")) {
      immediate.push(
        "Identify missing documents and ask housing providers what alternative documentation they accept while replacements are obtained."
      );
    }

    if (urgentNeeds.includes("storage")) {
      immediate.push(
        "Ask about emergency storage assistance, moving support and programs that help preserve belongings during homelessness."
      );
    }

    if (urgentNeeds.includes("legal")) {
      immediate.push(
        "Seek free legal aid or tenant advocacy services for housing-related legal issues."
      );
    }

    if (immediate.length === 0) {
      immediate.push(
        "Review your housing stability and identify the most time-sensitive issue that could prevent you from obtaining or maintaining housing."
      );
    }

    // HOUSING PATHWAYS

    housing.push(
      "Explore subsidized housing, income-restricted housing, public housing and Housing Choice Voucher opportunities. Waitlists and availability vary."
    );

    housing.push(
      "Ask local housing providers whether they offer housing navigation, application assistance or referrals to housing programs."
    );

    if (children === "yes") {
      housing.push(
        "Prioritize family-focused housing resources, family shelters, family rapid rehousing and programs serving households with children."
      );

      housing.push(
        "Ask whether family-specific housing programs, prevention programs or family reunification services have additional eligibility pathways."
      );
    }

    if (disability === "yes") {
      housing.push(
        "Explore disability-accessible housing, supportive housing, disability-related housing accommodations and programs serving people with disabilities."
      );

      housing.push(
        "Ask housing providers about reasonable accommodations, accessible units and whether disability-related documentation is required."
      );
    }

    if (income === 0 || incomeType === "none") {
      housing.push(
        "Look for housing programs that do not require earned income, including subsidized programs, supportive housing and programs accepting eligible public benefits."
      );

      housing.push(
        "Ask agencies whether zero income is accepted and whether income documentation can be replaced with a zero-income declaration."
      );
    } else {
      housing.push(
        "Explore income-based rent programs and calculate whether your income meets the specific program's income limits."
      );
    }

    if (housingStatus === "at-risk" || housingStatus === "housed") {
      housing.push(
        "Investigate homelessness prevention, rental assistance, eviction prevention and utility assistance programs before pursuing shelter pathways."
      );
    }

    // BARRIERS AND SOLUTIONS

    if (barriers.includes("credit")) {
      barrierSolutions.push(
        "Ask landlords and housing programs about alternative screening criteria, rental references, guarantors or individualized consideration."
      );
    }

    if (barriers.includes("eviction")) {
      barrierSolutions.push(
        "Seek tenant legal aid, review whether the eviction record can be corrected or sealed where legally available, and prepare an explanation with supporting documentation."
      );
    }

    if (barriers.includes("criminal")) {
      barrierSolutions.push(
        "Ask about individualized screening, rehabilitation documentation, appeal procedures and housing programs with less restrictive screening."
      );
    }

    if (barriers.includes("rental-history")) {
      barrierSolutions.push(
        "Build an application packet using alternative references, proof of payments, letters of support and other evidence of housing stability."
      );
    }

    if (barriers.includes("income-requirements")) {
      barrierSolutions.push(
        "Prioritize subsidized housing and programs with income limits rather than market-rate properties requiring high income multiples."
      );
    }

    if (barriers.includes("deposit")) {
      barrierSolutions.push(
        "Search for deposit assistance, move-in grants, flexible housing programs, nonprofit assistance and landlord programs accepting reduced move-in costs."
      );
    }

    if (barriers.includes("identification")) {
      barrierSolutions.push(
        "Contact local document assistance providers to obtain replacement identification, birth certificates, Social Security documents or other required paperwork."
      );
    }

    if (
      barriers.length === 0 ||
      barriers.includes("none")
    ) {
      barrierSolutions.push(
        "Prepare a complete housing application packet including identification, income documentation, references and a household summary."
      );
    }

    // PRIORITIZED NEXT STEPS

    nextSteps.push(
      "Step 1: Contact your local housing access system or housing navigation agency and explain your current housing situation."
    );

    nextSteps.push(
      "Step 2: Request screening for every relevant pathway, including emergency assistance, prevention, rapid rehousing, supportive housing and subsidized housing."
    );

    nextSteps.push(
      "Step 3: Gather available documents and identify any missing items that could delay applications."
    );

    nextSteps.push(
      "Step 4: Address the barriers identified in your assessment and ask providers about exceptions, accommodations or alternative documentation."
    );

    nextSteps.push(
      "Step 5: Keep a record of agency contacts, applications, referrals, waitlists, follow-up dates and decisions."
    );

    // BUILD RESULTS

    const title = document.createElement("h2");
    title.textContent = "Your Housing Action Plan";
    results.appendChild(title);

    const intro = document.createElement("p");
    intro.textContent =
      "Based on the information you provided, HOMEWARD AI has organized your recommended actions by priority.";
    results.appendChild(intro);

    const locationInfo = document.createElement("p");
    locationInfo.textContent =
      "Search location: " + location +
      " | Household size: " + householdSize +
      " | Monthly income: $" + income.toLocaleString("en-US");
    results.appendChild(locationInfo);

    results.appendChild(
      createSection(
        "1. Immediate Priorities",
        immediate,
        "These are the needs that should be addressed first based on your current circumstances."
      )
    );

    results.appendChild(
      createSection(
        "2. Housing Pathways to Explore",
        housing,
        "These are potential housing options to investigate. Eligibility, funding and availability must be verified with each provider."
      )
    );

    results.appendChild(
      createSection(
        "3. Barriers & Possible Solutions",
        barrierSolutions,
        "These suggestions are intended to help you work around common application and housing barriers."
      )
    );

    results.appendChild(
      createSection(
        "4. Your Next Steps",
        nextSteps,
        "Use these steps to organize your housing search and track your progress."
      )
    );

    const disclaimer = document.createElement("p");
    disclaimer.className = "assessment-disclaimer";
    disclaimer.textContent =
      "Important: This assessment provides general housing navigation guidance. It does not confirm program eligibility, availability, waitlist status or placement. Housing programs and requirements vary by location.";
    results.appendChild(disclaimer);

    results.style.display = "block";
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
