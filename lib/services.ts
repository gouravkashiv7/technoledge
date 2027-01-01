import type { Feature } from "@/app/components/PageSections";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  /** For search results: up to 47 and 155 characters. */
  search: { title: string; description: string };
  summary: string;
  offerings: Feature[];
  extrasTitle: string;
  extras: string[];
  group: ServiceGroup;
  /** Worth settling before the first conversation. Advice, not claims. */
  questions: string[];
  /** Titles from lib/courses.ts that teach the same subject. */
  courses: string[];
}

export const serviceGroups = {
  build: {
    title: "Build something new",
    text: "From a first idea to a working product or platform.",
  },
  improve: {
    title: "Improve what you run",
    text: "Get more from the systems, data and processes you already have.",
  },
} as const;

export type ServiceGroup = keyof typeof serviceGroups;

export const services: Service[] = [
  {
    slug: "cloud",
    search: {
      title: "Cloud Consulting & Migration Services",
      description:
        "Cloud strategy, migration, development and integration, from the first readiness check to ongoing maintenance, on public, private or multicloud.",
    },
    title: "Cloud services",
    tagline: "Architecture design and implementation",
    summary:
      "Plan, build and run cloud systems that fit your business, from the first readiness check to ongoing maintenance.",
    offerings: [
      {
        title: "Strategy consulting",
        description:
          "Set a clear cloud adoption plan before you move anything.",
      },
      {
        title: "Infrastructure analysis",
        description:
          "Review your current systems and estimate the effort and cost of moving.",
      },
      {
        title: "Technology selection",
        description:
          "Choose the cloud tools and platforms that suit your needs.",
      },
      {
        title: "Migration",
        description:
          "Move existing software to the cloud and improve it along the way.",
      },
      {
        title: "Cloud development",
        description:
          "Build new applications designed for the cloud from the start.",
      },
      {
        title: "Integration",
        description:
          "Connect cloud apps with your on-site systems and other clouds.",
      },
    ],
    extrasTitle: "Deployment models",
    extras: [
      "Public cloud",
      "Private cloud",
      "Virtual private cloud",
      "Multicloud",
    ],
    group: "build",
    questions: [
      "Which systems do you want to move first, and which must stay on your own premises?",
      "Where is your data allowed to be stored?",
      "How much downtime can each system accept?",
      "Who will look after the system once it is running?",
    ],
    courses: ["Cloud Computing"],
  },
  {
    slug: "salesforce",
    search: {
      title: "Salesforce Consulting & Development",
      description:
        "Salesforce migration, custom integration, automation and user training, whether you are new to the platform or improving a setup you already use.",
    },
    title: "Salesforce",
    tagline: "Consulting and development",
    summary:
      "Get more from Salesforce, whether you’re new to the platform or improving a setup you already use.",
    offerings: [
      {
        title: "Migration",
        description:
          "Clean and move your data, and map your workflows to Salesforce.",
      },
      {
        title: "Custom integration",
        description:
          "Tailor dashboards and apps, and connect your other data sources.",
      },
      {
        title: "User adoption",
        description:
          "Help your team settle in with onboarding and continued support.",
      },
      {
        title: "Process automation",
        description: "Save time and reduce errors in day-to-day operations.",
      },
      {
        title: "Optimisation",
        description: "Improve how you use the features you already pay for.",
      },
      {
        title: "Development",
        description: "Build web and mobile apps that extend Salesforce.",
      },
    ],
    extrasTitle: "Where it helps",
    extras: [
      "Customer management",
      "Business process management",
      "Enterprise integration",
      "Dedicated teams",
    ],
    group: "improve",
    questions: [
      "Are you starting with Salesforce or improving a setup you already have?",
      "Which teams will use it, and what do they track today?",
      "Where is your customer data kept now?",
      "Which other systems does it need to exchange data with?",
    ],
    courses: [],
  },
  {
    slug: "blockchain",
    search: {
      title: "Blockchain Consulting & Development",
      description:
        "Find out where blockchain is useful for your business. Strategy, audits, security assessment, smart contracts, dApps and private blockchains.",
    },
    title: "Blockchain",
    tagline: "Consulting and development",
    summary:
      "Find out where blockchain is useful for your business, then build it securely.",
    offerings: [
      {
        title: "Strategy",
        description: "Weigh the benefits and drawbacks before you commit.",
      },
      {
        title: "Audit",
        description: "Check design, logic, performance and resilience.",
      },
      {
        title: "Security assessment",
        description: "Find weak points and strengthen your solution.",
      },
      {
        title: "Smart contracts",
        description: "Automate agreements and transactions.",
      },
      {
        title: "Decentralised apps",
        description: "Build and integrate dApps into your operations.",
      },
      {
        title: "Private blockchains",
        description: "Share data between trusted parties on your own network.",
      },
    ],
    extrasTitle: "Also available",
    extras: [
      "NFT development",
      "DeFi development",
      "Blockchain marketplaces",
      "Identity and access management",
    ],
    group: "build",
    questions: [
      "Which parties need to share the same record?",
      "Why does an ordinary shared database not meet the need?",
      "Which rules or regulators apply to the transactions?",
      "Is there an existing contract or chain that needs an audit?",
    ],
    courses: ["Blockchain"],
  },
  {
    slug: "analytics",
    search: {
      title: "Data Analytics & Machine Learning Services",
      description:
        "Turn data into decisions with data strategy, quality checks, dashboards, machine learning and connected devices, planned around your use case.",
    },
    title: "Analytics",
    tagline: "Data science and business intelligence",
    summary:
      "Turn your data into decisions, from simple dashboards to machine learning.",
    offerings: [
      {
        title: "Data strategy",
        description: "Find the use cases that will make the most difference.",
      },
      {
        title: "Data quality",
        description: "Check whether your data is accurate and well structured.",
      },
      {
        title: "Data preparation",
        description: "Clean and organise data so you can rely on it.",
      },
      {
        title: "Business intelligence",
        description: "Build reports and dashboards your teams will use.",
      },
      {
        title: "Machine learning",
        description:
          "Train and deploy models that find patterns and make forecasts.",
      },
      {
        title: "Internet of Things",
        description: "Collect and use data from connected devices.",
      },
    ],
    extrasTitle: "Types of analysis",
    extras: [
      "Descriptive",
      "Predictive",
      "Prescriptive",
      "Process optimisation",
    ],
    group: "improve",
    questions: [
      "Which decision do you want the data to support?",
      "Where is the data kept, and who owns it?",
      "How often does it change, and how quickly do you need an answer?",
      "Who will use the reports or predictions?",
    ],
    courses: ["Data Science", "Big Data", "Machine Learning & AI"],
  },
  {
    slug: "education-software",
    search: {
      title: "Education Software & LMS Development",
      description:
        "Academic management, learning platforms and education apps that help institutions teach, assess and manage in one place, in the cloud or on site.",
    },
    title: "Education software",
    tagline: "Learning and academic management",
    summary:
      "Software that helps institutions teach, assess and manage in one place.",
    offerings: [
      {
        title: "Academic software",
        description: "Manage learning and track student progress.",
      },
      {
        title: "Learning management",
        description: "Host lessons, quizzes and records in one system.",
      },
      {
        title: "E-learning platforms",
        description:
          "Give learners access from any device, in the cloud or on site.",
      },
      {
        title: "Education apps",
        description:
          "Handle scheduling, attendance, online tests and accounts.",
      },
      {
        title: "Business training",
        description: "Onboard and train staff, and see how well it works.",
      },
      {
        title: "Self-paced learning",
        description: "Let learners study at their own speed.",
      },
    ],
    extrasTitle: "What you gain",
    extras: [
      "Engaged learners",
      "Supported teachers",
      "Protected data",
      "Simpler processes",
    ],
    group: "build",
    questions: [
      "How many students, teachers and campuses will use it?",
      "Which records do you keep now, and in what form?",
      "Does it need to work with your examination or accounts system?",
      "Will people use it on phones, on campus computers or both?",
    ],
    courses: [],
  },
  {
    slug: "product-development",
    search: {
      title: "Software Product Development",
      description:
        "Take a software product from idea to launch: consulting, design, MVP and SaaS development, custom builds and upgrades that keep it improving.",
    },
    title: "Product development",
    tagline: "Software product engineering",
    summary:
      "Take a product from idea to launch, and keep improving it afterwards.",
    offerings: [
      {
        title: "Product consulting",
        description: "Test whether your idea works before you invest in it.",
      },
      {
        title: "Product design",
        description:
          "Create clear, attractive interfaces based on user research.",
      },
      {
        title: "MVP development",
        description: "Build a first version and learn from real feedback.",
      },
      {
        title: "Custom development",
        description: "Get a product built around your strategy.",
      },
      {
        title: "Product upgrades",
        description: "Add features your customers ask for.",
      },
      {
        title: "SaaS development",
        description: "Build subscription software that can grow.",
      },
    ],
    extrasTitle: "Also available",
    extras: [
      "Outsourced developers",
      "In-product analytics",
      "Post-launch support",
    ],
    group: "build",
    questions: [
      "Who will use the product, and what do they use today?",
      "What must the first version do, and what can wait?",
      "Is there an existing design or codebase to build on?",
      "When do you need it in front of users?",
    ],
    courses: ["Full Stack Development", "Flutter", "Android Development"],
  },
  {
    slug: "test-automation",
    search: {
      title: "Software Testing & Test Automation",
      description:
        "Find problems before your users do. Functional, performance, usability, compatibility, manual and automated testing for web, desktop and mobile.",
    },
    title: "Test automation and quality",
    tagline: "Software testing",
    summary:
      "Find problems before your users do, with manual and automated testing.",
    offerings: [
      {
        title: "Functional testing",
        description: "Check that every feature does what it should.",
      },
      {
        title: "Performance testing",
        description: "See how your software copes with heavy use.",
      },
      {
        title: "Usability testing",
        description: "Learn how easy your product is for real people.",
      },
      {
        title: "Compatibility testing",
        description: "Test across browsers, devices and operating systems.",
      },
      {
        title: "Manual testing",
        description: "Explore the product by hand to find hidden issues.",
      },
      {
        title: "Automated testing",
        description: "Repeat checks quickly each time you make a change.",
      },
    ],
    extrasTitle: "What we test",
    extras: ["Web apps", "Desktop apps", "Mobile apps"],
    group: "improve",
    questions: [
      "Is it a web, desktop or mobile product?",
      "How often do you release?",
      "Which failures have reached your users before?",
      "Are any tests written down or automated already?",
    ],
    courses: [],
  },
  {
    slug: "billing-insurance",
    search: {
      title: "Medical Billing & Insurance Support",
      description:
        "Reduce paperwork for medical practices: billing and collection, insurance verification, denial management, credentialing and revenue reports.",
    },
    title: "Billing and insurance",
    tagline: "Medical billing support",
    summary: "Reduce paperwork for medical practices and keep claims moving.",
    offerings: [
      {
        title: "Billing and collection",
        description: "Submit claims on time and follow up on older ones.",
      },
      {
        title: "Insurance verification",
        description: "Confirm patient eligibility before treatment.",
      },
      {
        title: "Denial management",
        description: "Find out why claims are refused and fix the cause.",
      },
      {
        title: "Credentialing",
        description: "Handle the paperwork to join insurance networks.",
      },
      {
        title: "Patient statements",
        description: "Send clear bills that patients can understand.",
      },
      {
        title: "Revenue reports",
        description: "See how your billing performs, whenever you need to.",
      },
    ],
    extrasTitle: "Also available",
    extras: [
      "Patient data entry",
      "Payment posting",
      "Value-based care support",
    ],
    group: "improve",
    questions: [
      "How many claims do you submit in a typical month?",
      "Which practice management software do you use?",
      "What share of claims is refused, and why?",
      "Which parts of billing do you want to keep in-house?",
    ],
    courses: [],
  },
];
