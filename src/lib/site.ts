export const BASE_PATH = "/aurofresh-cleaning-demo";
export const SITE_URL = "https://chungongf.github.io/aurofresh-cleaning-demo";

export const BUSINESS_NAME = "Aurofresh Cleaning";
export const PHONE_DISPLAY = "(321) 594-6660";
export const PHONE_TEL = "tel:+13215946660";
export const EMAIL = "contact@aurofreshcleaning.com";
export const EMAIL_MAILTO = "mailto:contact@aurofreshcleaning.com";

export const SERVICE_AREA =
  "Orlando, FL — Downtown Orlando (32801), Lake Eola, College Park, Thornton Park, Winter Park & Maitland";

export const DISCLAIMER_BANNER =
  "Independent Website Demonstration Concept — Prepared for Aurofresh Cleaning (Orlando, FL) • Not an official or live business website";

export const DISCLAIMER_FOOTER =
  "This is an independent website demonstration concept prepared for demonstration purposes only. It is not affiliated with or endorsed by Aurofresh Cleaning. Any sample hours, pricing ranges, or illustrative showcase visuals are placeholders to be confirmed with the business.";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/residential-cleaning/", label: "Residential" },
  { href: "/commercial-cleaning/", label: "Commercial" },
  { href: "/before-and-after/", label: "Before & After" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/book/", label: "Book" },
  { href: "/contact/", label: "Contact" },
] as const;

export const NEIGHBORHOODS = [
  { name: "Downtown Orlando", zip: "32801" },
  { name: "Lake Eola", zip: "32801" },
  { name: "College Park", zip: "32804" },
  { name: "Thornton Park", zip: "32801" },
  { name: "Winter Park", zip: "32789" },
  { name: "Maitland", zip: "32751" },
] as const;

export const SERVICE_TYPES = [
  "Residential",
  "Commercial",
  "Deep Clean",
  "Move-In-Out",
] as const;

export const OG_IMAGE = `${SITE_URL}/images/og-preview.webp`;
