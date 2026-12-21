import Link from "next/link";
import {
  DISCLAIMER_FOOTER,
  EMAIL,
  EMAIL_MAILTO,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICE_AREA,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-cloud pb-28 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-semibold text-navy">
            Aurofresh Cleaning
          </p>
          <p className="mt-3 text-sm leading-6 text-body">{SERVICE_AREA}</p>
          <a
            href={PHONE_TEL}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-mint-dark"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={EMAIL_MAILTO}
            className="mt-1 block text-sm font-medium text-navy underline-offset-4 hover:underline"
          >
            {EMAIL}
          </a>
        </div>
        <div>
          <p className="text-sm font-semibold text-navy">Explore</p>
          <ul className="mt-3 grid gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm text-body hover:text-mint-dark"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-navy">Demonstration notice</p>
          <p className="mt-3 text-sm leading-6 text-body">{DISCLAIMER_FOOTER}</p>
        </div>
      </div>
    </footer>
  );
}
