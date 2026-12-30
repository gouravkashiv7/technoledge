export const enquiryTopics = [
  { value: "general", label: "General enquiry" },
  { value: "centre-of-excellence", label: "Centre of Excellence" },
  { value: "courses", label: "Course registration" },
  { value: "it-services", label: "IT services" },
  { value: "hiring", label: "Hire through Workeva" },
  { value: "job-application", label: "Job application" },
  { value: "office-space", label: "Workux office space" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];

export function isEnquiryTopic(value: unknown): value is EnquiryTopic {
  return enquiryTopics.some((topic) => topic.value === value);
}

export const enquiryLimits = {
  name: 80,
  email: 254,
  phone: 20,
  message: 5000,
  /** Spam often carries many links. */
  links: 3,
} as const;

/** The request limit in next.config.ts leaves room for this. */
export const maxCvBytes = 3 * 1024 * 1024;

export type EnquiryField =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "topic"
  | "cv"
  | "message";

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export interface Enquiry {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: EnquiryTopic;
  cv?: { extension: string; content: Buffer };
  message: string;
}

function read(form: FormData, field: string) {
  const value = form.get(field);
  return typeof value === "string" ? value.trim() : "";
}

/** Single-line fields end up in email headers, so control characters become spaces. */
function readLine(form: FormData, field: string) {
  return read(form, field)
    .replace(/\p{Cc}+/gu, " ")
    .trim();
}

/** Checks the file's first bytes, because its name and type can be faked. */
const cvSignatures: Record<string, string> = {
  pdf: "25504446",
  docx: "504b0304",
  doc: "d0cf11e0",
};

async function readCv(form: FormData) {
  const file = form.get("cv");
  if (!(file instanceof File) || file.size === 0) return {};
  if (file.size > maxCvBytes) return { error: "Choose a file under 3 MB." };
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const content = Buffer.from(await file.arrayBuffer());
  if (
    !Object.hasOwn(cvSignatures, extension) ||
    content.subarray(0, 4).toString("hex") !== cvSignatures[extension]
  )
    return { error: "Choose a PDF, DOC or DOCX file." };
  return { cv: { extension, content } };
}

export async function parseEnquiry(
  form: FormData,
): Promise<{ enquiry: Enquiry } | { errors: EnquiryErrors }> {
  const topic = readLine(form, "topic");
  const errors: EnquiryErrors = {};
  const values = {
    firstName: readLine(form, "firstName"),
    lastName: readLine(form, "lastName"),
    email: readLine(form, "email"),
    phone: readLine(form, "phone"),
    message: read(form, "message"),
  };

  for (const field of ["firstName", "lastName"] as const) {
    const label = field === "firstName" ? "first name" : "last name";
    if (!values[field]) errors[field] = `Enter your ${label}.`;
    else if (values[field].length > enquiryLimits.name)
      errors[field] = `Use ${enquiryLimits.name} characters or fewer.`;
  }
  if (
    values.email.length > enquiryLimits.email ||
    !/^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]+$/.test(
      values.email,
    )
  )
    errors.email = "Enter a valid email address.";
  if (values.phone && !/^\+?[\d\s()-]{7,20}$/.test(values.phone))
    errors.phone = "Enter a valid phone number, or leave this blank.";
  const { cv, error: cvError } =
    topic === "job-application" ? await readCv(form) : {};
  if (cvError) errors.cv = cvError;
  if (values.message.length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  else if (values.message.length > enquiryLimits.message)
    errors.message = `Use ${enquiryLimits.message} characters or fewer.`;
  else if (
    (values.message.match(/https?:\/\/|www\./gi) ?? []).length >
    enquiryLimits.links
  )
    errors.message = `Use no more than ${enquiryLimits.links} links.`;

  if (!isEnquiryTopic(topic)) {
    errors.topic = "Choose a topic.";
    return { errors };
  }
  if (Object.keys(errors).length > 0) return { errors };
  return { enquiry: { ...values, topic, cv } };
}
