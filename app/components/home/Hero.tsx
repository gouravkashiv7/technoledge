import { getImageProps } from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowOut } from "../Icons";
import HeroScene from "./HeroScene";

const alt =
  "Concept image of an engineering laboratory: a robotic arm above a fixture table, with a 3D printer, workstation and electronics bench behind it";

export default function Hero() {
  const {
    props: { srcSet: wide },
  } = getImageProps({
    src: "/images/lab/hero.webp",
    alt,
    width: 1920,
    height: 1080,
    sizes: "100vw",
    quality: 80,
  });
  const { props: phone } = getImageProps({
    src: "/images/lab/hero-phone.webp",
    alt,
    width: 1080,
    height: 1080,
    sizes: "100vw",
    quality: 70,
    priority: true,
  });

  return (
    <section className="on-dark bg-navy-950 relative isolate overflow-hidden lg:flex lg:min-h-[min(calc(100svh-4.5rem),54rem)] lg:items-center">
      <div className="shell relative z-10 pt-14 pb-10 lg:py-20">
        <div className="max-w-[40rem] lg:max-w-[29rem] xl:max-w-[38rem]">
          <p className="label uppercase text-blue-300">
            Technology / Research / Industry partnerships
          </p>
          <h1 className="mt-6 text-hero">
            Engineering the future of applied education.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[#c6d1de]">
            Technoledge establishes Centres of Excellence, builds advanced
            technology labs and connects academic institutions with industry
            through practical training, research and technology services.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="#solutions">Explore our solutions</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/contact?topic=centre-of-excellence">
                Partner with us
                <ArrowOut />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative -z-10 lg:absolute lg:inset-0">
        <picture>
          <source media="(min-width: 64rem)" srcSet={wide} sizes="100vw" />
          <img
            {...phone}
            alt={alt}
            className="aspect-square w-full object-cover sm:aspect-4/3 lg:aspect-auto lg:h-full lg:object-[72%_50%]"
          />
        </picture>
        <HeroScene className="absolute inset-0 hidden lg:block [&_canvas]:object-cover [&_canvas]:object-[72%_50%]" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-navy-950 from-15% via-navy-950/85 via-44% to-transparent to-66% lg:block" />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-navy-950 to-transparent lg:hidden" />
        <p className="label absolute bottom-4 right-[clamp(1.25rem,4vw,3rem)] rounded bg-navy-950/80 px-2 py-1 text-white">
          Concept visualisation
        </p>
      </div>
    </section>
  );
}
