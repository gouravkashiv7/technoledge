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
  /** Pages in the footer and sitemap. Those with `menu` are in the navbar too. */
  pages: [
    { label: "Home", href: "/", menu: true },
    { label: "About", href: "/about", menu: true },
    {
      label: "Centre of Excellence",
      href: "/centre-of-excellence",
      menu: true,
    },
    { label: "Courses", href: "/courses", menu: true },
    { label: "Services", href: "/services", menu: true },
    { label: "Workeva", href: "/workeva", menu: true },
    { label: "Workux", href: "/workux", menu: true },
    { label: "Gallery", href: "/gallery", menu: false },
    { label: "Careers", href: "/careers", menu: false },
    { label: "Blog", href: "/blog", menu: false },
    { label: "Contact", href: "/contact", menu: false },
  ],
  legalPages: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;
