import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function ConfirmationCard({
  title,
  summary,
}: {
  title: string;
  summary?: { label: string; value: string }[];
}) {
  return (
    <div
      className="rounded-3xl border border-teal-200 bg-teal-50 p-6"
      role="status"
      aria-live="polite"
    >
      <p className="text-xs font-semibold tracking-[0.16em] text-mint-dark uppercase">
        Demonstration confirmation
      </p>
      <h3 className="mt-2 font-heading text-2xl font-semibold text-navy">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-body">
        This is a demonstration concept. Nothing was sent to a server. Real
        visitors should call{" "}
        <a href={PHONE_TEL} className="font-semibold text-mint-dark">
          {PHONE_DISPLAY}
        </a>{" "}
        or email{" "}
        <a href={EMAIL_MAILTO} className="font-semibold text-mint-dark">
          {EMAIL}
        </a>
        .
      </p>
      {summary && summary.length > 0 ? (
        <dl className="mt-5 grid gap-3">
          {summary.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white px-4 py-3">
              <dt className="text-xs font-semibold tracking-wide text-body uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-navy">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}
