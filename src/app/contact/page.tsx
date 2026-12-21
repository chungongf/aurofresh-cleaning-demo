import { ContactForm } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/metadata";
import {
  EMAIL,
  EMAIL_MAILTO,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Aurofresh Cleaning in Orlando at (321) 594-6660 or contact@aurofreshcleaning.com. Serving Downtown Orlando, College Park, Thornton Park, and 32801.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <section className="bg-cloud px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-mint uppercase">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
            Call, email, or send a demo inquiry
          </h1>
          <div className="mt-6 space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-body">
              Phone:{" "}
              <a href={PHONE_TEL} className="font-semibold text-mint-dark">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="text-sm text-body">
              Email:{" "}
              <a href={EMAIL_MAILTO} className="font-semibold text-mint-dark">
                {EMAIL}
              </a>
            </p>
            <p className="text-sm leading-6 text-body">
              Service area: Orlando, FL — Downtown Orlando, College Park,
              Thornton Park, 32801
            </p>
            <div>
              <p className="text-sm font-semibold text-navy">
                Sample Hours — To Be Confirmed
              </p>
              <ul className="mt-2 space-y-1 text-sm text-body">
                <li>Monday–Friday: 8:00 AM – 6:00 PM</li>
                <li>Saturday: 9:00 AM – 2:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <iframe
              title="Map of Downtown Orlando, FL 32801"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-81.395%2C28.528%2C-81.355%2C28.558&layer=mapnik&marker=28.5421%2C-81.3790"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
