
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("housing-assessment");

  if (!container) {
    console.error("HOMEWARD AI: Assessment container not found.");
    return;
  }

  const resources = typeof housingResources !== "undefined"
    ? housingResources
    : [];

  const questions = [
    {
      id: "safety",
      title: "Where will you sleep tonight?",
      description: "This helps us identify urgent housing options first.",
      options: [
        { value: "no-safe-place", label: "I don't have a safe place to sleep." },
        { value: "temporary", label: "I'm staying somewhere temporarily." },
        { value: "shelter", label: "I'm currently in a shelter." },
        { value: "stable", label: "I have a place to stay for now." }
      ]
    },
    {
      id: "household",
      title: "Who needs housing with you?",
      description: "Choose the option that best describes your household.",
      options: [
        { value: "children", label: "I'm a parent or caregiver with children." },
        { value: "adult", label: "I'm an adult seeking housing alone." },
        { value: "multiple", label: "I'm seeking housing with other adults." }
      ]
    },
    {
      id: "accessibility",
      title: "Do you need accessible housing or disability-related support?",
      description: "You do not need to share a diagnosis or medical information.",
      options: [
        { value: "yes", label: "Yes, accessibility or disability support is needed." },
        { value: "no", label: "No." },
        { value: "unsure", label: "I'm not sure." }
      ]
    },
    {
      id: "income",
      title: "What best describes your household income?",
      description: "Include recurring benefits or assistance if applicable.",
      options: [
        { value: "none", label: "No current income." },
        { value: "limited", label: "Limited or irregular income." },
        { value: "regular", label: "Regular income or benefits." },
        { value: "prefer-not", label: "I'd rather not answer." }
      ]
    },
    {
      id: "needs",
      title: "What kind of help do you need?",
      description: "You can select more than one.",
      multiple: true,
      options: [
        { value: "shelter", label: "Emergency shelter or a safe place tonight." },
        { value: "permanent", label: "Permanent or affordable housing." },
        { value: "moveIn", label: "Deposits, rent, or moving costs." },
        { value: "utilities", label: "Utility bills or utility deposits." },
        { value: "legal", label: "Tenant rights or legal help." },
        { value: "transportation", label: "Transportation assistance." }
      ]
    },
    {
      id: "survivor",
      title: "Would confidential survivor support be helpful?",
      description: "This question is optional. You do not need to explain anything about your circumstances.",
      options: [
        { value: "yes", label: "Yes, please show confidential support resources." },
        { value: "no", label: "No." },
        { value: "skip", label: "Skip this question." }
      ]
    }
  ];

  const answers = {};
  let currentQuestion = 0;

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderQuestion() {
    container.replaceChildren();

    const question = questions[currentQuestion];

    const heading = makeElement("h3", "", question.title);
    const description = makeElement("p", "assessment-description", question.description);
    const progress = makeElement(
      "p",
      "assessment-progress",
      "Question " + (currentQuestion + 1) + " of " + questions.length
    );

    const progressBar = makeElement("progress", "assessment-progress-bar");
    progressBar.max = questions.length;
    progressBar.value = currentQuestion + 1;
    progressBar.setAttribute("aria-label", "Assessment progress");

    container.append(progress, progressBar, heading, description);

    const options = makeElement("div", "assessment-options");

    question.options.forEach(function (option) {
      const label = makeElement("label", "assessment-option");
      const input = document.createElement("input");

      input.type = question.multiple ? "checkbox" : "radio";
      input.name = question.id;
      input.value = option.value;

      if (question.multiple) {
        input.checked = (answers[question.id] || []).includes(option.value);
      } else {
        input.checked = answers[question.id] === option.value;
      }

      label.append(input, document.createTextNode(" " + option.label));
      options.appendChild(label);
    });

    container.appendChild(options);

    const navigation = makeElement("div", "assessment-navigation");

    if (currentQuestion > 0) {
      const backButton = makeElement("button", "assessment-button secondary", "Back");
      backButton.type = "button";
      backButton.addEventListener("click", function () {
        saveAnswers();
        currentQuestion--;
        renderQuestion();
      });
      navigation.appendChild(backButton);
    }

    const nextButton = makeElement(
      "button",
      "assessment-button",
      currentQuestion === questions.length - 1 ? "See my next steps" : "Continue"
    );

    nextButton.type = "button";
    nextButton.addEventListener("click", function () {
      if (!saveAnswers()) return;

      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        renderResults();
      }
    });

    navigation.appendChild(nextButton);
    container.appendChild(navigation);

    const privacy = makeElement(
      "p",
      "assessment-privacy",
      "Your answers are used in this browser to create your results. This assessment does not send or save your answers."
    );

    container.appendChild(privacy);
  }

  function saveAnswers() {
    const question = questions[currentQuestion];

    if (question.multiple) {
      const selected = Array.from(
        container.querySelectorAll('input[name="' + question.id + '"]:checked')
      ).map(input => input.value);

      if (!selected.length) {
        alert("Please select at least one option to continue.");
        return false;
      }

      answers[question.id] = selected;
    } else {
      const selected = container.querySelector(
        'input[name="' + question.id + '"]:checked'
      );

      if (!selected) {
        alert("Please select an answer to continue.");
        return false;
      }

      answers[question.id] = selected.value;
    }

    return true;
  }

  function getRecommendedResources() {
    const recommendedIds = new Set();

    function add(ids) {
      ids.forEach(id => recommendedIds.add(id));
    }

    if (answers.safety === "no-safe-place" || answers.safety === "temporary") {
      add([
        "sacramento-211",
        "next-move-family-shelter",
        "weave-safehouse",
        "my-sisters-house",
        "sacramento-family-justice-center",
        "voa-family-transitional-housing"
      ]);
    }

    if (answers.household === "children") {
      add([
        "calworks-homeless-assistance",
        "calworks-housing-support",
        "next-move-family-shelter",
        "voa-family-transitional-housing",
        "shra-waitlists"
      ]);
    }

    if (answers.accessibility === "yes" || answers.accessibility === "unsure") {
      add([
        "shelter-plus-care",
        "ril-accessible-housing",
        "sacramento-211"
      ]);
    }

    if (answers.income === "none") {
      add([
        "sacramento-general-assistance",
        "calworks-homeless-assistance",
        "calworks-housing-support",
        "sacramento-211"
      ]);
    }

    const needMap = {
      shelter: [
        "sacramento-211",
        "next-move-family-shelter",
        "weave-safehouse",
        "my-sisters-house"
      ],
      permanent: [
        "shra-waitlists",
        "shelter-plus-care",
        "cada-affordable-housing",
        "shra-affordable-rentals"
      ],
      moveIn: [
        "calworks-homeless-assistance",
        "calworks-housing-support",
        "shelter-inc-deposit-assistance",
        "sacramento-family-justice-center"
      ],
      utilities: [
        "community-resource-project-heap",
        "salvation-army-utility-rental"
      ],
      legal: [
        "renters-helpline",
        "legal-services-northern-california",
        "unlawful-detainer-advisory-clinic"
      ],
      transportation: [
        "sacramento-211"
      ]
    };

    (answers.needs || []).forEach(function (need) {
      add(needMap[need] || []);
    });

    if (answers.survivor === "yes") {
      add([
        "weave-safehouse",
        "my-sisters-house",
        "sacramento-family-justice-center"
      ]);
    }

    return resources.filter(resource => recommendedIds.has(resource.id));
  }

  function renderResults() {
    container.replaceChildren();

    const heading = makeElement("h2", "", "Your HOMEWARD AI Next Steps");
    const introduction = makeElement(
      "p",
      "",
      "Based on your answers, here are resources that may help. These are starting points, not guarantees of eligibility or availability."
    );

    container.append(heading, introduction);

    if (answers.safety === "no-safe-place") {
      const urgent = makeElement(
        "div",
        "assessment-urgent",
        "Immediate need: You indicated that you do not have a safe place to sleep tonight. Contact 211 for current local shelter referrals. If you are in immediate danger, call 911."
      );
      container.appendChild(urgent);
    }

    if (answers.survivor === "yes") {
      const privacyNotice = makeElement(
        "p",
        "assessment-privacy",
        "For your safety, consider whether this device or browser history is monitored. Use a safer device if needed. Contact a confidential advocate before sharing identifying information."
      );
      container.appendChild(privacyNotice);
    }

    const recommended = getRecommendedResources();

    if (!recommended.length) {
      container.appendChild(
        makeElement("p", "", "No matching resources were found in the current directory. Contact 211 for additional local referrals.")
      );
    } else {
      container.appendChild(
        makeElement("h3", "", "Resources to explore (" + recommended.length + ")")
      );

      recommended.forEach(function (resource) {
        const card = makeElement("article", "resource-card");
        card.appendChild(makeElement("h4", "", resource.name));

        if (resource.description) {
          card.appendChild(makeElement("p", "", resource.description));
        }

        if (resource.whoItMayHelp) {
          card.appendChild(makeElement("p", "", "Who it may help: " + resource.whoItMayHelp));
        }

        if (resource.howToAccess) {
          card.appendChild(makeElement("p", "", "How to access: " + resource.howToAccess));
        }

        if (resource.phone) {
          card.appendChild(makeElement("p", "", "Phone: " + resource.phone));
        }

        if (resource.status) {
          card.appendChild(makeElement("p", "", "Access information: " + resource.status));
        }

        if (resource.applicationUrl) {
          const link = makeElement("a", "", "Application or access information");
          link.href = resource.applicationUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.appendChild(link);
        }

        if (resource.sourceUrl) {
          const source = makeElement("a", "", "Official source website");
          source.href = resource.sourceUrl;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          card.appendChild(source);
        }

        container.appendChild(card);
      });
    }

    const limitations = makeElement(
      "p",
      "assessment-privacy",
      "Important: This tool does not determine Coordinated Entry priority, establish program eligibility, confirm open beds or funding, or replace an assessment by a housing provider. Contact each program to verify current requirements and availability."
    );

    container.appendChild(limitations);

    const restart = makeElement("button", "assessment-button", "Start over");
    restart.type = "button";
    restart.addEventListener("click", function () {
      Object.keys(answers).forEach(key => delete answers[key]);
      currentQuestion = 0;
      renderQuestion();
    });

    container.appendChild(restart);
  }

  renderQuestion();
});
