import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function CtaBand({
  title = "Ready for a fresher space in Orlando?",
  copy = "Share a few details about your home or workplace, or call to talk through timing and scope.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="bg-navy px-4 py-16 text-white sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-teal-200 uppercase">
            Book in 3 steps
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-200">{copy}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/book/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white transition hover:bg-mint-dark"
          >
            Book Your Cleaning in 3 Steps
          </Link>
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
