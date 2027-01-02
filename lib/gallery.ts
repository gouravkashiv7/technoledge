export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalleryEvent {
  /** Year and month, as YYYY-MM. */
  date: string;
  title: string;
  /** Left out when no source says where it was held. */
  place?: string;
  type: "Inauguration" | "Placement" | "Training" | "Event";
  description: string;
  /** Shown on the page. */
  image?: Photo;
  /** Seen after it when the photo is opened. */
  more?: Photo[];
}

/**
 * Newest first. Those from 2023 on come from technoledgeindia.com, or from the
 * posts listed in docs/quality/gallery-updates.md.
 */
export const galleryEvents: GalleryEvent[] = [
  {
    date: "2026-12",
    title: "Telangana Global Summit",
    image: {
      src: "/images/events/telangana-summit-stage.webp",
      alt: "Dr. Aditi Sharma in front of the Germany and Telangana education stand",
      width: 1200,
      height: 900,
    },
    more: [
      {
        src: "/images/events/telangana-summit-stall.webp",
        alt: "Dr. Aditi Sharma at the QUANTAIBOT stall",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/events/telangana-summit-seat.webp",
        alt: "Dr. Aditi Sharma seated at the Germany and Telangana stand with a QUANTAIBOT brochure",
        width: 685,
        height: 1200,
      },
      {
        src: "/images/events/telangana-summit-germany.webp",
        alt: "Dr. Aditi Sharma with a visitor beside the Germany and Telangana panels",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/events/telangana-summit-visitors.webp",
        alt: "Dr. Aditi Sharma with two visitors at the summit",
        width: 900,
        height: 1200,
      },
    ],
    place: "Hyderabad",
    type: "Event",
    description:
      "We showed QUANTAIBOT, our Centre of Excellence offer for humanoid robotics, quantum computing and AI.",
  },
  {
    date: "2026-12",
    title: "Meetings with institutions in Hyderabad",
    image: {
      src: "/images/events/hyderabad-meeting-group.webp",
      alt: "Six people standing together after the meeting",
      width: 1200,
      height: 900,
    },
    more: [
      {
        src: "/images/events/hyderabad-meeting-presentation.webp",
        alt: "People around a long table watching a presentation",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/events/hyderabad-meeting-discussion.webp",
        alt: "Anand Thakur showing a laptop screen across the table",
        width: 855,
        height: 766,
      },
      {
        src: "/images/events/hyderabad-meeting-table.webp",
        alt: "People in discussion around a meeting table",
        width: 1024,
        height: 890,
      },
    ],
    place: "Hyderabad",
    type: "Event",
    description:
      "We sat down with people from several institutions to share ideas.",
  },
  {
    date: "2026-11",
    title: "Mega campus placement drive at IIMT",
    image: {
      src: "/images/events/iimt-placement-interview.webp",
      alt: "A recruiter interviewing a candidate across a desk",
      width: 1200,
      height: 800,
    },
    more: [
      {
        src: "/images/events/iimt-placement-queue.webp",
        alt: "Students waiting in a corridor outside the interview rooms",
        width: 1200,
        height: 675,
      },
      {
        src: "/images/events/iimt-placement-recruiter.webp",
        alt: "A candidate facing a recruiter with a laptop",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/events/iimt-placement-desk.webp",
        alt: "A recruiter and a candidate talking across a desk",
        width: 1200,
        height: 800,
      },
      {
        src: "/images/events/iimt-placement-briefing.webp",
        alt: "Dr. Aditi Sharma speaking to seated students",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/events/iimt-placement-banner.webp",
        alt: "Dr. Aditi Sharma beside the banner for the placement drive",
        width: 1200,
        height: 900,
      },
    ],
    place: "Greater Noida",
    type: "Placement",
    description:
      "Candidates met recruiters for interviews at IIMT Group of Colleges. We brought in the employers and the candidates.",
  },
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
    date: "2026-09",
    title: "Recruiter talk at IIMT",
    image: {
      src: "/images/events/iimt-campus-drive-september.webp",
      alt: "A recruiter speaking to students in a computer room",
      width: 1200,
      height: 464,
    },
    place: "Greater Noida",
    type: "Placement",
    description: "A recruiter spoke to students at a campus drive.",
  },
  {
    date: "2026-09",
    title: "Innofest",
    image: {
      src: "/images/events/innofest-slide.webp",
      alt: "Anand Thakur on stage below a slide about the Centre of Excellence",
      width: 960,
      height: 750,
    },
    more: [
      {
        src: "/images/events/innofest-speaker.webp",
        alt: "Anand Thakur speaking on stage with a microphone",
        width: 683,
        height: 1024,
      },
      {
        src: "/images/events/innofest-talk.webp",
        alt: "Anand Thakur on stage with a microphone and a slide remote",
        width: 683,
        height: 1024,
      },
      {
        src: "/images/events/innofest-title.webp",
        alt: "The Technoledge title slide above the Innofest stage",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/events/innofest-audience.webp",
        alt: "Anand Thakur seated with others in the front row",
        width: 1024,
        height: 683,
      },
    ],
    place: "Jaipur",
    type: "Event",
    description:
      "Our founder presented at the two-day innovation event at Rajasthan International Centre.",
  },
  {
    date: "2026-09",
    title: "Uttar Pradesh International Trade Show",
    image: {
      src: "/images/events/trade-show-robot.webp",
      alt: "Anand Thakur, Dr. Aditi Sharma and four others with a humanoid robot",
      width: 1200,
      height: 900,
    },
    more: [
      {
        src: "/images/events/trade-show-team.webp",
        alt: "Five people at the Innovation Hub Uttar Pradesh stand",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/events/trade-show-stall.webp",
        alt: "Dr. Aditi Sharma at the university\u2019s Innovation Hub stand",
        width: 900,
        height: 1200,
      },
    ],
    place: "Greater Noida",
    type: "Event",
    description:
      "We showed a humanoid robot with Dr. A.P.J. Abdul Kalam Technical University.",
  },
  {
    date: "2026-07",
    title: "Training and placement agreement with IIMT",
    image: {
      src: "/images/events/iimt-agreement.webp",
      alt: "Dr. Aditi Sharma, Anand Thakur and two others with the agreement papers",
      width: 1200,
      height: 611,
    },
    place: "Greater Noida",
    type: "Placement",
    description: "The agreement covers student readiness and employability.",
  },
  {
    date: "2026-07",
    title: "Meeting with a German delegation",
    image: {
      src: "/images/events/german-visit-meeting.webp",
      alt: "People seated around a conference table in discussion",
      width: 1200,
      height: 800,
    },
    more: [
      {
        src: "/images/events/german-visit-group.webp",
        alt: "Dr. Aditi Sharma and Anand Thakur standing with four others",
        width: 1200,
        height: 800,
      },
    ],
    type: "Event",
    description:
      "We discussed internships, dual degrees and placements in Germany.",
  },
  {
    date: "2026-04",
    title: "Job fair at RIMT University",
    image: {
      src: "/images/events/rimt-job-fair-group.webp",
      alt: "Students, staff and recruiters outside the administrative block",
      width: 1200,
      height: 675,
    },
    more: [
      {
        src: "/images/events/rimt-job-fair-thanks.webp",
        alt: "Anand Thakur receiving a memento from the university",
        width: 866,
        height: 1200,
      },
      {
        src: "/images/events/rimt-job-fair-recruiter.webp",
        alt: "A guest receiving a memento from the university",
        width: 895,
        height: 1200,
      },
    ],
    place: "Mandi Gobindgarh, Punjab",
    type: "Placement",
    description:
      "We supported the university\u2019s two-day job fair for its students.",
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
    date: "2025-06",
    title: "Hospital visit for HIMT pharmacy students",
    image: {
      src: "/images/events/himt-hospital-visit.webp",
      alt: "Students in white coats seated in a training room",
      width: 1200,
      height: 540,
    },
    more: [
      {
        src: "/images/events/himt-hospital-demonstration.webp",
        alt: "Students gathered around a demonstration",
        width: 1200,
        height: 540,
      },
      {
        src: "/images/events/himt-hospital-microscope.webp",
        alt: "A microscope connected to a screen",
        width: 1200,
        height: 540,
      },
    ],
    place: "Gurugram",
    type: "Training",
    description: "Final-year B.Pharm students visited Artemis Hospital.",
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
    date: "2023-11",
    title: "Student session at St. Bede\u2019s College",
    image: {
      src: "/images/events/st-bedes-student-session.webp",
      alt: "Students filling a college hall, seen from the back",
      width: 1200,
      height: 731,
    },
    place: "Shimla",
    type: "Event",
    description: "A full hall for a session with the college\u2019s students.",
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
      width: 1200,
      height: 554,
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
