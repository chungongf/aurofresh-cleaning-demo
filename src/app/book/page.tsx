import { BookingWizard } from "@/components/BookingWizard";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Book in 3 Steps",
  description:
    "Start a client-side cleaning estimate for Orlando homes and offices. Book in 3 steps or call (321) 594-6660.",
  path: "/book/",
});

export default function BookPage() {
  return (
    <section className="bg-cloud px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
            Book in 3 Steps
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
            Request a cleaning estimate
          </h1>
          <p className="mt-4 text-base leading-7 text-body">
            Complete the three steps below. This wizard is fully client-side and
            does not send a network request. To book for real, call{" "}
            <a href={PHONE_TEL} className="font-semibold text-mint-dark">
              {PHONE_DISPLAY}
            </a>
            .
          </p>
          <ol className="mt-8 space-y-4">
            {[
              "Tell Us About Your Space",
              "Pick Your Date & Plan",
              "Share contact details and review the summary",
            ].map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="pt-1 text-sm font-medium text-navy">{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <BookingWizard />
      </div>
    </section>
  );
}
