// ─────────────────────────────────────────────────────────────
// SITE CONFIG — edit the values below to match the real business.
// Contact details for the Baracuda Farm website.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Baracuda",
  tagline: "Fresh broilers, straight from Kitengela.",
  town: "Kitengela, Kenya",
  whatsappNumber: "254721573952",
  phoneDisplay: "0721573952",
  email: "smilykoshy@yahoo.com",
  address: "Kitengela – Namanga Road, Kitengela, Kajiado County, Kenya",
  hours: [
    { day: "Monday – Saturday", time: "6:00 AM – 7:00 PM" },
    { day: "Sunday", time: "8:00 AM – 5:00 PM" },
  ],
  mapQuery: "-1.50503483869497,36.954914376469674",
};

export function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
