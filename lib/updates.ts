export interface Update {
  title: string;
  /** Month of the post, as YYYY-MM. LinkedIn shows only an approximate age. */
  month: string;
  text: string;
  image: { src: string; alt: string };
  href: string;
}

const update = (
  file: string,
  share: string,
  month: string,
  title: string,
  text: string,
  alt: string,
): Update => ({
  title,
  month,
  text,
  image: { src: `/images/updates/${file}.webp`, alt },
  href: `https://www.linkedin.com/feed/update/urn:li:share:${share}`,
});

/** Posts from Technoledge's LinkedIn page, shortened. Newest first. */
export const updates: Update[] = [
  update(
    "technology-is-the-beginning",
    "7535333392855351296",
    "2026-12",
    "Technology is only the beginning",
    "A future-ready institution also needs the right implementation strategy, capable people, structured processes and purpose-built infrastructure.",
    "LinkedIn graphic listing four parts of our approach: people, process, infrastructure and technology",
  ),
  update(
    "merry-christmas",
    "7535333147492749314",
    "2026-12",
    "Merry Christmas from Team Technoledge",
    "May this Christmas bring happiness, peace and inspiration, and encourage us to share knowledge, nurture ideas and create meaningful opportunities.",
    "LinkedIn graphic wishing you a Merry Christmas, with a gift, a lantern and snow",
  ),
  update(
    "future-ready-ecosystems",
    "7535332905229877248",
    "2026-12",
    "Building future-ready learning ecosystems",
    "Modern education combines infrastructure, technology, practical learning, industry engagement and continuous skill development. We support institutions from set-up to training and ongoing support.",
    "LinkedIn graphic showing smart labs, Centres of Excellence, industry collaboration, skill development and applied learning around two students at a laptop",
  ),
  update(
    "industry-needs-skills",
    "7535332600844890112",
    "2026-12",
    "Industry needs skills. Education must build them",
    "Academic knowledge is essential, but industry readiness also takes technical expertise, problem solving, communication and practical experience.",
    "LinkedIn graphic of a student becoming a professional, listing technical skills, problem solving, communication and practical experience",
  ),
  update(
    "learning-to-innovation",
    "7535332302977949696",
    "2026-12",
    "From learning to innovation",
    "Innovation grows where students can think creatively, experiment with technology and develop solutions of their own.",
    "LinkedIn graphic of a student beside the words idea, prototype, test, iterate",
  ),
  update(
    "smart-lab-more-than-equipment",
    "7535332017178279936",
    "2026-12",
    "A smart lab is more than equipment",
    "The value of a laboratory is measured by what students can create with it: experiments, research and practical solutions.",
    "LinkedIn graphic of three students building a small wheeled robot",
  ),
  update(
    "coe-more-than-infrastructure",
    "7535331763498180608",
    "2026-12",
    "A Centre of Excellence is more than infrastructure",
    "It connects research, projects, mentorship, industry collaboration and skill development.",
    "LinkedIn graphic of a campus building with research, projects, mentorship, industry collaboration and skills around it",
  ),
  update(
    "problem-to-prototype",
    "7535331490952359936",
    "2026-12",
    "From problem statement to prototype",
    "Turning a real problem into a working solution takes research, creativity, technical knowledge and practical experience.",
    "LinkedIn graphic showing four steps: identify a challenge, research, design and test, then improve and present",
  ),
  update(
    "higher-education-applied",
    "7535330992857829376",
    "2026-12",
    "The future of higher education is applied",
    "Academic concepts have most effect when they are connected with hands-on experience, research and real problems.",
    "LinkedIn graphic of students working on a robot in an innovation lab",
  ),
  update(
    "academia-and-the-real-world",
    "7532101892613754880",
    "2026-11",
    "Connecting academia with the real world",
    "Education creates the foundation. Practical learning, industry exposure and innovation turn it into opportunity.",
    "LinkedIn graphic of a graduate walking towards a city inside a light bulb",
  ),
];
