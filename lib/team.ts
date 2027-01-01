export interface Person {
  name: string;
  /** In public/images/team, 400 by 400. */
  image: string;
  role: string;
  bio: string;
}

const photo = (file: string) => `/images/team/${file}.webp`;

/**
 * Only what company material or a university has published. The title of chief
 * executive is not confirmed: see docs/quality/leadership-research.md before
 * changing the role.
 */
export const founder = {
  name: "Anand Thakur",
  image: photo("anand-thakur"),
  role: "Founder",
  lead: "Technoledge was founded to close the distance between what colleges teach and what industry needs.",
  story: [
    "The work began in 2010 and grew inside an incubation cell before Technoledge registered as a company in 2015. Four years later came the Centre of Excellence programme, which puts working laboratories on college campuses and trains the faculty who run them.",
    "As Founder, Anand leads the company\u2019s financial and corporate development. The purpose has stayed the same: to bridge the gap in skill education by giving students real equipment to learn on.",
  ],
  record: [
    {
      date: "2022-09",
      text: "Spoke to students at the opening of the Centre of Excellence at IEC Group of Institutions, Greater Noida.",
    },
    {
      date: "2023-09",
      text: "Joined the inauguration at Vikrant University, Gwalior, and addressed its students.",
      source: {
        label: "Vikrant University",
        href: "https://www.linkedin.com/posts/vikrantuniversity-centerofexcellence-technoledgeeduresearch-ugcPost-7111424214334681088-1lNQ/",
      },
    },
  ],
};

export const leadership: Person[] = [
  {
    name: "Dr. Vikas Dhawan",
    image: photo("vikas-dhawan"),
    role: "Chief Operating Officer",
    bio: "Brings an academic and operations background to our cross-functional learning and development teams.",
  },
  {
    name: "Dr. Sandeep Inamdar",
    image: photo("sandeep-inamdar"),
    role: "Key Advisor",
    bio: "Advises on project-based learning. Former steering committee member of a European Commission project under Erasmus Mundus.",
  },
  {
    name: "GN Wang",
    image: photo("gn-wang"),
    role: "Resource Advisor",
    bio: "CEO of Hans Robot. Provides strategic advice on AI-based market research and business relations.",
  },
];

export const team: Person[] = [
  {
    name: "Rehan Haque",
    image: photo("rehan-haque"),
    role: "IT Lead",
    bio: "Leads the IT team and ERP software, covering development, web design and product design.",
  },
  {
    name: "Satyanshu Srivastava",
    image: photo("satyanshu-srivastava"),
    role: "Strategic Manager",
    bio: "Guides brand, product and advertising strategy across consumer and enterprise work.",
  },
  {
    name: "Mohit Dhawan",
    image: photo("mohit-dhawan"),
    role: "Strategic Manager",
    bio: "Aligns growth strategy with our mission to deliver agile, high-quality technology solutions.",
  },
  {
    name: "Shweta Jha",
    image: photo("shweta-jha"),
    role: "Talent Acquisition Manager",
    bio: "Oversees human resources, talent acquisition and development, and employee experience.",
  },
];
