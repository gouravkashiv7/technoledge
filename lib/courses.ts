export const courseFields = [
  "IT & Computer Science",
  "Mechanical",
  "Civil",
  "Architecture",
  "Electronics",
  "Electrical",
  "Management",
  "Commerce",
  "Science",
] as const;

export type CourseField = (typeof courseFields)[number];

export interface Course {
  title: string;
  detail: string;
  fields: CourseField[];
}

const IT = "IT & Computer Science";

export const courses: Course[] = [
  { title: "Web Development", detail: "Joomla, Drupal, PHP", fields: [IT] },
  { title: "Java", detail: "Core and advanced", fields: [IT] },
  {
    title: "Android Developer",
    detail: "Advanced and comprehensive",
    fields: [IT],
  },
  { title: "ASP.NET", detail: "ASP.NET, Core and MVC", fields: [IT] },
  { title: "Full Stack Developer", detail: "Comprehensive", fields: [IT] },
  {
    title: "Cybersecurity",
    detail: "Infrastructure, application, network, cloud and IoT",
    fields: [IT],
  },
  { title: "Machine Learning & AI", detail: "Comprehensive", fields: [IT] },
  {
    title: "Data Science",
    detail: "Tableau, TensorFlow, Jupyter, Excel",
    fields: [IT],
  },
  {
    title: "Cloud Computing",
    detail: "AWS, Azure, Google Cloud",
    fields: [IT],
  },
  { title: "JavaScript", detail: "Expert", fields: [IT] },
  { title: "Spring Framework", detail: "Complete", fields: [IT] },
  { title: "Flutter", detail: "Complete", fields: [IT] },
  { title: "SQL Bootcamp", detail: "Advanced", fields: [IT] },
  { title: "Ethical Hacking", detail: "Advanced", fields: [IT] },
  {
    title: "Game Development",
    detail: "3D games, Unity, Unreal Engine",
    fields: [IT],
  },
  { title: "Python", detail: "Advanced", fields: [IT, "Electronics"] },
  { title: "Blockchain", detail: "Advanced", fields: [IT] },
  {
    title: "Product Design",
    detail: "AutoCAD, SolidWorks, CATIA, Pro/E, Fusion 360",
    fields: ["Mechanical"],
  },
  {
    title: "Reverse Engineering",
    detail: "Design and product development",
    fields: ["Mechanical"],
  },
  { title: "FEA", detail: "ANSYS, COMSOL, FloTHERM", fields: ["Mechanical"] },
  {
    title: "CFD",
    detail: "ANSYS, Autodesk CFD, SimScale, SolidWorks",
    fields: ["Mechanical"],
  },
  {
    title: "Automobile Overhauling",
    detail: "Comprehensive",
    fields: ["Mechanical"],
  },
  {
    title: "Piping Design",
    detail: "M4 PLANT, SmartDraw",
    fields: ["Mechanical"],
  },
  {
    title: "Structural Analysis",
    detail: "STAAD.Pro, ANSYS, ABAQUS, Revit, COMSOL",
    fields: ["Civil"],
  },
  {
    title: "Structural Design",
    detail: "AutoCAD, Revit, 3ds Max, Civil 3D, SketchUp",
    fields: ["Civil"],
  },
  { title: "Estimation", detail: "Quantity takeoff", fields: ["Civil"] },
  { title: "BIM", detail: "Revit", fields: ["Civil", "Architecture"] },
  { title: "Quantity Surveying", detail: "CAD, Excel", fields: ["Civil"] },
  {
    title: "Tendering and Contract Management",
    detail: "Advanced",
    fields: ["Civil"],
  },
  {
    title: "Procurement Management",
    detail: "Primavera P6, MS Project",
    fields: ["Civil"],
  },
  { title: "MS Project", detail: "Complete", fields: ["Civil", "Management"] },
  {
    title: "Graphic Design & Illustration",
    detail: "Photoshop, Illustrator, InDesign, CorelDRAW",
    fields: ["Architecture", "Science"],
  },
  {
    title: "Interior Design",
    detail: "SketchUp, colour theory",
    fields: ["Architecture"],
  },
  { title: "Revit Architecture", detail: "Advanced", fields: ["Architecture"] },
  { title: "Plan Design", detail: "Architecture", fields: ["Architecture"] },
  { title: "MATLAB", detail: "Comprehensive", fields: ["Electronics"] },
  { title: "SystemVerilog", detail: "VLSI", fields: ["Electronics"] },
  { title: "Analog Circuit Design", detail: "VLSI", fields: ["Electronics"] },
  {
    title: "Embedded Programming",
    detail: "Professional",
    fields: ["Electronics"],
  },
  {
    title: "IoT",
    detail: "Arduino, Raspberry Pi",
    fields: ["Electrical", "Electronics", IT],
  },
  {
    title: "Digital Circuit Design",
    detail: "Eagle, Proteus, KiCad",
    fields: ["Electronics"],
  },
  {
    title: "Robotics",
    detail: "Design, product development and testing",
    fields: ["Electronics", "Electrical"],
  },
  {
    title: "Electrical Circuit Design",
    detail: "AutoCAD",
    fields: ["Electrical"],
  },
  {
    title: "Solar Power Plant Design",
    detail: "Costing, design and installation",
    fields: ["Electrical"],
  },
  {
    title: "Industrial Automation",
    detail: "PLC, SCADA, HMI, VFD",
    fields: ["Electrical"],
  },
  {
    title: "Electric Vehicle Design",
    detail: "Advanced",
    fields: ["Mechanical", "Electrical", "Electronics"],
  },
  {
    title: "Digital Marketing",
    detail: "Complete",
    fields: ["Management", IT, "Commerce", "Science"],
  },
  {
    title: "MIS",
    detail: "Advanced Excel, ERP",
    fields: ["Management", "Commerce", "Science"],
  },
  {
    title: "Supply Chain Management",
    detail: "Complete",
    fields: ["Management", "Science"],
  },
  {
    title: "Financial & Insurance Techniques",
    detail: "Comprehensive",
    fields: ["Management", "Commerce"],
  },
  {
    title: "Human Resource Management",
    detail: "Professional",
    fields: ["Management"],
  },
  {
    title: "E-commerce",
    detail: "Affiliate, SEO, copyrights",
    fields: ["Management"],
  },
  {
    title: "Project Management",
    detail: "Professional",
    fields: ["Management", "Commerce", "Science"],
  },
  {
    title: "Brand Management",
    detail: "Strategy, communication and case studies",
    fields: ["Management"],
  },
  { title: "Big Data", detail: "Professional", fields: ["Management", IT] },
  {
    title: "3D Animation",
    detail: "Blender, Maya, Premiere, After Effects, VFX",
    fields: ["Science"],
  },
];
