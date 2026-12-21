import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <a
          href={PHONE_TEL}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-3 text-sm font-semibold text-white"
        >
          Call {PHONE_DISPLAY}
        </a>
        <Link
          href="/book/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-3 text-sm font-semibold text-white"
        >
          Get Quote / Book
        </Link>
      </div>
    </div>
  );
}
