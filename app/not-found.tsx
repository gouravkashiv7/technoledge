import type { Metadata } from "next";
import { CallToAction, PageHero } from "./components/PageSections";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Error 404" title="We can't find that page">
        It may have moved, or the address may be mistyped. Use the menu above,
        or start again from the homepage.
      </PageHero>
      <CallToAction
        title="Keep exploring"
        text="Find our courses, services and Centre of Excellence on the homepage."
        href="/"
        label="Go to Homepage"
      />
    </>
  );
}
