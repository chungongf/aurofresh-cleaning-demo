import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Residential Cleaning",
  description:
    "House and apartment cleaning in Orlando, including recurring visits, deep cleaning, and move-in or move-out packages. Call (321) 594-6660.",
  path: "/residential-cleaning/",
});

const checklists = [
  {
    title: "Kitchen",
    items: [
      "Wipe counters, backsplash, and appliance exteriors",
      "Clean sink, faucet, and stovetop surfaces",
      "Sweep or vacuum and mop the floor",
      "Empty trash and reset visible clutter",
    ],
  },
  {
    title: "Bathrooms",
    items: [
      "Clean sinks, mirrors, and fixtures",
      "Wipe toilet exteriors and surrounding surfaces",
      "Refresh shower or tub surfaces",
      "Sweep and mop floors",
    ],
  },
  {
    title: "Bedrooms & Living Areas",
    items: [
      "Dust reachable surfaces and furniture",
      "Vacuum floors and rugs",
      "Straighten pillows and throws",
      "Wipe high-touch points such as switches and handles",
    ],
  },
];

const faqs = [
  {
    question: "What is included in a standard house or apartment clean?",
    answer:
      "A standard visit typically focuses on kitchens, bathrooms, bedrooms, and living areas. Exact inclusions should be confirmed with Aurofresh Cleaning at (321) 594-6660.",
  },
  {
    question: "Do you offer recurring cleaning?",
    answer:
      "This concept shows weekly, bi-weekly, and monthly sample frequency options. Confirm the schedule that fits your home by calling or emailing the business.",
  },
  {
    question: "Can I book a deep clean or move-out clean?",
    answer:
      "Yes. Use the 3-step booking page to outline the space, then confirm timing and scope directly with the team.",
  },
  {
    question: "Which Orlando neighborhoods are listed on this demo?",
    answer:
      "Downtown Orlando, Lake Eola, College Park, Thornton Park, Winter Park, and Maitland.",
  },
];

export default function ResidentialCleaningPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential cleaning"
        title="House and apartment cleaning for Orlando homes"
        copy="Standard recurring visits, deep cleaning, and move-in or move-out packages for Downtown Orlando, College Park, Thornton Park, Winter Park, and Maitland."
        image="/images/residential-kitchen.webp"
        imageAlt="Bright residential kitchen with white cabinets and a marble island"
      />

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {[
            {
              title: "Standard recurring cleaning",
              copy: "A steady reset for kitchens, baths, bedrooms, and living areas.",
            },
            {
              title: "Deep cleaning",
              copy: "Extra detail for surfaces that need more than a routine visit.",
            },
            {
              title: "Move-in / move-out packages",
              copy: "Empty-home cleaning before or after a move.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-body">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cloud px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">
            Room-by-room checklist
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {checklists.map((room) => (
              <article
                key={room.title}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-xl font-semibold text-navy">{room.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-body">
                  {room.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">
            Sample frequency options
          </h2>
          <p className="mt-2 text-sm font-semibold text-mint-dark">
            Sample frequency options — to be confirmed
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["One-Time", "Weekly", "Bi-Weekly", "Monthly"].map((option) => (
              <div
                key={option}
                className="rounded-3xl border border-slate-200 bg-cloud px-5 py-6 text-center"
              >
                <p className="font-heading text-lg font-semibold text-navy">{option}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-5">
            <p className="text-sm font-semibold text-amber-950">
              Illustrative service package ranges — placeholders to be confirmed
            </p>
            <p className="mt-2 text-sm leading-6 text-amber-950">
              Sample ranges only: recurring apartment visits, house cleans, and
              move-out packages vary by size and condition. These figures are not
              live quotes. Call (321) 594-6660 for current pricing.
            </p>
          </div>
          <Link
            href="/book/"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white hover:bg-mint-dark"
          >
            Book residential cleaning
          </Link>
        </div>
      </section>

      <section className="bg-cloud px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">
            Residential FAQ
          </h2>
          <div className="mt-6">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Book a residential clean in 3 steps"
        copy="Share rooms, neighborhood, and a preferred window, then confirm details by phone or email."
      />
    </>
  );
}
