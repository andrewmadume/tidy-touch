// Add verified business details here. Empty values render honest placeholders.
export const business = {
  name: "TidyTouch",
  slogan: "Your Home. Our Touch of Clean.",
  telephone: "+263772412794",
  whatsapp: "",
  email: "atm.madume@yahoo.com",
  address: "Harare",
  serviceAreas: ["Harare"] as string[],
  operatingHours: "Daily, 08:00–18:00 (Harare time)",
  socials: {} as Record<string, string>,
  mapsEmbedUrl: "",
  // Customer-facing Mfaro Booking page for this business.
  bookingUrl:
    "https://mfarobooking.vercel.app/?book=aab06072-7187-4d07-a761-e9b211c3ffca",
};
export const routes = [
  "/",
  "/about",
  "/services",
  "/packages",
  "/booking",
  "/gallery",
  "/faqs",
  "/contact",
  "/privacy",
];
export const metadata: Record<string, [string, string]> = {
  "/": [
    "A little care. A lighter everyday.",
    "House cleaning, laundry and professional ironing with a thoughtful touch. Request your personalised quotation from TidyTouch.",
  ],
  "/about": [
    "Thoughtful care, from the start",
    "Meet TidyTouch: our mission, values and approach to dependable home cleaning, laundry and ironing.",
  ],
  "/services": [
    "Freshness, in every detail",
    "Explore general and deep house cleaning, washing, drying, folding and professional ironing services.",
  ],
  "/packages": [
    "Your home. Your kind of care.",
    "Explore flexible TidyTouch cleaning, laundry and ironing packages. Request a personalised quote without fixed price assumptions.",
  ],
  "/booking": [
    "Make room for a fresher day",
    "Book a one-hour TidyTouch house cleaning, laundry or ironing appointment for US$20 through Mfaro Booking. Daily availability in Harare, 08:00–18:00.",
  ],
  "/gallery": [
    "A little inspiration for home",
    "Explore representative home cleaning, fresh laundry and ironing imagery. Stock photographs are inspiration, not completed TidyTouch projects.",
  ],
  "/faqs": [
    "A few things you might be wondering",
    "Find answers about cleaning, laundry, ironing, quotations, service arrangements and booking enquiries.",
  ],
  "/contact": [
    "Let’s talk about your home",
    "Send TidyTouch an enquiry about home cleaning, laundry and ironing, or request a tailored quotation.",
  ],
  "/privacy": [
    "Your privacy matters",
    "Read how TidyTouch enquiry forms are designed to handle your contact and booking information.",
  ],
};
