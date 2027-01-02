/** Company facts confirmed by the owner. See docs/company-facts.md. */
export const site = {
  name: "Technoledge",
  legalName: "Technoledge Eduresearch Pvt. Ltd.",
  /** Published on technoledgeindia.com/about/. */
  cin: "U80903DL2022PTC400017",
  url: "https://www.technoledgeindia.com",
  email: "info@technoledgeindia.com",
  hrEmail: "hr@technoledgeindia.com",
  phone: { label: "+91 70652 22752", href: "tel:+917065222752" },
  whatsapp: {
    label: "+91 70652 22752",
    href: `https://wa.me/917065222752?text=${encodeURIComponent("Hello Technoledge, I have an enquiry about ")}`,
  },
  address:
    "Incubation Cell, Plot No. 4, Surajpur-Kasna Road, Institutional Area, Knowledge Park I, Greater Noida, Uttar Pradesh 201310",
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/technoledgeindia",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/channel/UCw0FVJVB_JmP6lkkfNs_6Iw",
    },
    { label: "Facebook", href: "https://www.facebook.com/technoledgeindia" },
    { label: "Instagram", href: "https://www.instagram.com/technoledgeindia/" },
    { label: "X (Twitter)", href: "https://twitter.com/technoledgeIND" },
  ],
} as const;

export interface NavLink {
  label: string;
  href: string;
  note?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
  /** A photograph from lib/gallery.ts for the panel. */
  photo?: { src: string; alt: string; caption: string };
}

/** The main menu. An item with children opens a panel. */
export const navigation: NavItem[] = [
  {
    label: "Company",
    href: "/about",
    note: "We have worked with colleges and universities across India since 2010.",
    photo: {
      src: "/images/events/telangana-summit-stage.webp",
      alt: "Dr. Aditi Sharma in front of the Germany and Telangana education stand",
      caption: "Telangana Global Summit, Hyderabad, 2026",
    },
    children: [
      {
        label: "About Technoledge",
        href: "/about",
        note: "Vision, mission and history",
      },
      {
        label: "Our founder",
        href: "/about#founder",
        note: "Anand Thakur and the company story",
      },
      {
        label: "Leadership and team",
        href: "/about#team",
        note: "The people behind our work",
      },
      {
        label: "Registrations",
        href: "/about#registrations",
        note: "Registrations and affiliations",
      },
      { label: "Careers", href: "/careers", note: "Work with us" },
      {
        label: "Insights",
        href: "/blog",
        note: "Articles on education and research",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/services",
    note: "For institutions that want working labs, and companies that need skills or people.",
    photo: {
      src: "/images/events/ngf-lab.webp",
      alt: "Students at computers watching a trainer in a campus lab",
      caption: "Campus lab, NGF College, Palwal",
    },
    children: [
      {
        label: "Smart laboratories",
        href: "/centre-of-excellence#smart-labs",
        note: "Equipment and lab set-up",
      },
      {
        label: "IT outsourcing",
        href: "/services",
        note: "Software, cloud, data and testing",
      },
      {
        label: "Recruitment",
        href: "/workuva",
        note: "Hiring and campus drives",
      },
      {
        label: "Corporate training",
        href: "/courses",
        note: "Technical and professional skills",
      },
      {
        label: "Career development",
        href: "/centre-of-excellence#career-development",
        note: "Internships and placements",
      },
    ],
  },
  { label: "Centre of Excellence", href: "/centre-of-excellence" },
  { label: "Training", href: "/courses" },
  { label: "Our work", href: "/gallery" },
  {
    label: "Platforms",
    href: "/workuva",
    note: "Our services for hiring people and for finding office space.",
    photo: {
      src: "/images/events/iimt-placement-interview.webp",
      alt: "A recruiter interviewing a candidate across a desk",
      caption: "Campus placement drive, IIMT, 2026",
    },
    children: [
      {
        label: "Workuva",
        href: "/workuva",
        note: "Recruitment and assessment",
      },
      { label: "Workux", href: "/workux", note: "Managed office spaces" },
    ],
  },
];

/** Every page that belongs in the sitemap, apart from services and posts. */
export const sitePaths = [
  "/",
  "/about",
  "/centre-of-excellence",
  "/courses",
  "/services",
  "/workuva",
  "/workux",
  "/gallery",
  "/careers",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/refund-policy",
];
