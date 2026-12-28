export interface Post {
  slug: string;
  title: string;
  summary: string;
  /** Publication date, as YYYY-MM-DD. */
  date: string;
  sections: { heading: string; paragraphs: string[] }[];
}

/** Newest first. */
export const posts: Post[] = [
  {
    slug: "national-education-policy-2020",
    title: "Understanding the National Education Policy 2020",
    summary: "What India's education policy means for colleges and students.",
    date: "2026-12-28",
    sections: [
      {
        heading: "A new direction",
        paragraphs: [
          "The National Education Policy (NEP) 2020 replaced a policy first announced in 1986. It aims to close the gap between what students learn today and the skills they need.",
        ],
      },
      {
        heading: "What changes in higher education",
        paragraphs: [
          "Degrees become more flexible. Students can combine subjects from different fields, and can leave and return to a programme with credit for the work they have completed.",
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
    ],
  },
  {
    slug: "why-project-based-learning-works",
    title: "Why Project Based Learning Works",
    summary:
      "How real projects help students understand, remember and use what they learn.",
    date: "2026-12-28",
    sections: [
      {
        heading: "Learning by doing",
        paragraphs: [
          "In Project Based Learning, students study a subject by working on a real problem over time. They ask questions, test ideas and present what they made.",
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
    ],
  },
  {
    slug: "building-research-skills",
    title: "Building Research Skills in Students",
    summary: "Simple ways to help students find, judge and use information.",
    date: "2026-12-28",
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
    ],
  },
];
