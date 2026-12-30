export interface GalleryEvent {
  /** Year and month, as YYYY-MM. */
  date: string;
  title: string;
  place: string;
  type: "Collaboration" | "Inauguration" | "Placement" | "Training" | "Event";
  description: string;
  image?: { src: string; alt: string };
  /** A published report of the event. */
  source?: { label: string; href: string };
}

/** Newest first. */
export const galleryEvents: GalleryEvent[] = [
  {
    date: "2026-07",
    title: "Collaboration with IEC University",
    place: "Himachal Pradesh",
    type: "Collaboration",
    description:
      "An MoU to set up a Centre of Excellence on campus for robotics design, machine learning, automation and AI programming. It also covers live projects, internships and faculty training.",
    source: {
      label: "Himachal Tonite",
      href: "https://himachaltonite.com/himachal/iec-university-partners-with-technoledge-eduresearch-for-ai-robotics-excellence/",
    },
  },
  {
    date: "2026-03",
    title: "Collaboration with RIMT University",
    place: "Mandi Gobindgarh, Punjab",
    type: "Collaboration",
    description:
      "An MoU to set up a Centre of Excellence on Advanced Emerging Technologies, for collaborative research and practical training.",
    source: {
      label: "RIMT University",
      href: "https://rimt.ac.in/rimt-university-partners-with-technoledge-for-industry-focused-technology-education/",
    },
  },
  {
    date: "2022-09",
    title: "Centre of Excellence at IEC Group of Institutions",
    image: {
      src: "/images/events/iec-lab-opening.webp",
      alt: "Guests standing together in a computer lab",
    },
    place: "Greater Noida",
    type: "Inauguration",
    description:
      "A new Centre of Excellence and lab opened, with a talk for students by our founder.",
  },
  {
    date: "2022-04",
    title: "Campus drive at RIT",
    image: {
      src: "/images/events/rit-campus-drive.webp",
      alt: "Students seated in a full hall",
    },
    place: "Berhampur, Odisha",
    type: "Placement",
    description: "More than 600 students met 8 companies.",
  },
  {
    date: "2022-03",
    title: "Centre of Excellence at VITAM",
    image: {
      src: "/images/events/vitam-lab-opening.webp",
      alt: "Guests cutting a ribbon at a decorated doorway",
    },
    place: "Odisha",
    type: "Inauguration",
    description:
      "A smart lab opened with new research equipment and computers.",
  },
  {
    date: "2022-01",
    title: "IPR awareness programme at MIT",
    image: {
      src: "/images/events/mit-ipr-awareness.webp",
      alt: "Audience filling a large hall",
    },
    place: "Moradabad",
    type: "Training",
    description:
      "500 students learned how to protect their ideas, and each received a certificate.",
  },
  {
    date: "2021-12",
    title: "Centre of Excellence at RIT",
    image: {
      src: "/images/events/rit-lab-opening.webp",
      alt: "Doorway decorated with marigold garlands",
    },
    place: "Berhampur, Odisha",
    type: "Inauguration",
    description:
      "A new lab gave students a place for research and practical skills.",
  },
  {
    date: "2021-10",
    title: "Centre of Excellence at BIT",
    image: {
      src: "/images/events/bit-lab-opening.webp",
      alt: "Guests cutting a red ribbon",
    },
    place: "Uttar Pradesh",
    type: "Inauguration",
    description: "A new Centre of Excellence lab opened.",
  },
  {
    date: "2021-04",
    title: "Centre of Excellence at NGF College of Engineering",
    image: {
      src: "/images/events/ngf-lab-opening.webp",
      alt: "Guests cutting a ribbon at the inauguration",
    },
    place: "Palwal, Haryana",
    type: "Inauguration",
    description:
      "The opening also marked an international collaboration in robotics.",
  },
  {
    date: "2021-04",
    title: "Radio launch with Red FM 93.5",
    place: "Haryana",
    type: "Event",
    description:
      "A radio feature with NGF announced the new Centre of Excellence.",
  },
  {
    date: "2021-03",
    title: "Centre of Excellence at SR Group of Institutions",
    image: {
      src: "/images/events/srgi-lab-opening.webp",
      alt: "Delegates outside the SR Institute building",
    },
    place: "Lucknow",
    type: "Inauguration",
    description:
      "A smart lab opened for project-based learning, research and placements.",
  },
  {
    date: "2021-03",
    title: "Centre of Excellence at BNCET",
    image: {
      src: "/images/events/bncet-lab-opening.webp",
      alt: "Guests and a student project vehicle at the college entrance",
    },
    place: "Lucknow",
    type: "Inauguration",
    description:
      "An advanced lab opened to support engineering students' careers.",
  },
  {
    date: "2019-10",
    title: "Solar installation training at CU Shah University",
    image: {
      src: "/images/events/solar-training.webp",
      alt: "Students holding a solar panel outdoors",
    },
    place: "Gujarat",
    type: "Training",
    description: "Students practised installing solar power systems.",
  },
  {
    date: "2019-02",
    title: "Car assembly training at MIT",
    image: {
      src: "/images/events/car-assembly-training.webp",
      alt: "Students gathered around an engine",
    },
    place: "Aurangabad",
    type: "Training",
    description:
      "More than 80 students joined a 15-day short-term training programme.",
  },
  {
    date: "2019-02",
    title: "Faculty development programme at MIT",
    image: {
      src: "/images/events/faculty-development.webp",
      alt: "Participants seated in a classroom",
    },
    place: "Aurangabad",
    type: "Training",
    description:
      "Teaching staff explored new methods for interactive education.",
  },
  {
    date: "2018-08",
    title: "World Education Summit",
    image: {
      src: "/images/events/world-education-summit.webp",
      alt: "Group on stage at the summit",
    },
    place: "Delhi",
    type: "Event",
    description: "Technoledge took part in the summit.",
  },
  {
    date: "2018-05",
    title: "Placement drive at KIPM",
    image: {
      src: "/images/events/kipm-placement.webp",
      alt: "Students standing in a classroom",
    },
    place: "Gorakhpur",
    type: "Placement",
    description: "Students met employers on campus.",
  },
  {
    date: "2018-01",
    title: "Bihar Rozgaar Mela",
    image: {
      src: "/images/events/bihar-rozgaar-mela.webp",
      alt: "Panel seated on the job fair stage",
    },
    place: "Patna",
    type: "Placement",
    description: "Almost 3,500 young people took part in the job fair.",
  },
  {
    date: "2017-12",
    title: "Acknowledgement from the Rajasthan Government",
    image: {
      src: "/images/events/rajasthan-acknowledgement.webp",
      alt: "Two people holding an award on stage",
    },
    place: "Jaipur",
    type: "Event",
    description: "Technoledge was recognised for its work.",
  },
  {
    date: "2017-12",
    title: "Placement drive at Shobhit University",
    image: {
      src: "/images/events/shobhit-placement.webp",
      alt: "Students in front of a Shobhit University banner",
    },
    place: "Uttar Pradesh",
    type: "Placement",
    description: "Students met employers on campus.",
  },
  {
    date: "2017-09",
    title: "Placement drive at Green Hills",
    image: {
      src: "/images/events/green-hills-placement.webp",
      alt: "Group on the college steps",
    },
    place: "Solan",
    type: "Placement",
    description: "Students met employers on campus.",
  },
];
