export interface Person {
  name: string;
  /** In public/images/team, 400 by 400. Without one, initials are shown. */
  image?: string;
  role: string;
  bio: string;
  /** Their own public profile. */
  linkedin?: string;
}

const photo = (file: string) => `/images/team/${file}.webp`;

/**
 * Only what company material, a university or the person's own public profile
 * says. The owner chose the title "Founder": see
 * docs/quality/leadership-verification.md before changing it.
 */
export const founder = {
  name: "Anand Thakur",
  image: photo("anand-thakur-innofest"),
  role: "Founder",
  linkedin: "https://www.linkedin.com/in/anand-thakur-technoledge/",
  lead: "Technoledge was founded to close the distance between what colleges teach and what industry needs.",
  story: [
    "The work began in 2010 and grew inside an incubation cell before registering as a company in 2015. Four years later came the Centre of Excellence programme, which puts working laboratories on college campuses and trains the faculty who run them.",
    "As Founder, Anand leads the company\u2019s financial and corporate development. The purpose has stayed the same: to bridge the gap in skill education by giving students real equipment to learn on.",
    "Anand describes the task as improving the rooms and the teaching together: Centres of Excellence and smart labs that put the National Education Policy 2020 into practice.",
  ],
  background: [
    {
      label: "Education",
      text: "M.Tech in Mechanical Design, IIT\u00a0Delhi",
    },
    {
      label: "Early career",
      text: "Mechanical engineer, National Testing and Engineering Corporation",
    },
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
    {
      date: "2026-09",
      text: "Presented at Innofest, a two-day innovation event at Rajasthan International Centre, Jaipur.",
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
    name: "Dr. Aditi Sharma",
    image: photo("aditi-sharma"),
    role: "Director, Training and Placement",
    bio: "Leads training and placement with partner institutions, from campus readiness to job fairs. Before joining in 2026, headed the English department and managed training and placement at RIMT University.",
    linkedin: "https://www.linkedin.com/in/dr-aditisharma/",
  },
];

export const team: Person[] = [
  {
    name: "Gitansh Kumar",
    image: photo("gitansh-kumar"),
    role: "IT and Project Lead",
    bio: "Leads software projects, working across full-stack development and FastAPI. First joined as a Python trainer in 2022, and returned in December 2024 to lead technology projects.",
    linkedin: "https://www.linkedin.com/in/gitansh-kumar/",
  },
  {
    name: "Rehan Haque",
    image: photo("rehan-haque"),
    role: "IT Lead",
    bio: "Leads the IT team and ERP software, covering development, web design and product design.",
  },
  {
    name: "Gourav Kashiv",
    image: photo("gourav-kashiv"),
    role: "Software Developer Expert and DevOps Engineer",
    bio: "Builds our ERP system, including its work with Workuva, and manages the company\u2019s systems and deployments. Studied computer science at Chitkara University, followed by an M.Tech at Panjab University.",
    linkedin: "https://www.linkedin.com/in/gouravkashiv7/",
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
    linkedin: "https://www.linkedin.com/in/mohit-dhawan-750b32194/",
  },
  {
    name: "Shweta Jha",
    image: photo("shweta-jha"),
    role: "Talent Acquisition Manager",
    bio: "Oversees human resources, talent acquisition and development, and employee experience.",
  },
];

export const advisors: Person[] = [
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
