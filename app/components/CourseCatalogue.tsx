"use client";

import { useState } from "react";
import { type CourseField, courseFields, courses } from "@/lib/courses";
import { cn } from "@/lib/utils";

export default function CourseCatalogue() {
  const [field, setField] = useState<CourseField>(courseFields[0]);
  const visible = courses.filter((course) => course.fields.includes(field));

  return (
    <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
      <fieldset className="lg:col-span-3">
        <legend className="sr-only">Field</legend>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
          {courseFields.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={field === name}
              onClick={() => setField(name)}
              className={cn(
                "min-h-11 rounded-control border px-4 text-left font-medium transition-colors duration-200 lg:rounded-none lg:border-0 lg:border-l-2",
                field === name
                  ? "border-blue-700 text-blue-700 max-lg:bg-white"
                  : "border-line text-slate hover:text-graphite",
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="lg:col-span-9">
        <p aria-live="polite" className="sr-only">
          {visible.length} programmes in {field}
        </p>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {visible.map((course) => (
            <li key={course.title} className="border-t border-line py-4">
              <h3 className="text-lg tracking-[-0.015em]">{course.title}</h3>
              <p className="text-[0.9375rem]">{course.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
