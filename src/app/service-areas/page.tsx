import { CtaBand } from "@/components/CtaBand";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas",
  description:
    "Cleaning service area preview for Downtown Orlando 32801, Lake Eola, College Park 32804, Thornton Park, Winter Park 32789, and Maitland 32751.",
  path: "/service-areas/",
});

const areas = [
  {
    name: "Downtown Orlando",
    zip: "32801",
    copy: "High-rise apartments, condos, and downtown workplaces near the city core.",
  },
  {
    name: "Lake Eola",
    zip: "32801",
    copy: "Homes and studios around the lake, park paths, and nearby streets.",
  },
  {
    name: "College Park",
    zip: "32804",
    copy: "Residential streets and apartments north of downtown Orlando.",
  },
  {
    name: "Thornton Park",
    zip: "32801",
    copy: "Townhomes, apartments, and small workplaces east of downtown.",
  },
  {
    name: "Winter Park",
    zip: "32789",
    copy: "Houses, apartments, and offices in nearby Winter Park.",
  },
  {
    name: "Maitland",
    zip: "32751",
    copy: "Residential and commercial spaces in neighboring Maitland.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-cloud">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
              Service areas
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
              Orlando neighborhoods and nearby cities
            </h1>
            <p className="mt-4 text-base leading-7 text-body">
              This demonstration lists Downtown Orlando, Lake Eola, College Park,
              Thornton Park, Winter Park, and Maitland. Confirm current coverage
              by calling {PHONE_DISPLAY}.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200">
            <SiteImage
              src="/images/orlando-neighborhood.webp"
              alt="Lake Eola fountain with the downtown Orlando skyline"
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {areas.map((area) => (
            <article
              key={area.name}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-semibold text-navy">{area.name}</h2>
                <span className="inline-flex min-h-9 items-center rounded-full bg-cloud px-3 text-xs font-semibold text-mint-dark">
                  ZIP {area.zip}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-body">{area.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cloud px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-navy">Local scheduling</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-body">
            Share your neighborhood or ZIP when you request a visit. For current
            availability in Downtown Orlando, College Park, Thornton Park, Winter
            Park, or Maitland, call{" "}
            <a href={PHONE_TEL} className="font-semibold text-mint-dark">
              {PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
