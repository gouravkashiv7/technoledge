import Link from "next/link";
import { Chevron } from "./Icons";

const disciplines = [
  {
    title: "Artificial intelligence",
    text: "Machine learning, data science and analytics, taught through projects and offered as a service to businesses.",
    topics: ["Machine learning", "Data science", "Big data"],
    link: { href: "/services/analytics", label: "Analytics services" },
  },
  {
    title: "Robotics",
    text: "Design, product development and testing, supported by robotic linkages and humanoid robots in the lab.",
    topics: ["Robot design", "Testing", "Product development"],
    link: { href: "/centre-of-excellence#smart-labs", label: "Smart labs" },
  },
  {
    title: "Internet of Things",
    text: "Connected devices built with Arduino, Raspberry Pi and laboratory sensors.",
    topics: ["Arduino", "Raspberry Pi", "Sensors"],
    link: { href: "/courses#catalogue", label: "IoT training" },
  },
  {
    title: "Embedded systems",
    text: "Embedded programming, digital circuit design and VLSI for electronics engineers.",
    topics: ["Embedded programming", "SystemVerilog", "Circuit design"],
    link: { href: "/courses#catalogue", label: "Electronics training" },
  },
  {
    title: "Cloud computing",
    text: "Cloud strategy, migration and development, with training on the three main platforms.",
    topics: ["AWS", "Azure", "Google Cloud"],
    link: { href: "/services/cloud", label: "Cloud services" },
  },
  {
    title: "3D printing and product design",
    text: "CAD, reverse engineering and prototyping, from first sketch to printed part.",
    topics: ["SolidWorks", "CATIA", "Fusion 360", "Reverse engineering"],
    link: { href: "/centre-of-excellence#smart-labs", label: "Smart labs" },
  },
  {
    title: "Software engineering",
    text: "Web, mobile and product development for clients, and full stack training for students.",
    topics: ["Full stack", "Java", "Python", "Mobile apps"],
    link: {
      href: "/services/product-development",
      label: "Product development",
    },
  },
  {
    title: "Industrial automation",
    text: "Control systems for manufacturing and process industries.",
    topics: ["PLC", "SCADA", "HMI", "VFD"],
    link: { href: "/courses#catalogue", label: "Automation training" },
  },
];

/** One row opens at a time. Works without JavaScript. */
export default function TechnologyIndex() {
  return (
    <div className="border-b border-line">
      {disciplines.map((item, i) => (
        <details
          key={item.title}
          name="technology"
          open={i === 0}
          className="group border-t border-line"
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-sub font-medium tracking-[-0.02em] text-graphite transition-colors duration-200 hover:text-blue-700 [&::-webkit-details-marker]:hidden">
            {item.title}
            <Chevron className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="pb-7 sm:grid sm:grid-cols-2 sm:gap-8">
            <p>{item.text}</p>
            <div className="mt-4 sm:mt-0">
              <p className="label text-graphite">{item.topics.join(" / ")}</p>
              <Link
                href={item.link.href}
                className="mt-1 inline-flex min-h-11 items-center font-medium text-blue-700 underline-offset-4 hover:underline"
              >
                {item.link.label}
              </Link>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
