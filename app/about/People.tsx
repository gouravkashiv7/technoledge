import Image from "next/image";
import { advisors, leadership, type Person, team } from "@/lib/team";
import LinkedIn from "../components/LinkedIn";

/** A portrait, or the person's initials until they have supplied one. */
function Portrait({ person, lead }: { person: Person; lead: boolean }) {
  const shape = "aspect-square w-full rounded-panel";
  if (person.image)
    return (
      <Image
        src={person.image}
        alt=""
        width={400}
        height={400}
        sizes={lead ? "(min-width: 64rem) 192px, 88px" : "88px"}
        className={`${shape} bg-surface object-cover`}
      />
    );
  const names = person.name.replace("Dr. ", "").split(" ");
  return (
    <span
      aria-hidden="true"
      className={`${shape} grid place-items-center bg-selected font-display text-2xl font-medium text-link ${lead ? "lg:text-5xl" : ""}`}
    >
      {names.map(([initial]) => initial).join("")}
    </span>
  );
}

function Group({
  title,
  people,
  lead = false,
}: {
  title: string;
  people: Person[];
  /** Larger portraits and names. */
  lead?: boolean;
}) {
  return (
    <div className="border-t border-line pt-8 not-first:mt-12 lg:not-first:mt-16">
      <h3 className="text-sub">{title}</h3>
      <ul
        className={`mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2 ${people.length > 2 ? "xl:grid-cols-3" : ""}`}
      >
        {people.map((person) => (
          // The text goes below the portrait until there is room beside it.
          <li
            key={person.name}
            className={`grid grid-cols-[5.5rem_1fr] gap-x-5 gap-y-3 grid-rows-[auto_1fr] lg:gap-y-2 ${lead ? "lg:grid-cols-[9rem_1fr] xl:grid-cols-[12rem_1fr] xl:gap-x-8" : ""}`}
          >
            <div className="lg:row-span-2">
              <Portrait person={person} lead={lead} />
            </div>
            <div className="self-center lg:self-start">
              <h4
                className={`font-display font-semibold tracking-[-0.015em] text-heading ${lead ? "text-xl xl:text-sub" : "text-lg"}`}
              >
                {person.name}
              </h4>
              <p className="text-[0.9375rem] font-medium text-link">
                {person.role}
              </p>
            </div>
            <div
              className={`col-span-2 max-w-md lg:col-span-1 lg:col-start-2 ${lead ? "" : "text-[0.9375rem]"}`}
            >
              <p>{person.bio}</p>
              {person.linkedin && (
                <LinkedIn name={person.name} href={person.linkedin} />
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function People() {
  return (
    <>
      <Group title="Executive leadership" people={leadership} lead />
      <Group title="Core team" people={team} />
      <Group title="Advisors" people={advisors} />
    </>
  );
}
