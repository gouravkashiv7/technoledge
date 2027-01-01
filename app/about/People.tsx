import Image from "next/image";
import { leadership, type Person, team } from "@/lib/team";

function Portrait({ person, sizes }: { person: Person; sizes: string }) {
  return (
    <Image
      src={person.image}
      alt=""
      width={400}
      height={400}
      sizes={sizes}
      className="aspect-square w-full rounded-panel bg-surface object-cover"
    />
  );
}

/** Leadership first and larger, then the team in compact rows. */
export default function People() {
  return (
    <>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
        {leadership.map((person) => (
          <li
            key={person.name}
            className="max-sm:grid max-sm:grid-cols-[7.5rem_1fr] max-sm:items-start max-sm:gap-5"
          >
            <Portrait
              person={person}
              sizes="(min-width: 88rem) 400px, (min-width: 40rem) 31vw, 120px"
            />
            <div>
              <h3 className="text-sub sm:mt-5">{person.name}</h3>
              <p className="font-medium text-link">{person.role}</p>
              <p className="mt-2">{person.bio}</p>
            </div>
          </li>
        ))}
      </ul>
      <h3 className="mt-14 border-t border-line pt-8 text-sub lg:mt-16">
        Team
      </h3>
      <ul className="mt-8 grid gap-x-8 gap-y-8 lg:grid-cols-2">
        {team.map((person) => (
          <li
            key={person.name}
            className="grid grid-cols-[5.5rem_1fr] items-start gap-5 sm:grid-cols-[7.5rem_1fr]"
          >
            <Portrait person={person} sizes="120px" />
            <div>
              <h4 className="font-display text-lg font-semibold tracking-[-0.015em] text-heading">
                {person.name}
              </h4>
              <p className="text-[0.9375rem] font-medium text-link">
                {person.role}
              </p>
              <p className="mt-1.5 max-w-md text-[0.9375rem]">{person.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
