export interface Collaboration {
  name: string;
  place: string;
  /** Year and month of signing, as YYYY-MM. Left out until it is confirmed. */
  date?: string;
  description: string;
  /** A published report of the agreement. */
  source?: { label: string; href: string };
}

/** Newest first, then those without a confirmed date. */
export const collaborations: Collaboration[] = [
  {
    name: "IEC University",
    place: "Himachal Pradesh",
    date: "2026-07",
    description:
      "An MoU to set up a Centre of Excellence on campus for robotics design, machine learning, automation and AI programming. It also covers live projects, internships and faculty training.",
    source: {
      label: "Himachal Tonite",
      href: "https://himachaltonite.com/himachal/iec-university-partners-with-technoledge-eduresearch-for-ai-robotics-excellence/",
    },
  },
  {
    name: "Chhatrapati Shivaji Institute of Technology",
    place: "Durg, Chhattisgarh",
    date: "2026-07",
    description:
      "An MoU under the Centre of Excellence for Multidisciplinary Research, covering joint research, skill development and industry exposure for students and faculty.",
  },
  {
    name: "RIMT University",
    place: "Mandi Gobindgarh, Punjab",
    date: "2026-03",
    description:
      "An MoU to set up a Centre of Excellence on Advanced Emerging Technologies, for collaborative research and practical training.",
    source: {
      label: "RIMT University",
      href: "https://rimt.ac.in/rimt-university-partners-with-technoledge-for-industry-focused-technology-education/",
    },
  },
  {
    name: "Arni University",
    place: "Himachal Pradesh",
    date: "2025-06",
    description:
      "An MoU for skills training, workshops led by industry experts, live projects, internships and joint certificates.",
    source: {
      label: "Arni University",
      href: "https://www.linkedin.com/posts/arni-university-590b54210_we-are-pleased-to-share-that-arni-university-activity-7335884103558287360-Xe98",
    },
  },
  {
    name: "ICFAI University",
    place: "Sikkim",
    date: "2024-05",
    description:
      "An MoU under the Centre of Excellence for Multidisciplinary Research.",
    source: {
      label: "ICFAI University",
      href: "https://www.iusikkim.edu.in/aboutus/mou",
    },
  },
  {
    name: "Government Engineering College, Ajmer",
    place: "Ajmer, Rajasthan",
    description:
      "Two MoUs: one to strengthen the training and placement cell, and one to launch a Centre of Excellence.",
  },
  {
    name: "IIMT University",
    place: "Greater Noida, Uttar Pradesh",
    description:
      "A training and placement collaboration to improve student readiness and employability.",
  },
];
