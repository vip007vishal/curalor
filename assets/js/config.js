/**
 * CURALOR - Central Configuration File
 * Easily update business details, contact information, hours, and booking settings.
 */

const CURALOR_CONFIG = {
  brand: {
    name: "CURALOR",
    tagline: "THE ART OF FEELING UNMISTAKABLY YOU.",
    subtagline: "Beauty, thoughtfully redefined.",
    category: "Luxury Beauty Atelier & Studio",
    establishedYear: 2024
  },
  contact: {
    phone: "+91 98765 43210",
    phoneClean: "+919876543210",
    whatsapp: "+919876543210",
    whatsappDisplay: "+91 98765 43210",
    email: "concierge@curalor.com",
    address: {
      line1: "Pavilion 4, The Royal Crescent",
      line2: "Lavelle Road, Richmond Park",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560001",
      country: "India",
      googleMapsUrl: "https://maps.google.com/?q=Lavelle+Road+Bengaluru"
    }
  },
  hours: {
    weekdays: "Tuesday – Saturday: 10:00 AM – 8:00 PM",
    weekends: "Sunday: 11:00 AM – 7:00 PM",
    closed: "Monday: Closed for Studio Maintenance & Private Education"
  },
  social: {
    instagram: "https://instagram.com/curalor.atelier",
    instagramHandle: "@curalor.atelier",
    facebook: "https://facebook.com/curalor.atelier",
    pinterest: "https://pinterest.com/curalor_atelier"
  },
  booking: {
    currency: "INR",
    currencySymbol: "₹",
    advanceBookingDays: 30,
    noticeRequiredHours: 24,
    whatsappGreeting: "Hello CURALOR Concierge, I would like to enquire about an appointment."
  }
};

// Make accessible to window
if (typeof window !== 'undefined') {
  window.CURALOR_CONFIG = CURALOR_CONFIG;
}

