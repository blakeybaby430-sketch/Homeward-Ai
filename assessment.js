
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
      description: "Select every option that applies.",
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

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function renderQuestion() {
    container.replaceChildren();

    const question = questions[currentQuestion];

    const progress = element(
      "p",
      "assessment-progress",
      "Question " + (currentQuestion + 1) + " of " + questions.length
    );

    const progressBar = element("progress", "assessment-progress-bar");
    progressBar.max = questions.length;
    progressBar.value = currentQuestion + 1;
    progressBar.setAttribute("aria-label", "Assessment progress");

    container.appendChild(progressBar);
    container.appendChild(progress);
    container.appendChild(element("h3", "", question.title));
    container.appendChild(
      element("p", "assessment-description", question.description)
    );

    const options = element("div", "assessment-options");

    question.options.forEach(function (option) {
      const selected = question.multiple
        ? (answers[question.id] || []).includes(option.value)
        : answers[question.id] === option.value;

      const choice = element(
        "button",
        "assessment-option" + (selected ? " selected" : ""),
        option.label
      );

      choice.type = "button";
      choice.setAttribute("aria-pressed", String(selected));

      choice.addEventListener("click", function () {
        if (question.multiple) {
          const current = answers[question.id] || [];

          if (current.includes(option.value)) {
            answers[question.id] = current.filter(
              value => value !== option.value
            );
          } else {
            answers[question.id] = [...current, option.value];
          }
        } else {
          answers[question.id] = option.value;
        }

        renderQuestion();
      });

      options.appendChild(choice);
    });

    container.appendChild(options);

    const navigation = element("div", "assessment-navigation");

    if (currentQuestion > 0) {
      const back = element("button", "assessment-button secondary", "Back");
      back.type = "button";

      back.addEventListener("click", function () {
        currentQuestion--;
        renderQuestion();
      });

      navigation.appendChild(back);
    }

    const next = element(
      "button",
      "assessment-button",
      currentQuestion === questions.length - 1
        ? "See my next steps"
        : "Continue"
    );

    next.type = "button";

    next.addEventListener("click", function () {
      const answer = answers[question.id];

      if (
        answer === undefined ||
        (Array.isArray(answer) && answer.length === 0)
      ) {
        alert("Please select an answer to continue.");
        return;
      }

      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        renderResults();
      }
    });

    navigation.appendChild(next);
    container.appendChild(navigation);

    container.appendChild(
      element(
        "p",
        "assessment-privacy",
        "Your answers are used in this browser to create your results. This assessment does not send or save your answers."
      )
    );
  }

  function getRecommendedResources() {
    const ids = new Set();

    function add(list) {
      list.forEach(id => ids.add(id));
    }

    if (
      answers.safety === "no-safe-place" ||
      answers.safety === "temporary"
    ) {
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

    if (
      answers.accessibility === "yes" ||
      answers.accessibility === "unsure"
    ) {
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

    return resources.filter(resource => ids.has(resource.id));
  }

  function renderResults() {
    container.replaceChildren();

    container.appendChild(
      element("h2", "", "Your HOMEWARD AI Next Steps")
    );

    container.appendChild(
      element(
        "p",
        "",
        "Based on your answers, here are resources that may help. These are starting points, not guarantees of eligibility or availability."
      )
    );

    if (answers.safety === "no-safe-place") {
      container.appendChild(
        element(
          "div",
          "assessment-urgent",
          "Immediate need: You indicated that you do not have a safe place to sleep tonight. Contact 211 for current local shelter referrals. If you are in immediate danger, call 911."
        )
      );
    }

    if (answers.survivor === "yes") {
      container.appendChild(
        element(
          "p",
          "assessment-privacy",
          "For your safety, consider whether this device or browser history is monitored. Use a safer device if needed. Contact a confidential advocate before sharing identifying information."
        )
      );
    }

    const recommended = getRecommendedResources();

    if (!recommended.length) {
      container.appendChild(
        element(
          "p",
          "",
          "No matching resources were found in the current directory. Contact 211 for additional local referrals."
        )
      );
    } else {
      container.appendChild(
        element("h3", "", "Resources to explore (" + recommended.length + ")")
      );

      recommended.forEach(function (resource) {
        const card = element("article", "resource-card");

        card.appendChild(element("h4", "", resource.name));

        if (resource.description) {
          card.appendChild(element("p", "", resource.description));
        }

        if (resource.whoItMayHelp) {
          card.appendChild(
            element("p", "", "Who it may help: " + resource.whoItMayHelp)
          );
        }

        if (resource.howToAccess) {
          card.appendChild(
            element("p", "", "How to access: " + resource.howToAccess)
          );
        }

        if (resource.phone) {
          card.appendChild(
            element("p", "", "Phone: " + resource.phone)
          );
        }

        if (resource.status) {
          card.appendChild(
            element("p", "", "Access information: " + resource.status)
          );
        }

        if (resource.applicationUrl) {
          const link = element(
            "a",
            "",
            "Application or access information"
          );
          link.href = resource.applicationUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.appendChild(link);
        }

        if (resource.sourceUrl) {
          const source = element("a", "", "Official source website");
          source.href = resource.sourceUrl;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          card.appendChild(source);
        }

        container.appendChild(card);
      });
    }

    container.appendChild(
      element(
        "p",
        "assessment-privacy",
        "Important: This tool does not determine Coordinated Entry priority, establish program eligibility, confirm open beds or funding, or replace an assessment by a housing provider. Contact each program to verify current requirements and availability."
      )
    );

    const restart = element("button", "assessment-button", "Start over");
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
