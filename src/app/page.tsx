import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EstimateForm } from "@/components/EstimateForm";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { NEIGHBORHOODS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Aurofresh Cleaning | House & Commercial Cleaning in Orlando, FL",
  description:
    "Residential and commercial cleaning in Downtown Orlando, College Park, Thornton Park, Winter Park & Maitland. Book in 3 steps or call Aurofresh Cleaning at (321) 594-6660.",
  path: "/",
  absoluteTitle: true,
});

const services = [
  {
    title: "Residential House & Apartment Cleaning",
    copy: "Routine care for kitchens, baths, bedrooms, and living areas in Orlando homes and apartments.",
    href: "/residential-cleaning/",
    image: "/images/residential-living.webp",
    alt: "Bright living room with a light sofa and natural window light",
  },
  {
    title: "Commercial Office & Studio Janitorial",
    copy: "Reception, desks, restrooms, and shared spaces kept ready for teams and clients.",
    href: "/commercial-cleaning/",
    image: "/images/commercial-office.webp",
    alt: "Modern office window desk with city views",
  },
  {
    title: "Deep Cleaning & Refresh",
    copy: "A more detailed reset for kitchens, baths, and high-touch surfaces that need extra attention.",
    href: "/residential-cleaning/",
    image: "/images/deep-clean-detail.webp",
    alt: "Sparkling kitchen counter with a folded cloth and small plant",
  },
  {
    title: "Move-In / Move-Out Cleaning",
    copy: "Empty-home detailing for apartments and houses before keys change hands.",
    href: "/residential-cleaning/",
    image: "/images/move-in-out.webp",
    alt: "Bright apartment living area with large windows",
  },
  {
    title: "Recurring Weekly / Bi-Weekly Maintenance Plans",
    copy: "Sample plan options for homes and workplaces that want a steady cleaning rhythm.",
    href: "/book/",
    image: "/images/residential-kitchen.webp",
    alt: "Clean white kitchen with marble island and hex tile backsplash",
  },
];

const steps = [
  {
    number: "1",
    title: "Tell Us About Your Space",
    copy: "Share the service type, rooms, and Orlando neighborhood.",
  },
  {
    number: "2",
    title: "Pick Your Date & Plan",
    copy: "Choose a preferred window and whether you want a one-time or recurring visit.",
  },
  {
    number: "3",
    title: "Enjoy a Fresh Space",
    copy: "Confirm details by phone or email, then come home or back to the office to a reset space.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-cloud">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:py-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
              Orlando residential & commercial cleaning
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
              Fresh, Reliable Residential & Commercial Cleaning Across Orlando
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-body sm:text-lg">
              Trusted local cleaning teams serving Downtown Orlando, Lake Eola,
              College Park, Thornton Park, Winter Park & Maitland.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white transition hover:bg-mint-dark"
              >
                Book Your Cleaning in 3 Steps
              </Link>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-navy transition hover:border-mint"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <SiteImage
                src="/images/hero-living-room.webp"
                alt="Sunlit living room with a leather sofa, plants, and large windows"
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>
          </div>
          <EstimateForm />
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
            Book in 3 Steps
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy">
            A simple path from first note to a fresh space
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-mint text-sm font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-body">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cloud px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
            Core services
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy">
            Cleaning for homes, apartments, offices, and studios
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <SiteImage
                    src={service.image}
                    alt={service.alt}
                    className="object-cover"
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-navy">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{service.copy}</p>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-mint-dark"
                  >
                    Learn more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
              Before & After
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              See an illustrative kitchen refresh
            </h2>
            <p className="mt-3 text-base leading-7 text-body">
              These preview cards are an Illustrative Concept Showcase. They are
              not photos of completed Aurofresh Cleaning jobs.
            </p>
            <Link
              href="/before-and-after/"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white hover:bg-mint-dark"
            >
              View the showcase
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="relative aspect-[4/3]">
                <SiteImage
                  src="/images/before-kitchen.webp"
                  alt="Illustrative kitchen before a refresh"
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-medium text-navy">
                Before · Illustrative Concept Showcase
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="relative aspect-[4/3]">
                <SiteImage
                  src="/images/after-kitchen.webp"
                  alt="Illustrative kitchen after a refresh"
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-medium text-navy">
                After · Illustrative Concept Showcase
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-cloud px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <SiteImage
              src="/images/orlando-neighborhood.webp"
              alt="Lake Eola fountain and downtown Orlando skyline"
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
              Orlando service areas
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Neighborhoods around Downtown Orlando and nearby cities
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {NEIGHBORHOODS.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-navy"
                >
                  {item.name} · {item.zip}
                </span>
              ))}
            </div>
            <Link
              href="/service-areas/"
              className="mt-6 inline-flex min-h-12 items-center text-sm font-semibold text-mint-dark"
            >
              Explore service areas
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
