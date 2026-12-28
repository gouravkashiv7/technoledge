import type { Feature } from "@/app/components/PageSections";

export interface Service {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  summary: string;
  offerings: Omit<Feature, "icon">[];
  extrasTitle: string;
  extras: string[];
}

export const services: Service[] = [
  {
    slug: "cloud",
    icon: "cloud_queue",
    title: "Cloud Services",
    tagline: "Architecture design and implementation",
    summary:
      "Plan, build and run cloud systems that fit your business, from the first readiness check to ongoing maintenance.",
    offerings: [
      {
        title: "Strategy Consulting",
        description:
          "Set a clear cloud adoption plan before you move anything.",
      },
      {
        title: "Infrastructure Analysis",
        description:
          "Review your current systems and estimate the effort and cost of moving.",
      },
      {
        title: "Technology Selection",
        description:
          "Choose the cloud tools and platforms that suit your needs.",
      },
      {
        title: "Migration",
        description:
          "Move existing software to the cloud and improve it along the way.",
      },
      {
        title: "Cloud Development",
        description:
          "Build new applications designed for the cloud from the start.",
      },
      {
        title: "Integration",
        description:
          "Connect cloud apps with your on-site systems and other clouds.",
      },
    ],
    extrasTitle: "Deployment Models",
    extras: [
      "Public cloud",
      "Private cloud",
      "Virtual private cloud",
      "Multicloud",
    ],
  },
  {
    slug: "salesforce",
    icon: "groups",
    title: "Salesforce",
    tagline: "Consulting and development",
    summary:
      "Get more from Salesforce, whether you're new to the platform or improving a setup you already use.",
    offerings: [
      {
        title: "Migration",
        description:
          "Clean and move your data, and map your workflows to Salesforce.",
      },
      {
        title: "Custom Integration",
        description:
          "Tailor dashboards and apps, and connect your other data sources.",
      },
      {
        title: "User Adoption",
        description:
          "Help your team settle in with onboarding and continued support.",
      },
      {
        title: "Process Automation",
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
    extrasTitle: "Where It Helps",
    extras: [
      "Customer management",
      "Business process management",
      "Enterprise integration",
      "Dedicated teams",
    ],
  },
  {
    slug: "blockchain",
    icon: "link",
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
        title: "Security Assessment",
        description: "Find weak points and strengthen your solution.",
      },
      {
        title: "Smart Contracts",
        description: "Automate agreements and transactions.",
      },
      {
        title: "Decentralised Apps",
        description: "Build and integrate dApps into your operations.",
      },
      {
        title: "Private Blockchains",
        description: "Share data between trusted parties on your own network.",
      },
    ],
    extrasTitle: "Also Available",
    extras: [
      "NFT development",
      "DeFi development",
      "Blockchain marketplaces",
      "Identity and access management",
    ],
  },
  {
    slug: "analytics",
    icon: "insights",
    title: "Analytics",
    tagline: "Data science and business intelligence",
    summary:
      "Turn your data into decisions, from simple dashboards to machine learning.",
    offerings: [
      {
        title: "Data Strategy",
        description: "Find the use cases that will make the most difference.",
      },
      {
        title: "Data Quality",
        description: "Check whether your data is accurate and well structured.",
      },
      {
        title: "Data Preparation",
        description: "Clean and organise data so you can rely on it.",
      },
      {
        title: "Business Intelligence",
        description: "Build reports and dashboards your teams will use.",
      },
      {
        title: "Machine Learning",
        description:
          "Train and deploy models that find patterns and make forecasts.",
      },
      {
        title: "Internet of Things",
        description: "Collect and use data from connected devices.",
      },
    ],
    extrasTitle: "Types of Analysis",
    extras: [
      "Descriptive",
      "Predictive",
      "Prescriptive",
      "Process optimisation",
    ],
  },
  {
    slug: "education-software",
    icon: "school",
    title: "Education Software",
    tagline: "Learning and academic management",
    summary:
      "Software that helps institutions teach, assess and manage in one place.",
    offerings: [
      {
        title: "Academic Software",
        description: "Manage learning and track student progress.",
      },
      {
        title: "Learning Management",
        description: "Host lessons, quizzes and records in one system.",
      },
      {
        title: "E-learning Platforms",
        description:
          "Give learners access from any device, in the cloud or on site.",
      },
      {
        title: "Education Apps",
        description:
          "Handle scheduling, attendance, online tests and accounts.",
      },
      {
        title: "Business Training",
        description: "Onboard and train staff, and see how well it works.",
      },
      {
        title: "Self-paced Learning",
        description: "Let learners study at their own speed.",
      },
    ],
    extrasTitle: "What You Gain",
    extras: [
      "Engaged learners",
      "Supported teachers",
      "Protected data",
      "Simpler processes",
    ],
  },
  {
    slug: "product-development",
    icon: "rocket_launch",
    title: "Product Development",
    tagline: "Software product engineering",
    summary:
      "Take a product from idea to launch, and keep improving it afterwards.",
    offerings: [
      {
        title: "Product Consulting",
        description: "Test whether your idea works before you invest in it.",
      },
      {
        title: "Product Design",
        description:
          "Create clear, attractive interfaces based on user research.",
      },
      {
        title: "MVP Development",
        description: "Build a first version and learn from real feedback.",
      },
      {
        title: "Custom Development",
        description: "Get a product built around your strategy.",
      },
      {
        title: "Product Upgrades",
        description: "Add features your customers ask for.",
      },
      {
        title: "SaaS Development",
        description: "Build subscription software that can grow.",
      },
    ],
    extrasTitle: "Also Available",
    extras: [
      "Outsourced developers",
      "In-product analytics",
      "Post-launch support",
    ],
  },
  {
    slug: "test-automation",
    icon: "fact_check",
    title: "Test Automation and Quality",
    tagline: "Software testing",
    summary:
      "Find problems before your users do, with manual and automated testing.",
    offerings: [
      {
        title: "Functional Testing",
        description: "Check that every feature does what it should.",
      },
      {
        title: "Performance Testing",
        description: "See how your software copes with heavy use.",
      },
      {
        title: "Usability Testing",
        description: "Learn how easy your product is for real people.",
      },
      {
        title: "Compatibility Testing",
        description: "Test across browsers, devices and operating systems.",
      },
      {
        title: "Manual Testing",
        description: "Explore the product by hand to find hidden issues.",
      },
      {
        title: "Automated Testing",
        description: "Repeat checks quickly each time you make a change.",
      },
    ],
    extrasTitle: "What We Test",
    extras: ["Web apps", "Desktop apps", "Mobile apps"],
  },
  {
    slug: "billing-insurance",
    icon: "receipt_long",
    title: "Billing and Insurance",
    tagline: "Medical billing support",
    summary: "Reduce paperwork for medical practices and keep claims moving.",
    offerings: [
      {
        title: "Billing and Collection",
        description: "Submit claims on time and follow up on older ones.",
      },
      {
        title: "Insurance Verification",
        description: "Confirm patient eligibility before treatment.",
      },
      {
        title: "Denial Management",
        description: "Find out why claims are refused and fix the cause.",
      },
      {
        title: "Credentialing",
        description: "Handle the paperwork to join insurance networks.",
      },
      {
        title: "Patient Statements",
        description: "Send clear bills that patients can understand.",
      },
      {
        title: "Revenue Reports",
        description: "See how your billing performs, whenever you need to.",
      },
    ],
    extrasTitle: "Also Available",
    extras: [
      "Patient data entry",
      "Payment posting",
      "Value-based care support",
    ],
  },
];
