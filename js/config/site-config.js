/**
 * SSR FARMS — Global Site & Contact Configuration
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR ALL CONTACT DETAILS & BRAND SETTINGS
 * Update the values in GLOBAL_CONTACT below to change your phone, WhatsApp,
 * email, operating hours, or location across the ENTIRE website at once.
 * ============================================================================
 */

export const GLOBAL_CONTACT = {
  whatsappNumber: "919014119415",                  // Digits only (with country code, no +)
  whatsappDisplayNumber: "+91 90141 19415",        // Formatted number shown to visitors
  supportEmail: "sjaswanthconnect@gmail.com",      // Official customer support email
  businessHours: "Monday – Saturday: 8:30 AM – 8:00 PM IST",
  businessLocation: "Guntur District, Andhra Pradesh, India"
};

export const SITE_CONFIG = {
  // Brand Identity
  brandName: "SSR FARMS",
  brandFullName: "SSR Farms & Foods",
  parentCompany: "SSR Farms",
  tagline: "Purity from Roots",
  subTagline: "Agriculture • Produce • Trust",
  inauguralStoreName: "Guntur Mirchi Store",
  description: "Four signature Andhra karam blends, made in Guntur with sun-dried chillies and traditional spices. Available in 500 g, 1 kg and 2 kg packs.",

  // Global Contact Details (automatically synced from GLOBAL_CONTACT above)
  whatsappNumber: GLOBAL_CONTACT.whatsappNumber,
  whatsappDisplayNumber: GLOBAL_CONTACT.whatsappDisplayNumber,
  supportEmail: GLOBAL_CONTACT.supportEmail,
  businessHours: GLOBAL_CONTACT.businessHours,
  businessLocation: GLOBAL_CONTACT.businessLocation,

  // Currency & Formatting
  currency: {
    code: "INR",
    symbol: "₹",
    locale: "en-IN"
  },

  // Announcement Bar
  announcement: {
    enabled: true,
    message: "From Guntur — the land of mirchi.",
    linkText: "Discover our story",
    linkUrl: "story.html"
  },

  // Delivery & Order Policies
  delivery: {
    policyNotice: "India orders: delivery charges are confirmed based on parcel weight and destination PIN code. For international delivery, contact us on WhatsApp for availability, shipping charges and estimated delivery time.",
    estimatedDeliveryTime: "2 to 4 business days across Andhra & Telangana; 4 to 6 days across India",
    minOrderAmount: 240,
    freeShippingThreshold: null
  },

  // Social Channels
  socialLinks: {
    whatsapp: `https://wa.me/${GLOBAL_CONTACT.whatsappNumber}`,
    instagram: "",
    facebook: "",
    youtube: ""
  },

  // Compliance
  compliance: {
    fssaiRegistrationStatus: "Registration in progress / To be updated",
    fssaiLicenseNumber: "FSSAI Registration Ref: Guntur Cluster Batch #2026",
    batchTestingNotice: "100% hand-de-stemmed, solar-cured on fabric mats, zero artificial colors or Sudan dye."
  }
};

/**
 * Automatically populates any DOM element marked with `data-contact-*` attributes
 * across every page using the central GLOBAL_CONTACT configuration.
 */
export function hydrateContactDetails(root = document) {
  const cleanNumber = GLOBAL_CONTACT.whatsappNumber.replace(/\D/g, "");
  const waUrl = `https://wa.me/${cleanNumber}`;
  const telUrl = `tel:+${cleanNumber}`;
  const mailUrl = `mailto:${GLOBAL_CONTACT.supportEmail}`;

  root.querySelectorAll("[data-contact-wa-link]").forEach(el => {
    el.setAttribute("href", waUrl);
  });

  root.querySelectorAll("[data-contact-tel-link]").forEach(el => {
    el.setAttribute("href", telUrl);
  });

  root.querySelectorAll("[data-contact-phone]").forEach(el => {
    el.textContent = GLOBAL_CONTACT.whatsappDisplayNumber;
  });

  root.querySelectorAll("[data-contact-email-link]").forEach(el => {
    el.setAttribute("href", mailUrl);
  });

  root.querySelectorAll("[data-contact-email]").forEach(el => {
    el.textContent = GLOBAL_CONTACT.supportEmail;
  });

  root.querySelectorAll("[data-contact-hours]").forEach(el => {
    el.textContent = GLOBAL_CONTACT.businessHours;
  });

  root.querySelectorAll("[data-contact-location]").forEach(el => {
    el.textContent = GLOBAL_CONTACT.businessLocation;
  });
}
