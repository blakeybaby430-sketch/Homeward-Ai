
"use strict";

// HOMEWARD AI
// Sacramento County housing resource directory
// Information reviewed: November 23, 2026
// Availability must always be confirmed with the provider.

const housingResources = [

  {
    id: "sacramento-211",
    name: "211 Sacramento",
    category: "Emergency Shelter & Housing Navigation",
    area: "Sacramento County",
    description:
      "Free information and referral service connecting people with emergency shelter, housing assistance, and community resources.",
    whoItMayHelp:
      "Individuals and families experiencing homelessness or housing instability.",
    howToAccess:
      "Call 211 or 916-498-1000. You can also use the website to request current shelter and housing assistance information.",
    phone: "211",
    status: "Primary access point",
    availabilityNote:
      "Ask about current openings, eligibility, and assessment requirements. A referral does not guarantee placement.",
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
      "Visit Sacwaitlist to review available waiting lists, application requirements, and application status.",
    phone: "916-440-1390",
    status: "Check current waitlist status",
    availabilityNote:
      "Different properties and programs have separate waiting lists. Do not assume every list is open.",
    applicationUrl: "https://www.sacwaitlist.com/",
    sourceUrl: "https://www.shra.org/find-housing/",
    sourceName: "Sacramento Housing and Redevelopment Agency",
    lastVerified: "2026-11-23"
  },

  {
    id: "calworks-homeless-assistance",
    name: "CalWORKs Homeless Assistance",
    category: "Emergency & Move-In Financial Assistance",
    area: "California - County administered",
    description:
      "May help eligible CalWORKs families pay for temporary shelter, security deposits, last month's rent, or certain rent arrears.",
    whoItMayHelp:
      "CalWORKs recipients or apparently eligible applicants experiencing homelessness or at risk of homelessness.",
    howToAccess:
      "Contact Sacramento County Department of Human Assistance and ask to apply for CalWORKs Homeless Assistance. Ask about the CW-42 application.",
    phone: "1-800-560-0976",
    status: "Established program - apply through county",
    availabilityNote:
      "Eligibility and payment limits apply. Ask the county about current requirements and available assistance.",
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
      "May provide rental assistance, security deposits, utility payments, moving costs, temporary lodging, housing navigation, and supportive services.",
    whoItMayHelp:
      "Families receiving CalWORKs who are experiencing homelessness or housing instability.",
    howToAccess:
      "Contact Sacramento County Department of Human Assistance and specifically request information about the Housing Support Program.",
    phone: "1-800-560-0976",
    status: "Established program - confirm local access",
    availabilityNote:
      "County funding, eligibility, and services can vary. Confirm whether Sacramento County is currently accepting requests.",
    applicationUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-housing-support-program",
    sourceUrl: "https://www.cdss.ca.gov/inforesources/cdss-programs/housing-programs/calworks-housing-support-program",
    sourceName: "California Department of Social Services",
    lastVerified: "2026-11-23"
  },

  {
    id: "next-move-family-shelter",
    name: "Next Move Emergency Family Shelter",
    category: "Emergency Family Shelter",
    area: "Sacramento County",
    description:
      "Emergency shelter for families with dependent children, with case management, housing assistance, child-centered services, and support toward permanent housing.",
    whoItMayHelp:
      "Families with minor children under 18 who meet the program's Sacramento County eligibility requirements.",
    howToAccess:
      "Call 211 and request an assessment for Next Move's Emergency Family Shelter.",
    phone: "211",
    status: "Assessment and referral required",
    availabilityNote:
      "The program lists additional eligibility requirements, including willingness to participate in a sober living environment. Confirm current openings and requirements through 211.",
    applicationUrl: "https://www.nextmovesacramento.org/emergency_family_shelter/",
    sourceUrl: "https://www.nextmovesacramento.org/emergency_family_shelter/",
    sourceName: "Next Move Homeless Services",
    lastVerified: "2026-11-23"
  },

  {
    id: "shelter-plus-care",
    name: "SHRA Shelter Plus Care",
    category: "Disability & Supportive Housing",
    area: "Sacramento County",
    description:
      "Permanent housing assistance connecting eligible homeless people with disabilities to rental assistance and supportive services.",
    whoItMayHelp:
      "Eligible individuals and families experiencing homelessness who meet program disability and other eligibility requirements.",
    howToAccess:
      "Contact participating service providers to ask about Shelter Plus Care referrals and provider waiting lists.",
    phone: "916-440-1390",
    status: "Provider referral pathway",
    availabilityNote:
      "Applications are handled through participating service providers. Placement depends on eligibility, referral procedures, and available assistance.",
    applicationUrl: "https://www.shra.org/targeted-population-housing-programs/",
    sourceUrl: "https://www.shra.org/targeted-population-housing-programs/",
    sourceName: "Sacramento Housing and Redevelopment Agency",
    lastVerified: "2026-11-23"
  },

  {
    id: "ril-accessible-housing",
    name: "Resources for Independent Living - Housing Assistance",
    category: "Disability & Accessible Housing",
    area: "Sacramento and Yolo Counties",
    description:
      "One-on-one assistance locating affordable and accessible housing, including specialized housing lists and information about possible subsidies.",
    whoItMayHelp:
      "People with disabilities and others seeking accessible or affordable housing assistance.",
    howToAccess:
      "Contact Resources for Independent Living and request housing assistance and information about accessible housing lists.",
    phone: "916-446-3074",
    status: "Housing navigation available - contact provider",
    availabilityNote:
      "RIL does not own or provide apartments or emergency shelter. Its housing lists are updated periodically and availability must be confirmed.",
    applicationUrl: "https://www.ril-sacramento.org/services/housing-assistance.php",
    sourceUrl: "https://www.ril-sacramento.org/services/housing-assistance.php",
    sourceName: "Resources for Independent Living",
    lastVerified: "2026-11-23"
  },

  {
    id: "cada-affordable-housing",
    name: "Capitol Area Development Authority Affordable Apartments",
    category: "Affordable Housing & Apartments",
    area: "Sacramento",
    description:
      "Affordable rental apartments and income-restricted rental assistance opportunities, including some studio, single-room, and larger apartment options.",
    whoItMayHelp:
      "Households seeking affordable rental housing who meet the income and property-specific requirements.",
    howToAccess:
      "Review available apartments and the affordable waitlist page. Contact CADA directly about current vacancies, income limits, and application procedures.",
    phone: "Not listed - contact CADA through its official website",
    status: "Property availability varies",
    availabilityNote:
      "Some properties have separate waiting lists and income limits. Do not assume a particular apartment or waitlist is currently available.",
    applicationUrl: "https://cada.org/apartments/",
    sourceUrl: "https://cada.org/rentals/rent-assistance-program/",
    sourceName: "Capitol Area Development Authority",
    lastVerified: "2026-11-23"
  },

  {
    id: "shra-affordable-rentals",
    name: "SHRA Other Affordable Housing Options",
    category: "Affordable Housing & Apartments",
    area: "Sacramento County",
    description:
      "Directory of privately owned and managed affordable apartment communities and other affordable housing resources.",
    whoItMayHelp:
      "Low-income households looking for income-restricted rental properties outside the main voucher and public housing programs.",
    howToAccess:
      "Review the affordable rental housing list and contact individual property owners or management companies about vacancies and waiting lists.",
    phone: "916-440-1390",
    status: "Property-by-property applications",
    availabilityNote:
      "SHRA does not directly manage every listed property. Each property has its own application, screening, income limits, and waiting list.",
    applicationUrl: "https://www.shra.org/other-affordable-housing-options/",
    sourceUrl: "https://www.shra.org/other-affordable-housing-options/",
    sourceName: "Sacramento Housing and Redevelopment Agency",
    lastVerified: "2026-11-23"
  },

  {
    id: "sacramento-general-assistance",
    name: "Sacramento County General Assistance",
    category: "Income Support & Zero-Income Pathways",
    area: "Sacramento County",
    description:
      "County financial assistance for qualifying indigent adults who have no means of support.",
    whoItMayHelp:
      "Adults age 18 and older who meet Sacramento County General Assistance eligibility requirements, including qualifying people with temporary or long-term disabilities.",
    howToAccess:
      "Contact the Department of Human Assistance or apply in person at 2450 Florin Road, Sacramento, CA 95822.",
    phone: "1-800-560-0976",
    status: "Established county benefit - eligibility required",
    availabilityNote:
      "This is financial assistance, not a housing placement or rental subsidy. Payment and duration depend on eligibility and circumstances.",
    applicationUrl: "https://ha.saccounty.gov/us/en/benefits/general_assistance.html",
    sourceUrl: "https://ha.saccounty.gov/us/en/benefits/general_assistance.html",
    sourceName: "Sacramento County Department of Human Assistance",
    lastVerified: "2026-11-23"
  },

  {
    id: "renters-helpline",
    name: "Sacramento Renters Helpline",
    category: "Tenant Support & Homelessness Prevention",
    area: "Sacramento County",
    description:
      "Information and support for renters dealing with housing problems, landlord disputes, and questions about renter rights and responsibilities.",
    whoItMayHelp:
      "Renters in Sacramento County who need help understanding rental issues or finding tenant support.",
    howToAccess:
      "Call the Renters Helpline and explain the housing issue. Ask about available education, dispute-resolution assistance, and referrals.",
    phone: "916-389-7877",
    status: "Information and renter support",
    availabilityNote:
      "This service is not a rental assistance fund and does not guarantee legal representation or prevent eviction. Ask about available services.",
    applicationUrl: "https://schs.saccounty.gov/us/en/how-to-get-help.html",
    sourceUrl: "https://schs.saccounty.gov/us/en/how-to-get-help.html",
    sourceName: "Sacramento County",
    lastVerified: "2026-11-23"
  }

];
