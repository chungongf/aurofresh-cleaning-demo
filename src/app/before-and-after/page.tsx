import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Before & After",
  description:
    "Illustrative before and after cleaning showcase for kitchens, bathrooms, living areas, and commercial workspaces in Orlando.",
  path: "/before-and-after/",
});

const cards = [
  {
    title: "Kitchen Refresh",
    beforeSrc: "/images/before-kitchen.webp",
    afterSrc: "/images/after-kitchen.webp",
    beforeAlt: "Illustrative kitchen before a refresh",
    afterAlt: "Illustrative kitchen after a refresh",
  },
  {
    title: "Spa-Clean Bathroom",
    beforeSrc: "/images/before-bath.webp",
    afterSrc: "/images/after-bath.webp",
    beforeAlt: "Illustrative bathroom before a refresh",
    afterAlt: "Illustrative bathroom after a refresh",
  },
  {
    title: "Living Area Detail",
    beforeSrc: "/images/before-living.webp",
    afterSrc: "/images/after-living.webp",
    beforeAlt: "Illustrative living area before detailing",
    afterAlt: "Illustrative living area after detailing",
  },
  {
    title: "Commercial Workspace Reset",
    beforeSrc: "/images/before-office.webp",
    afterSrc: "/images/after-office.webp",
    beforeAlt: "Illustrative commercial workspace before a reset",
    afterAlt: "Illustrative commercial workspace after a reset",
  },
];

export default function BeforeAndAfterPage() {
  return (
    <>
      <section className="bg-cloud px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
            Illustrative Concept Showcase
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
            Before and after cleaning previews
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-body">
            These cards are an Illustrative Concept Showcase. They are original
            or royalty-free visuals prepared for this demonstration and are not
            photos of completed Aurofresh Cleaning jobs.
          </p>
        </div>
      </section>
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {cards.map((card) => (
            <BeforeAfterSlider key={card.title} {...card} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
