export interface GalleryEvent {
  /** Year and month, as YYYY-MM. */
  date: string;
  title: string;
  place: string;
  type: "Inauguration" | "Placement" | "Training" | "Event";
  description: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

/** Newest first. Those from 2023 on come from technoledgeindia.com/news/. */
export const galleryEvents: GalleryEvent[] = [
  {
    date: "2026-10",
    title: "Campus drive at IIMT",
    image: {
      src: "/images/events/iimt-campus-drive.webp",
      alt: "Candidates working on laptops around a meeting table",
      width: 1200,
      height: 600,
    },
    place: "Greater Noida",
    type: "Placement",
    description: "Students took part in a recruitment drive on campus.",
  },
  {
    date: "2026-01",
    title: "Lab session at IEC College",
    image: {
      src: "/images/events/iec-college-lab.webp",
      alt: "Students in uniform at computers in a full campus lab",
      width: 1024,
      height: 516,
    },
    place: "Greater Noida",
    type: "Training",
    description: "Students at work with a trainer in the campus lab.",
  },
  {
    date: "2024-12",
    title: "Students build robot cars at IEC College",
    image: {
      src: "/images/events/iec-robot-cars.webp",
      alt: "Student teams standing behind the robot cars they built",
      width: 1200,
      height: 465,
    },
    place: "Greater Noida",
    type: "Training",
    description: "Teams showed the cars they had built.",
  },
  {
    date: "2024-03",
    title: "Faculty development programme at IEC College",
    image: {
      src: "/images/events/iec-faculty-programme.webp",
      alt: "Teachers at computers during a faculty development session",
      width: 1200,
      height: 722,
    },
    place: "Greater Noida",
    type: "Training",
    description: "Teachers trained on the machines their students use.",
  },
  {
    date: "2024-03",
    title: "Career Carnival at St. Bede\u2019s College",
    image: {
      src: "/images/events/st-bedes-career-carnival.webp",
      alt: "A speaker on stage in front of the Career Carnival 2024 programme",
      width: 1110,
      height: 853,
    },
    place: "Shimla",
    type: "Placement",
    description: "A careers event held with the college for its students.",
  },
  {
    date: "2023-09",
    title: "Centre of Excellence at Vikrant University",
    image: {
      src: "/images/events/vikrant-lab-opening.webp",
      alt: "Guests at the inauguration in the new computer lab",
      width: 1200,
      height: 662,
    },
    place: "Gwalior",
    type: "Inauguration",
    description:
      "A centre opened for multidisciplinary research and student placements.",
  },
  {
    date: "2023-04",
    title: "Centre of Excellence at Manas College",
    image: {
      src: "/images/events/manas-lab-opening.webp",
      alt: "A plaque being presented at the inauguration ceremony",
      width: 1200,
      height: 755,
    },
    place: "Pithoragarh, Uttarakhand",
    type: "Inauguration",
    description:
      "A new centre opened at the college of science, technology and management.",
  },
  {
    date: "2023-04",
    title: "Centre of Excellence at HIMT",
    place: "Greater Noida",
    type: "Inauguration",
    description: "A new centre opened on campus.",
  },
  {
    date: "2022-09",
    title: "Centre of Excellence at IEC Group of Institutions",
    image: {
      src: "/images/events/iec-lab-opening.webp",
      alt: "Guests standing together in a computer lab",
      width: 1000,
      height: 750,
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
      width: 1002,
      height: 750,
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
      width: 1280,
      height: 720,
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
      width: 1000,
      height: 750,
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
      width: 1280,
      height: 720,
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
      width: 1124,
      height: 750,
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
      width: 600,
      height: 439,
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
      width: 1341,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 1004,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 1000,
      height: 750,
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
      width: 960,
      height: 635,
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
      width: 1000,
      height: 750,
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
      width: 1000,
      height: 750,
    },
    place: "Solan",
    type: "Placement",
    description: "Students met employers on campus.",
  },
];
