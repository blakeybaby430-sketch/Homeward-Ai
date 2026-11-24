
"use strict";

// HOMEWARD AI
// Sacramento County starter housing resource directory
// Statuses describe how to access a resource, not guaranteed availability.

const housingResources = [
  {
    id: "sacramento-211",
    name: "211 Sacramento",
    category: "Emergency Shelter & Housing Navigation",
    area: "Sacramento County",
    description:
      "Starting point for emergency shelter assessments, family shelter referrals, and connections to local housing services.",
    whoItMayHelp:
      "Individuals and families experiencing homelessness or housing instability.",
    howToAccess:
      "Call 211 or use the website to request current shelter and housing assistance information.",
    phone: "211",
    alternatePhone: "916-498-1000",
    status: "Primary access point",
    availabilityNote:
      "Ask about current openings and eligibility. A referral does not guarantee placement.",
    applicationUrl: "https://www.211sacramento.org/211/",
    sourceUrl: "https://schs.saccounty.gov/us/en/how-to-get-help.html",
    sourceName: "Sacramento County",
    lastVerified: "2026-11-23"
  },

  {
    id: "shra-waitlists",
    name: "Sacramento Housing Authority Waitlists",
    category: "Housing Choice Vouchers & Public Housing",
    area: "Sacramento County",
    description:
      "Official portal for viewing and applying to available subsidized housing waiting lists.",
    whoItMayHelp:
      "Eligible low-income individuals and households seeking subsidized housing.",
    howToAccess:
      "Visit the official portal to check which waiting lists are open and review their requirements.",
    phone: "916-440-1390",
    status: "Check current waitlist status",
    availabilityNote:
      "Different programs and properties have separate waiting lists. Do not assume every list is open.",
    applicationUrl: "https://www.sacwaitlist.com/",
    sourceUrl: "https://www.shra.org/housing-choice-voucher-program/",
    sourceName: "Sacramento Housing and Redevelopment Agency",
    lastVerified: "2026-11-23"
  },

  {
    id: "calworks-homeless-assistance",
    name: "CalWORKs Homeless Assistance",
    category: "Emergency & Move-In Financial Assistance",
    area: "California - County administered",
    description:
      "May help eligible CalWORKs families pay for temporary shelter or costs associated with securing or keeping permanent housing.",
    whoItMayHelp:
      "Eligible CalWORKs recipients or apparently eligible applicants experiencing homelessness or at risk of homelessness.",
    howToAccess:
      "Contact Sacramento County Department of Human Assistance and ask to apply for CalWORKs Homeless Assistance.",
    phone: "916-874-3100",
    status: "Program information verified - apply through county",
    availabilityNote:
      "Eligibility and payment limits apply. Ask the county about current requirements and assistance.",
    applicationUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-homeless-assistance",
    sourceUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-homeless-assistance",
    sourceName: "California Department of Social Services",
    lastVerified: "2026-11-23"
  },

  {
    id: "calworks-housing-support",
    name: "CalWORKs Housing Support Program",
    category: "Rapid Rehousing & Housing Stabilization",
    area: "California - County administered",
    description:
      "May provide rental assistance, security deposits, utility payments, moving costs, hotel or motel vouchers, and housing support services.",
    whoItMayHelp:
      "Families receiving CalWORKs who are experiencing homelessness or housing instability.",
    howToAccess:
      "Contact Sacramento County Department of Human Assistance and ask specifically about the Housing Support Program.",
    phone: "916-874-3100",
    status: "Program information verified - confirm local access",
    availabilityNote:
      "County funding, eligibility, and services can vary. Confirm whether Sacramento County is currently accepting requests.",
    applicationUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-housing-support-program",
    sourceUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-housing-support-program",
    sourceName: "California Department of Social Services",
    lastVerified: "2026-11-23"
  },

  {
    id: "sacramento-coordinated-access",
    name: "Sacramento Coordinated Access System",
    category: "Coordinated Entry & Housing Referrals",
    area: "Sacramento County",
    description:
      "Connects people experiencing homelessness with participating shelter and housing opportunities through an assessment and referral process.",
    whoItMayHelp:
      "People experiencing homelessness who may qualify for participating shelter or housing programs.",
    howToAccess:
      "Contact 211 for assessment and current access instructions. Participating providers may also conduct assessments.",
    phone: "211",
    alternatePhone: "1-844-546-1464",
    status: "Assessment and referral required",
    availabilityNote:
      "Placement depends on program eligibility, available resources, and prioritization. Assessment does not guarantee a housing placement.",
    applicationUrl: "https://www.211sacramento.org/211/housing-resources/",
    sourceUrl: "https://www.sacramentostepsforward.org/provider-hub/the-coordinated-access-system/",
    sourceName: "Sacramento Steps Forward",
    lastVerified: "2026-11-23"
  }
];
