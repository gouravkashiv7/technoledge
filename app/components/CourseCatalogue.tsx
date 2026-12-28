"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { type CourseField, courseFields, courses } from "@/lib/courses";

export default function CourseCatalogue() {
  const [field, setField] = useState<CourseField | "All">("All");
  const visible =
    field === "All" ? courses : courses.filter((c) => c.fields.includes(field));

  return (
    <>
      <fieldset className="flex flex-wrap justify-center gap-2 mb-6">
        <legend className="sr-only">Filter courses by field</legend>
        {(["All", ...courseFields] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={field === option}
            onClick={() => setField(option)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
              field === option
                ? "bg-accent border-accent text-text-inverse"
                : "bg-surface border-accent/20 text-text-secondary hover:border-accent"
            }`}
          >
            {option}
          </button>
        ))}
      </fieldset>
      <p
        aria-live="polite"
        className="text-center text-sm text-text-muted mb-8"
      >
        {visible.length} courses
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visible.map((course) => (
          <li key={course.title}>
            <Card className="h-full gap-1 p-5 rounded-2xl bg-surface border-accent/10">
              <h3 className="font-bold text-text-primary">{course.title}</h3>
              <p className="text-sm text-text-muted">{course.detail}</p>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
