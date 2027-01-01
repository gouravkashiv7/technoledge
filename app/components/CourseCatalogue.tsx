"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { type CourseField, courseFields, courses } from "@/lib/courses";
import { cn } from "@/lib/utils";

const all = "All programmes";
const fields = [all, ...courseFields] as const;
const inField = (field: string) =>
  field === all
    ? courses
    : courses.filter((course) => course.fields.includes(field as CourseField));

export default function CourseCatalogue() {
  const [field, setField] = useState<string>(all);
  const [search, setSearch] = useState("");
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = inField(field).filter((course) => {
    const text = `${course.title} ${course.detail}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <label
          htmlFor="course-search"
          className="block text-sm font-medium text-heading"
        >
          Search by subject or tool
        </label>
        <Input
          id="course-search"
          type="search"
          value={search}
          placeholder="Python, CAD, solar"
          onChange={(event) => setSearch(event.target.value)}
          className="mt-2"
        />
        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-heading">Field</legend>
          <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {fields.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={field === name}
                onClick={() => setField(name)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-control border px-3.5 text-left text-[0.9375rem] font-medium transition-colors duration-200 lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4 lg:text-base",
                  field === name
                    ? "border-link text-link max-lg:bg-raised"
                    : "border-line hover:text-heading",
                )}
              >
                {name}
                <span aria-hidden="true" className="text-sm tabular-nums">
                  {inField(name).length}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="lg:col-span-9 lg:pl-4">
        <p aria-live="polite" className="pb-4 text-sm">
          {visible.length === 1
            ? "1 programme"
            : `${visible.length} programmes`}
          {field !== all && ` in ${field}`}.
          {visible.length > 0 && " Select one to ask about dates and fees."}
        </p>
        {visible.length > 0 ? (
          <ul className="grid gap-x-8 border-b border-line sm:grid-cols-2">
            {visible.map((course) => (
              <li key={course.title} className="border-t border-line">
                <Link
                  href={`/contact?topic=courses&course=${encodeURIComponent(course.title)}`}
                  prefetch={false}
                  className="group block h-full py-4"
                >
                  <h3 className="text-lg tracking-[-0.015em] transition-colors duration-200 group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                    {course.title}
                  </h3>
                  {course.detail && (
                    <p className="text-[0.9375rem]">{course.detail}</p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-t border-line py-8">
            <p className="text-lg text-heading">
              No programme{field !== all && ` in ${field}`} matches &ldquo;
              {search}&rdquo;.
            </p>
            {field !== all && (
              <button
                type="button"
                onClick={() => setField(all)}
                className="min-h-11 cursor-pointer font-medium text-link underline underline-offset-4"
              >
                Search all programmes
              </button>
            )}
            <p className="mt-1">
              We adapt courses to what a group needs.{" "}
              <Link
                href="/contact?topic=courses"
                className="font-medium text-link underline underline-offset-4"
              >
                Tell us what you want to learn
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
