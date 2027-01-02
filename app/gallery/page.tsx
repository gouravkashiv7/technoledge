import { galleryEvents } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import Collaborations from "../components/Collaborations";
import { CallToAction, PageHero, Section } from "../components/PageSections";
import GalleryBrowser from "./GalleryBrowser";

export const metadata = pageMetadata(
  "Campus Labs, Training & Placement Gallery",
  "University collaborations, laboratory inaugurations, placement drives, training programmes and events delivered by Technoledge across India.",
  "/gallery",
);

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Laboratories, training and placement drives across India"
        image={{
          src: "/images/events/bncet-lab-opening.webp",
          alt: "Guests beside a student project vehicle at the BNCET laboratory opening, Lucknow",
        }}
      >
        A record of the laboratories we have opened and the programmes we have
        run with institutions since 2017.
      </PageHero>
      <Section
        title="University agreements"
        intro="Signed agreements, and what each one covers. A centre appears under our work by year once it has opened."
        id="collaborations"
      >
        <Collaborations />
      </Section>
      <Section
        title="Our work by year"
        intro="Select a photograph to see it in full."
        id="work"
        alt
      >
        <GalleryBrowser events={galleryEvents} />
      </Section>
      <CallToAction
        title="Plan a programme with us"
        text="Arrange a placement drive, workshop or laboratory at your institution."
      />
    </>
  );
}
