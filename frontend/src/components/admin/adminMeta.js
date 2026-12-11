/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Names, help text and icons for everything an admin can edit, shared by the dashboard and the content screen.
export const META = {
  brand: ["Brand & contact", "Name, tagline, phone, WhatsApp and email shown across the site and in the footer.", "info"],
  hero: ["Home headline", "The big headline and the intro text at the very top of the home page.", "text"],
  display: ["Device screen size", "How big the PC, tablet and mobile screens in the Features section are. All three always match each other.", "grid"],
  stats: ["Numbers", "The four figures under the overview, such as shops using Mobixa and invoices printed.", "chart"],
  plans: ["Pricing plans", "Plan names, monthly prices in LKR and USDT, and what each plan includes.", "tag"],
  compare: ["Compare table", "The feature-by-feature comparison table under the pricing plans. Type yes, no or any text.", "grid"],
  why: ["Why choose us", "The reasons shown as cards in the Why choose us section.", "check"],
  stack: ["Tech stack", "Technologies and hosting providers, grouped by type.", "grid"],
  about: ["About Raxwo", "Company description, mission, vision and the two Raxwo website links.", "users"],
  roles: ["Features by role", "Each user role, its features, highlights and the steps to use them.", "content"],
  client: ["Client logos", "Logos in the Trusted by strip. Add as many as you like.", "users"],
  gallery: ["Gallery photos", "Photos in the gallery, marked as system screenshots or shops using the system.", "image"],
  screen: ["Screenshots", "Upload a PC, tablet and mobile screenshot for each feature so the device mockups show real screens.", "image"],
  testimonial: ["Testimonials", "Written customer feedback in the Client feedback section.", "quote"],
  video: ["Feature videos", "YouTube videos with short how-to steps beside them.", "video"],
  voice: ["Customer voice videos", "Short YouTube clips of customers speaking about Mobixa.", "video"],
};

export const GROUPS = [
  ["Text & prices", ["brand", "hero", "stats", "plans", "compare", "why", "stack", "about", "roles", "display"]],
  ["Photos & videos", ["client", "gallery", "screen", "testimonial", "video", "voice"]],
];

/** Colour for an activity-log action: created, removed, signed in/out, or edited. */
export const actionTone = (action = "") =>
  /delet|remov/.test(action) ? "red" : /creat|add/.test(action) ? "green" : /login|logout/.test(action) ? "slate" : "blue";
