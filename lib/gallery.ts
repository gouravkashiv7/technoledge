export interface GalleryEvent {
  /** Year and month, as YYYY-MM. */
  date: string;
  title: string;
  place: string;
  type: "Inauguration" | "Placement" | "Training" | "Event";
  description: string;
}

/** Newest first. */
export const galleryEvents: GalleryEvent[] = [
  {
    date: "2022-09",
    title: "Centre of Excellence at IEC Group of Institutions",
    place: "Greater Noida",
    type: "Inauguration",
    description:
      "A new Centre of Excellence and lab opened, with a talk for students by our founder.",
  },
  {
    date: "2022-04",
    title: "Campus drive at RIT",
    place: "Berhampur, Odisha",
    type: "Placement",
    description: "More than 600 students met 8 companies.",
  },
  {
    date: "2022-03",
    title: "Centre of Excellence at VITAM",
    place: "Odisha",
    type: "Inauguration",
    description:
      "A smart lab opened with new research equipment and computers.",
  },
  {
    date: "2022-01",
    title: "IPR awareness programme at MIT",
    place: "Moradabad",
    type: "Training",
    description:
      "500 students learned how to protect their ideas, and each received a certificate.",
  },
  {
    date: "2021-12",
    title: "Centre of Excellence at RIT",
    place: "Berhampur, Odisha",
    type: "Inauguration",
    description:
      "A new lab gave students a place for research and practical skills.",
  },
  {
    date: "2021-10",
    title: "Centre of Excellence at BIT",
    place: "Uttar Pradesh",
    type: "Inauguration",
    description: "A new Centre of Excellence lab opened.",
  },
  {
    date: "2021-04",
    title: "Centre of Excellence at NGF College of Engineering",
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
    place: "Lucknow",
    type: "Inauguration",
    description:
      "A smart lab opened for project-based learning, research and placements.",
  },
  {
    date: "2021-03",
    title: "Centre of Excellence at BNCET",
    place: "Lucknow",
    type: "Inauguration",
    description:
      "An advanced lab opened to support engineering students' careers.",
  },
  {
    date: "2019-10",
    title: "Solar installation training at CU Shah University",
    place: "Gujarat",
    type: "Training",
    description: "Students practised installing solar power systems.",
  },
  {
    date: "2019-02",
    title: "Car assembly training at MIT",
    place: "Aurangabad",
    type: "Training",
    description:
      "More than 80 students joined a 15-day short-term training programme.",
  },
  {
    date: "2019-02",
    title: "Faculty development programme at MIT",
    place: "Aurangabad",
    type: "Training",
    description:
      "Teaching staff explored new methods for interactive education.",
  },
  {
    date: "2018-08",
    title: "World Education Summit",
    place: "Delhi",
    type: "Event",
    description: "Technoledge took part in the summit.",
  },
  {
    date: "2018-05",
    title: "Placement drive at KIPM",
    place: "Gorakhpur",
    type: "Placement",
    description: "Students met employers on campus.",
  },
  {
    date: "2018-01",
    title: "Bihar Rozgaar Mela",
    place: "Patna",
    type: "Placement",
    description: "Almost 3,500 young people took part in the job fair.",
  },
  {
    date: "2017-12",
    title: "Acknowledgement from the Rajasthan Government",
    place: "Jaipur",
    type: "Event",
    description: "Technoledge was recognised for its work.",
  },
  {
    date: "2017-12",
    title: "Placement drive at Shobhit University",
    place: "Uttar Pradesh",
    type: "Placement",
    description: "Students met employers on campus.",
  },
  {
    date: "2017-09",
    title: "Placement drive at Green Hills",
    place: "Solan",
    type: "Placement",
    description: "Students met employers on campus.",
  },
];
