import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-20 text-center sm:px-6">
      <h1 className="text-4xl font-semibold text-navy">Page not found</h1>
      <p className="mt-3 text-body">
        The page you requested is not part of this demonstration concept.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-6 text-sm font-semibold text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
