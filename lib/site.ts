/** Company facts confirmed by the owner. See docs/company-facts.md. */
export const site = {
  name: "Technoledge",
  legalName: "Technoledge Eduresearch Pvt. Ltd.",
  url: "https://www.technoledgeindia.com",
  email: "info@technoledgeindia.com",
  hrEmail: "hr@technoledgeindia.com",
  phone: { label: "+91 70652 22752", href: "tel:+917065222752" },
  address:
    "Incubation Cell, Plot No. 4, Surajpur-Kasna Road, Institutional Area, Knowledge Park I, Greater Noida, Uttar Pradesh 201310",
  social: {
    facebook: "https://www.facebook.com/technoledgeindia",
    twitter: "https://twitter.com/technoledgeIND",
    linkedin: "https://www.linkedin.com/company/technoledgeindia",
    instagram: "https://www.instagram.com/technoledgeindia/",
    youtube: "https://www.youtube.com/channel/UCw0FVJVB_JmP6lkkfNs_6Iw",
  },
  pages: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Centre of Excellence", href: "/centre-of-excellence" },
    { label: "Courses", href: "/courses" },
    { label: "Workeva", href: "/workeva" },
    { label: "Workux", href: "/workux" },
    { label: "Contact", href: "/contact" },
  ],
  // Hosted on the current live site until these pages are migrated (phase 3).
  legal: {
    privacy: "https://www.technoledgeindia.com/privacy.html",
    terms: "https://www.technoledgeindia.com/termsofuse.html",
  },
} as const;
