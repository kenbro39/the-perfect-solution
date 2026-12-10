/* ==========================================================
   SITE CONFIG — the ONE place to update Kennedy's details.
   Every phone number, email, booking link and social link on
   the site pulls from here. Edit, save, push to GitHub, done.
   ========================================================== */
window.SITE = {
  businessName: "The Perfect Solution",
  ownerName: "Kennedy",                 // first name shown on the site
  ownerFullName: "Kennedy [Last Name]", // TODO: replace
  phone: "(708) 264-0258",
  phoneHref: "+17082640258",
  email: "hello@theperfecttaxsolution.com",  // TODO: replace
  city: "",                          // virtual: leave blank to show just the state
  state: "Alabama",
  // Booking link: Calendly, TaxDome, Acuity, Google Appointments — any URL.
  // Until one exists, leave as "contact.html" and the buttons open the form.
  bookingUrl: "contact.html",
  // Secure client portal (TaxDome, Canopy, Drake Portal, SecureFilePro...). Clients upload
  // tax documents here. Until it exists, leave as "contact.html" — the buttons will open the form.
  portalUrl: "https://form.jotform.com/263431050989158",
  social: {
    instagram: "https://instagram.com/",  // TODO: replace or set to "" to hide
    facebook:  "https://facebook.com/",   // TODO: replace or set to "" to hide
    tiktok:    ""                          // TODO: replace or leave "" to hide
  }
};
