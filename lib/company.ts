/**
 * The company's own statements and dated milestones, for the About page.
 * Sources are listed in docs/quality/content-audit.md.
 */

/** Published on technoledgeindia.com/about/, read on 1 January 2027. */
export const vision =
  "To make every campus in India a place where students learn by building, graduate ready for work, and find the support to start something of their own.";

export const mission = [
  {
    title: "Build",
    text: "Centres of Excellence that bring robots, electric vehicles, quantum computers and green hydrogen within reach of every student.",
  },
  {
    title: "Teach",
    text: "Through projects, with industry trainers and with faculty who grow alongside their students.",
  },
  {
    title: "Design",
    text: "Degree programmes with universities, around the careers that are opening now.",
  },
  {
    title: "Connect",
    text: "Students to internships, campus drives and employers, through a professionally run placement cell.",
  },
  {
    title: "Incubate",
    text: "Student and faculty ideas, and bring companies on to the campus to work beside them.",
  },
];

export const values = [
  {
    title: "Be bold",
    text: "We take on new technology early, and take responsibility for making it work.",
  },
  {
    title: "Be curious",
    text: "We ask, research and keep every lab and syllabus current.",
  },
  {
    title: "Be together",
    text: "Our trainers and your faculty teach as one team.",
  },
  {
    title: "Be connected",
    text: "We link classrooms to employers, researchers and founders.",
  },
  {
    title: "Be better",
    text: "We measure results each semester and improve on them.",
  },
];

/** Also shown on the homepage. Sources are in docs/company-facts.md. */
export const figures = [
  { value: "24+", label: "Centres of Excellence" },
  { value: "72+", label: "Academic associations" },
  { value: "200+", label: "Corporate partners" },
  { value: "10,800+", label: "Candidates trained" },
];

export interface Milestone {
  year: string;
  title: string;
  text: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export const milestones: Milestone[] = [
  {
    year: "2010",
    title: "Founded",
    text: "Technoledge begins its work to connect academia and industry.",
  },
  {
    year: "2015",
    title: "Out of incubation",
    text: "Moves out of incubation and registers as a company to serve academic institutions.",
  },
  {
    year: "2017",
    title: "Design and analysis",
    text: "Adds design and analysis services for industrial projects.",
  },
  {
    year: "2019",
    title: "Centre of Excellence programme",
    text: "Launches the Centre of Excellence programme for educational institutions.",
  },
  {
    year: "2021",
    title: "Growth across India",
    text: "Opens centres in Lucknow, Palwal and Berhampur, among others.",
    image: {
      src: "/images/events/srgi-lab-opening.webp",
      alt: "Delegates outside SR Institute of Management and Technology, Lucknow",
      width: 1341,
      height: 750,
    },
  },
  {
    year: "2022",
    title: "Technoledge Eduresearch",
    text: "Technoledge Eduresearch Pvt. Ltd., today\u2019s company, is incorporated. Centres open at VITAM in Odisha and IEC Group of Institutions in Greater Noida.",
  },
  {
    year: "2023",
    title: "Gwalior, Pithoragarh and Greater Noida",
    text: "Centres open at Vikrant University, Manas College and HIMT.",
    image: {
      src: "/images/events/manas-lab-opening.webp",
      alt: "A plaque being presented at the opening at Manas College, Pithoragarh",
      width: 1200,
      height: 755,
    },
  },
  {
    year: "2024",
    title: "Training and careers on campus",
    text: "Teachers train at IEC College in Greater Noida, and students there build robot cars. Career Carnival is held with St. Bede\u2019s College, Shimla, and ICFAI University Sikkim signs an agreement.",
    image: {
      src: "/images/events/iec-robot-cars.webp",
      alt: "Student teams behind the robot cars they built at IEC College, Greater Noida",
      width: 1200,
      height: 465,
    },
  },
  {
    year: "2025",
    title: "Agreement with Arni University",
    text: "The university in Himachal Pradesh signs for skills training, live projects, internships and joint certificates.",
  },
  {
    year: "2026",
    title: "New agreements, and robotics on show",
    text: "Signs agreements with RIMT University, IEC University and Chhatrapati Shivaji Institute of Technology. Shows a humanoid robot at the Uttar Pradesh International Trade Show, and its robotics, quantum and AI centres at the Telangana Global Summit. Recruiters meet students at IIMT, Greater Noida.",
    image: {
      src: "/images/events/iimt-campus-drive-september.webp",
      alt: "A recruiter speaking to students in a computer room at IIMT, Greater Noida",
      width: 1200,
      height: 464,
    },
  },
];
