import type { Logo } from "@/app/components/PageSections";

const logos = (folder: string, names: Record<string, string>): Logo[] =>
  Object.entries(names).map(([file, name]) => ({
    name,
    src: `/images/${folder}/${file}.webp`,
  }));

/** Shown on the previous website as academic clients. */
export const institutions = logos("institutions", {
  "iit-delhi": "IIT Delhi",
  "iit-madras": "IIT Madras",
  "nit-trichy": "NIT Tiruchirappalli",
  gtu: "Gujarat Technological University",
  "jamia-hamdard": "Jamia Hamdard",
  amity: "Amity University",
  srm: "SRM Institute",
  ngf: "NGF College of Engineering",
  "mit-aurangabad": "MIT Aurangabad",
  srimt: "SR Institute of Management and Technology",
  gniot: "GNIOT Group of Institutions",
  vishwaniketan: "Vishwaniketan",
});

export const registrations = logos("registrations", {
  iso: "ISO 9001:2015",
  msme: "MSME",
  startup: "Startup India",
  gem: "Government e-Marketplace",
  nsdc: "National Skill Development Corporation",
  tssc: "Telecom Sector Skill Council",
  updesco: "UPDESCO",
  asme: "ASME",
});

export const clients = logos("clients", {
  accenture: "Accenture",
  capgemini: "Capgemini",
  hcl: "HCL",
  genpact: "Genpact",
  barclays: "Barclays",
  godrej: "Godrej",
  acc: "ACC",
  powergrid: "Power Grid",
  serco: "Serco",
  cvent: "Cvent",
  maxar: "Maxar Technologies",
  allegiant: "Allegiant",
  maxwell: "Maxwell Technologies",
  abjayon: "Abjayon",
  fugenx: "FuGenX",
  storemaven: "Storemaven",
  orpins: "Orpins",
  risklogic: "RiskLogic",
  qualix: "Qualix",
});
