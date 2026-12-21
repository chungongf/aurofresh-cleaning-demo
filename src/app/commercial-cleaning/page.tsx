import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Commercial Cleaning",
  description:
    "Office and studio janitorial cleaning in Orlando with flexible after-hours scheduling. Request a commercial estimate or call (321) 594-6660.",
  path: "/commercial-cleaning/",
});

const checklists = [
  {
    title: "Reception & common areas",
    items: [
      "Wipe desks, counters, and glass touchpoints",
      "Vacuum or mop floors",
      "Empty trash and reset seating areas",
    ],
  },
  {
    title: "Restrooms",
    items: [
      "Clean sinks, mirrors, and fixtures",
      "Refresh toilets and partitions",
      "Restock-ready wipe-down of high-touch surfaces",
    ],
  },
  {
    title: "Breakrooms",
    items: [
      "Wipe tables, counters, and appliance exteriors",
      "Clean sink and surrounding surfaces",
      "Sweep and mop floors",
    ],
  },
];

export default function CommercialCleaningPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial cleaning"
        title="Office and studio janitorial cleaning in Orlando"
        copy="Flexible after-hours scheduling for workplaces that need reception, common areas, restrooms, and breakrooms kept ready for the next workday."
        image="/images/commercial-reception.webp"
        imageAlt="Modern office corridor with glass walls and a lounge seating area"
      />

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-navy">
              After-hours scheduling that fits the workday
            </h2>
            <p className="mt-4 text-base leading-7 text-body">
              Commercial visits can be planned around opening hours so teams
              arrive to a reset studio or office. Confirm access, timing, and
              scope directly with Aurofresh Cleaning.
            </p>
            <a
              href={PHONE_TEL}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white hover:bg-mint-dark"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200">
            <SiteImage
              src="/images/commercial-office.webp"
              alt="Bright office window desk with a laptop and city view"
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-cloud px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">
            Workplace checklists
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {checklists.map((group) => (
              <article
                key={group.title}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-xl font-semibold text-navy">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-body">
                  {group.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">
            Tailored recurring maintenance plans
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-body">
            Sample plan options include weekly, bi-weekly, and monthly visits.
            Frequency and task lists should be confirmed with the business for
            each office or studio.
          </p>
          <p className="mt-4 text-sm font-semibold text-mint-dark">
            Sample frequency options — to be confirmed
          </p>
          <Link
            href="/book/"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white hover:bg-mint-dark"
          >
            Request a commercial estimate
          </Link>
        </div>
      </section>

      <CtaBand
        title="Request a commercial cleaning estimate"
        copy="Outline the workplace, preferred window, and Orlando neighborhood, then confirm details by phone or email."
      />
    </>
  );
}
