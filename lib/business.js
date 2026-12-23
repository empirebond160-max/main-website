const phone = process.env.VISHAL_PHONE?.trim() || "+91 98245 09238";
const whatsappOverride = process.env.VISHAL_WHATSAPP?.replace(/\D/g, "");
const email = process.env.VISHAL_EMAIL?.trim() || "vishalgraphicsindia@yahoo.co.in";
const address =
  process.env.VISHAL_ADDRESS?.trim() ||
  [
    "107, Shubhlaxmi Complex,",
    "Ayurvedic Teen Rasta, Ajwa Road,",
    "Vadodara – 390019, Gujarat, India.",
  ].join("\n");

export const business = {
  division: "Division of Printing & Packaging",
  contactPerson: process.env.VISHAL_CONTACT_PERSON?.trim() || "Ravi Salian",
  city: process.env.VISHAL_CITY?.trim() || "Vadodara",
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
  whatsappNumber: whatsappOverride ? `+${whatsappOverride}` : "98245 09238",
  whatsappHref: whatsappOverride
    ? `https://wa.me/${whatsappOverride}`
    : "https://wa.me/919824509238?utm_source=chatgpt.com",
  email,
  emailHref: `mailto:${email}`,
  address,
  hours: process.env.VISHAL_HOURS?.trim(),
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.replace(/\s+/g, " "))}`,
};
