export interface Post {
  slug: string;
  title: string;
  /** One sentence, shown in lists and under the title. */
  summary: string;
  /** For search results, up to about 155 characters. */
  description: string;
  /** Publication date, as YYYY-MM-DD. */
  date: string;
  updated: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  sources?: { label: string; href: string }[];
  /** The page to visit after reading. */
  next: { text: string; label: string; href: string };
}

/** Newest first. */
export const posts: Post[] = [
  {
    slug: "national-education-policy-2020",
    title: "Understanding the National Education Policy 2020",
    summary: "What India's education policy means for colleges and students.",
    description:
      "What the National Education Policy 2020 changes in higher education, from flexible degrees to credits, and how a college can prepare its departments.",
    date: "2026-12-28",
    updated: "2027-01-01",
    sections: [
      {
        heading: "A new direction",
        paragraphs: [
          "The National Education Policy (NEP) 2020 replaced a policy first announced in 1986. It aims to close the gap between what students learn today and the skills they need.",
          "It also sets a target for access. In 2018, 26.3% of young people in India were enrolled in higher education, including vocational education. The policy aims to raise that to 50% by 2035.",
        ],
      },
      {
        heading: "What changes in higher education",
        paragraphs: [
          "Degrees become more flexible. Students can combine subjects from different fields, and can leave and return to a programme with credit for the work they have completed.",
          "An Academic Bank of Credit supports this. It holds the credits a student earns, so that they can be transferred and counted towards a degree.",
          "The policy also brings vocational skills, research and internships closer to everyday study.",
        ],
      },
      {
        heading: "How institutions can prepare",
        paragraphs: [
          "Start with practical learning. Labs, live projects and industry mentors help students apply theory across subjects.",
          "Support for teachers matters just as much. New methods work best when staff have the time and training to use them.",
        ],
      },
      {
        heading: "Questions for a first meeting",
        paragraphs: [
          "A policy this broad is easier to act on one department at a time. These questions give a first meeting something concrete to decide:",
        ],
        list: [
          "Which two departments could share one project this year?",
          "Which courses already include work that could carry credit, such as an internship or a field project?",
          "Which equipment do students hear about but never use?",
          "Who will train the faculty, and when will they have time to practise?",
          "How will we record and assess what each student did?",
        ],
      },
    ],
    sources: [
      {
        label:
          "Press Information Bureau, Cabinet approves National Education Policy 2020",
        href: "https://pib.gov.in/Pressreleaseshare.aspx?PRID=1642049",
      },
    ],
    next: {
      text: "See how a shared laboratory can serve several departments at once.",
      label: "Explore the Centre of Excellence",
      href: "/centre-of-excellence",
    },
  },
  {
    slug: "why-project-based-learning-works",
    title: "Why Project-Based Learning Works",
    summary:
      "How real projects help students understand, remember and use what they learn.",
    description:
      "How project-based learning helps students understand and use what they learn, with a simple plan for running a first project in one course.",
    date: "2026-12-28",
    updated: "2027-01-01",
    sections: [
      {
        heading: "Learning by doing",
        paragraphs: [
          "In project-based learning, students study a subject by working on a real problem over time. They ask questions, test ideas and present what they made.",
        ],
      },
      {
        heading: "What students gain",
        paragraphs: [
          "Projects give theory a purpose, which makes it easier to understand and remember. Students also practise teamwork, planning and communication, the skills employers look for.",
        ],
      },
      {
        heading: "Making it work",
        paragraphs: [
          "Good projects need clear learning goals, regular feedback and enough time. Without them, a project can become extra work instead of a better way to learn.",
          "Start small, with one course and one well-planned project, then build on what works.",
        ],
      },
      {
        heading: "A plan for a first project",
        paragraphs: [
          "Take a robotic gripper as an example. It is small enough for one term, and it gives mechanical, electronics and computing students a part each.",
        ],
        list: [
          "Write one goal that can be tested, such as picking up three different objects without dropping them.",
          "List what students must learn to reach it, and match each item to the syllabus.",
          "Split the term into design, build, connect and test, with something to show at the end of each stage.",
          "Give feedback at every stage, while there is still time to change the work.",
          "Assess the explanation as well as the result: what the team tried, what failed and what they changed.",
        ],
      },
    ],
    next: {
      text: "Browse programmes that are taught through projects, or adapt one to your syllabus.",
      label: "Browse training programmes",
      href: "/courses#catalogue",
    },
  },
  {
    slug: "building-research-skills",
    title: "Building Research Skills in Students",
    summary: "Simple ways to help students find, judge and use information.",
    description:
      "Simple classroom habits that help students ask a focused question, judge their sources and use what they find, with a short weekly task to start from.",
    date: "2026-12-28",
    updated: "2027-01-01",
    sections: [
      {
        heading: "Why research skills matter",
        paragraphs: [
          "Good decisions depend on good information. Students who can find reliable sources and question what they read are better prepared for work and further study.",
        ],
      },
      {
        heading: "Where students struggle",
        paragraphs: [
          "Many students stop at the first search result, or collect facts without a clear question. Often, nobody has shown them another way.",
        ],
      },
      {
        heading: "How teachers can help",
        paragraphs: [
          "Teach students to write a focused question before they search. Ask them to compare at least two sources and explain which one they trust more, and why.",
          "Use short, frequent tasks. Regular practice builds stronger habits than one large assignment at the end of term.",
        ],
      },
      {
        heading: "A weekly task to start from",
        paragraphs: [
          "This fits into half an hour and works in any subject. Students hand in a single page:",
        ],
        list: [
          "The question, in one sentence.",
          "Two sources that answer it, with who wrote each one and when.",
          "One point on which the sources differ.",
          "Which source they trust more, and the reason.",
          "One thing they still don't know.",
        ],
      },
    ],
    next: {
      text: "See the applied research that students and faculty can take on in a shared lab.",
      label: "Research at a Centre of Excellence",
      href: "/centre-of-excellence#research",
    },
  },
];
