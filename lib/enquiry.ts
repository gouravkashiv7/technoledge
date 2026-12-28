export const enquiryTopics = [
  { value: "general", label: "General enquiry" },
  { value: "centre-of-excellence", label: "Centre of Excellence" },
  { value: "courses", label: "Course registration" },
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
  cvUrl: 500,
  message: 5000,
} as const;

export type EnquiryField =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "topic"
  | "cvUrl"
  | "message";

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export interface Enquiry {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: EnquiryTopic;
  cvUrl: string;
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

function isWebUrl(value: string) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function parseEnquiry(
  form: FormData,
): { enquiry: Enquiry } | { errors: EnquiryErrors } {
  const topic = readLine(form, "topic");
  const errors: EnquiryErrors = {};
  const values = {
    firstName: readLine(form, "firstName"),
    lastName: readLine(form, "lastName"),
    email: readLine(form, "email"),
    phone: readLine(form, "phone"),
    cvUrl: topic === "job-application" ? readLine(form, "cvUrl") : "",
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
  if (
    values.cvUrl &&
    (values.cvUrl.length > enquiryLimits.cvUrl || !isWebUrl(values.cvUrl))
  )
    errors.cvUrl = "Enter a full link that starts with https://.";
  if (values.message.length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  else if (values.message.length > enquiryLimits.message)
    errors.message = `Use ${enquiryLimits.message} characters or fewer.`;

  if (!isEnquiryTopic(topic)) {
    errors.topic = "Choose a topic.";
    return { errors };
  }
  if (Object.keys(errors).length > 0) return { errors };
  return { enquiry: { ...values, topic } };
}
