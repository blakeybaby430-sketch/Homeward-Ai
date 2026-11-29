
(function () {
  const container = document.getElementById("document-center");

  if (!container) return;

  const STORAGE_KEY = "homewardDocumentChecklist";

  const documentGroups = [
    {
      title: "1. Identity Documents",
      description:
        "Documents that may help verify who you are and establish household identity.",
      documents: [
        {
          id: "photo-id",
          name: "Government-issued photo ID",
          purpose:
            "May be requested to verify the identity of an adult household member.",
          guidance:
            "If your ID is lost or expired, contact your state DMV about replacement or renewal options. Ask whether reduced-fee or fee-waiver options are available. Some programs may accept alternative identity documents."
        },
        {
          id: "social-security-card",
          name: "Social Security card or number verification",
          purpose:
            "Some housing programs request Social Security information for household members.",
          guidance:
            "You can request a replacement Social Security card through the Social Security Administration. Ask the housing provider whether another form of verification is acceptable. Never enter your full Social Security number into this checklist."
        },
        {
          id: "birth-certificates",
          name: "Birth certificates",
          purpose:
            "May be requested to verify the identity, age, or household relationship of children.",
          guidance:
            "Contact the vital records office in the state or county where the birth occurred. Ask about ordering a certified replacement and available fee-waiver options."
        },
        {
          id: "household-identity",
          name: "Identity documents for other household members",
          purpose:
            "Other adults or household members may need to provide identity verification.",
          guidance:
            "Ask the housing provider which documents are accepted for each household member. Requirements can vary by program and household circumstances."
        }
      ]
    },
    {
      title: "2. Income and Benefits",
      description:
        "Proof of money coming into your household, including benefits and income that may be irregular.",
      documents: [
        {
          id: "pay-stubs",
          name: "Recent pay stubs",
          purpose:
            "May be used to verify employment income and how frequently you are paid.",
          guidance:
            "Ask your employer or payroll department for copies. If you recently started working or do not receive pay stubs, ask the housing provider what alternative verification it accepts."
        },
        {
          id: "employment-letter",
          name: "Employment verification letter",
          purpose:
            "May confirm your employer, job status, hours, and wages.",
          guidance:
            "Ask your employer for a signed letter showing the information the housing program requires. If you are self-employed, ask what business or income records may be accepted instead."
        },
        {
          id: "ssi-ssdi",
          name: "SSI or SSDI benefit verification",
          purpose:
            "May verify disability-related Social Security income.",
          guidance:
            "You can request a benefit verification letter through your Social Security account or contact the Social Security Administration. Ask whether a recent benefits statement is sufficient."
        },
        {
          id: "social-security-income",
          name: "Social Security or retirement benefit statement",
          purpose:
            "May verify retirement or other Social Security income.",
          guidance:
            "Request a current benefit verification letter or statement from the Social Security Administration."
        },
        {
          id: "calworks-benefits",
          name: "CalWORKs or public assistance verification",
          purpose:
            "May verify public assistance benefits or household participation.",
          guidance:
            "Check your county benefits account or contact your county social services office. In California, BenefitsCal may provide access to benefit information."
        },
        {
          id: "unemployment",
          name: "Unemployment benefit verification",
          purpose:
            "May verify unemployment payments or a claim status.",
          guidance:
            "Check your state unemployment account or contact the unemployment agency. If benefits have ended, ask whether an award or closure notice is useful."
        },
        {
          id: "child-support",
          name: "Child support documentation",
          purpose:
            "May verify child support received or paid, depending on program rules.",
          guidance:
            "Ask the relevant child support agency about obtaining a payment history or case statement. If no support is received, ask the housing provider whether a written explanation is accepted."
        },
        {
          id: "bank-statements",
          name: "Bank statements or account records",
          purpose:
            "Some programs request account statements or records to verify assets or income.",
          guidance:
            "Ask the housing provider exactly which statements and date ranges are required. Do not assume every program requires bank statements."
        },
        {
          id: "no-income",
          name: "No-income statement or income explanation",
          purpose:
            "May help explain how household expenses are being covered when no income is received.",
          guidance:
            "Ask the program whether it has a no-income declaration form. Some programs may ask about gifts, support from others, or other resources. Explain your circumstances honestly and ask what documentation is acceptable."
        }
      ]
    },
    {
      title: "3. Housing History",
      description:
        "Information that may help establish previous housing, rental history, or current housing circumstances.",
      documents: [
        {
          id: "rental-history",
          name: "Previous rental history",
          purpose:
            "May help verify prior addresses, landlords, or rental arrangements.",
          guidance:
            "Write down previous addresses and approximate dates. If you do not remember exact dates or cannot contact a former landlord, explain that to the housing provider."
        },
        {
          id: "landlord-contact",
          name: "Previous landlord contact information",
          purpose:
            "Some rental applications request landlord references or rental verification.",
          guidance:
            "Gather contact information if available. If a previous landlord is unavailable or you do not have rental history, ask whether an alternative reference or explanation can be accepted."
        },
        {
          id: "eviction-records",
          name: "Eviction or court paperwork, if applicable",
          purpose:
            "May help explain a past eviction, pending case, or housing-related legal issue.",
          guidance:
            "Keep copies of notices, court papers, dismissal orders, settlement agreements, or payment records if available. Contact a tenant legal aid organization if you need help understanding court documents."
        },
        {
          id: "current-housing",
          name: "Current housing situation documentation",
          purpose:
            "May help explain where you are staying and whether your housing is temporary or unstable.",
          guidance:
            "Ask the program what it accepts. Depending on the situation, a shelter record, hotel receipt, written statement, or letter from a service provider may help. Not every program accepts the same evidence."
        }
      ]
    },
    {
      title: "4. Homelessness and Housing Instability",
      description:
        "Some programs require documentation of homelessness or housing instability. The accepted evidence varies considerably.",
      documents: [
        {
          id: "homelessness-verification",
          name: "Homelessness verification or service-provider letter",
          purpose:
            "May establish eligibility for certain homelessness assistance programs.",
          guidance:
            "Contact a shelter, outreach worker, coordinated entry provider, or housing navigator. Ask what documentation they can provide and whether the program has specific verification rules."
        },
        {
          id: "shelter-records",
          name: "Shelter, outreach, or temporary housing records",
          purpose:
            "May help document shelter stays, outreach contact, or temporary living arrangements.",
          guidance:
            "Ask the shelter or service provider for a record or letter showing relevant dates. If you have not stayed in a shelter, ask what other forms of documentation may be accepted."
        },
        {
          id: "housing-loss",
          name: "Documentation of housing loss or displacement",
          purpose:
            "May help explain why your household lost housing or is at risk of losing it.",
          guidance:
            "Keep notices, correspondence, court documents, or other records if available. If you do not have paperwork, ask the program whether a written explanation or third-party verification is acceptable."
        }
      ]
    },
    {
      title: "5. Household and Family Documents",
      description:
        "Additional information that may be requested when applying as a household or family.",
      documents: [
        {
          id: "custody-documents",
          name: "Custody or guardianship paperwork, if applicable",
          purpose:
            "May help establish household relationships or legal responsibility for children.",
          guidance:
            "Ask whether court orders, guardianship documents, school records, or other alternatives are accepted. Do not assume a custody order is required for every application."
        },
        {
          id: "school-records",
          name: "School or dependent verification, if requested",
          purpose:
            "May help verify household composition or dependent status.",
          guidance:
            "Ask the school or relevant agency for a letter or record if needed. Confirm with the housing provider before requesting documents."
        }
      ]
    },
    {
      title: "6. Disability and Accessibility",
      description:
        "These documents should only be requested when relevant to a program requirement or an accommodation request.",
      documents: [
        {
          id: "disability-verification",
          name: "Disability verification, if required",
          purpose:
            "Some disability-specific programs may require limited verification of disability-related eligibility.",
          guidance:
            "Ask the program what information it actually needs. Do not provide full medical records unless specifically required and appropriate. Some accommodation requests can be supported by limited documentation."
        },
        {
          id: "accommodation-request",
          name: "Reasonable accommodation request, if applicable",
          purpose:
            "May help explain a disability-related change needed to access housing, an application process, or a program.",
          guidance:
            "Describe the accommodation needed and how it relates to a disability. Ask the housing provider about its process and what supporting information, if any, is necessary."
        }
      ]
    }
  ];

  let savedProgress = {};

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    savedProgress = stored ? JSON.parse(stored) : {};

    if (
      !savedProgress ||
      typeof savedProgress !== "object" ||
      Array.isArray(savedProgress)
    ) {
      savedProgress = {};
    }
  } catch (error) {
    savedProgress = {};
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedProgress)
      );

      saveMessage.textContent = "Your checklist progress has been saved on this device.";
    } catch (error) {
      saveMessage.textContent =
        "Your browser could not save this progress. Check your browser storage settings.";
    }

    updateProgress();
  }

  const intro = createElement("div", "document-intro");

  intro.appendChild(
    createElement(
      "p",
      "",
      "Every housing provider has different requirements. This checklist is a preparation tool, not a list of documents that every applicant must provide."
    )
  );

  intro.appendChild(
    createElement(
      "p",
      "",
      "You do not need every document to begin asking for help. If something is missing, contact the housing provider and ask what alternatives it accepts."
    )
  );

  const privacyNotice = createElement("div", "document-privacy");
  privacyNotice.appendChild(
    createElement("strong", "", "Your privacy matters.")
  );
  privacyNotice.appendChild(
    createElement(
      "p",
      "",
      "This checklist only saves your document-status selections in this browser. Do not enter Social Security numbers, account numbers, medical details, or other sensitive information. Your checklist is not uploaded to HOMEWARD AI."
    )
  );

  const progressSection = createElement("div", "document-progress");
  const progressHeading = createElement("h3", "", "Your preparation progress");
  const progressText = createElement("p", "document-progress-text", "");
  const progressBar = createElement("progress", "document-progress-bar");
  progressBar.max = 100;
  progressBar.value = 0;
  progressBar.setAttribute("aria-label", "Document preparation progress");

  progressSection.appendChild(progressHeading);
  progressSection.appendChild(progressText);
  progressSection.appendChild(progressBar);

  const checklist = createElement("div", "document-checklist");

  const saveMessage = createElement(
    "p",
    "document-save-message",
    "Your progress will be saved automatically on this device."
  );
  saveMessage.setAttribute("aria-live", "polite");

  const helpSection = createElement("div", "document-help");
  helpSection.appendChild(
    createElement("h3", "", "Missing a document? Start here.")
  );

  helpSection.appendChild(
    createElement(
      "p",
      "",
      "You may still be able to apply for housing or receive assistance if you are missing paperwork. Ask the housing provider what alternatives it accepts before assuming you are ineligible."
    )
  );

  const helpList = createElement("ul");

  [
    "Ask whether another form of identification or verification is accepted.",
    "Ask whether the agency can help you obtain the document.",
    "Ask whether a written explanation or third-party verification is acceptable.",
    "Ask whether you can begin an application while replacement documents are being obtained.",
    "Ask whether there are fee waivers, free copies, or assistance with replacement costs.",
    "Keep a record of who you contacted and what they told you."
  ].forEach(function (item) {
    helpList.appendChild(createElement("li", "", item));
  });

  helpSection.appendChild(helpList);

  const importantReminder = createElement(
    "p",
    "document-reminder",
    "Important: Never delay contacting a housing program simply because you do not have every document. Requirements and acceptable alternatives must be confirmed directly with the program."
  );

  container.replaceChildren(
    intro,
    privacyNotice,
    progressSection,
    checklist,
    saveMessage,
    helpSection,
    importantReminder
  );

  function updateProgress() {
    const allDocuments = documentGroups.reduce(
      function (items, group) {
        return items.concat(group.documents);
      },
      []
    );

    const total = allDocuments.length;

    const prepared = allDocuments.filter(function (item) {
      return savedProgress[item.id] === "have";
    }).length;

    const notRequired = allDocuments.filter(function (item) {
      return savedProgress[item.id] === "not-required";
    }).length;

    const needToGet = allDocuments.filter(function (item) {
      return savedProgress[item.id] === "missing";
    }).length;

    const reviewed = prepared + notRequired + needToGet;
    const percentage = total
      ? Math.round((reviewed / total) * 100)
      : 0;

    progressText.textContent =
      prepared + " have | " +
      needToGet + " need to get | " +
      notRequired + " not required | " +
      (total - reviewed) + " not reviewed";

    progressBar.value = percentage;
    progressBar.textContent = percentage + "% reviewed";
  }

  documentGroups.forEach(function (group) {
    const groupSection = createElement(
      "section",
      "document-group"
    );

    groupSection.appendChild(
      createElement("h3", "", group.title)
    );

    groupSection.appendChild(
      createElement("p", "document-group-description", group.description)
    );

    group.documents.forEach(function (item) {
      const itemCard = createElement(
        "article",
        "document-item feature-card"
      );

      const itemHeading = createElement(
        "h4",
        "",
        item.name
      );

      const purpose = createElement(
        "p",
        "document-purpose",
        item.purpose
      );

      const guidance = createElement(
        "p",
        "document-guidance",
        item.guidance
      );

      const statusLabel = createElement(
        "label",
        "",
        "Your status"
      );

      const statusSelect = document.createElement("select");
      statusSelect.id = "document-status-" + item.id;
      statusSelect.setAttribute(
        "aria-label",
        "Status for " + item.name
      );

      const choices = [
        { value: "", label: "Not reviewed yet" },
        { value: "have", label: "I have this document" },
        { value: "missing", label: "I need to get this document" },
        { value: "not-required", label: "Not applicable to me" }
      ];

      choices.forEach(function (choice) {
        const option = document.createElement("option");
        option.value = choice.value;
        option.textContent = choice.label;
        statusSelect.appendChild(option);
      });

      statusSelect.value = savedProgress[item.id] || "";

      statusLabel.htmlFor = statusSelect.id;

      statusSelect.addEventListener("change", function () {
        savedProgress[item.id] = statusSelect.value;
        saveProgress();
      });

      itemCard.appendChild(itemHeading);
      itemCard.appendChild(purpose);
      itemCard.appendChild(statusLabel);
      itemCard.appendChild(statusSelect);
      itemCard.appendChild(guidance);

      groupSection.appendChild(itemCard);
    });

    checklist.appendChild(groupSection);
  });

  updateProgress();

})();
