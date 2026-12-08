/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Content shown until the admin saves their own. Also used when no database is configured,
// so the public site always renders something useful.
export const DEFAULT_PROJECT = {
  title: "Mobixa",
  subtitle: "Elevate your tech lifestyle.",
  eyebrow: "E-commerce web application · Full-stack build",
  summary:
    "A modern online store for smartphones, laptops, audio products and accessories, designed and built end to end.",
  overviewHeading: "One storefront for phones, laptops, audio and accessories",
  overview:
    "Mobixa is a technology and accessories retail website. Customers browse by category, check current deals, find physical stores, track orders and verify warranty, all from one responsive site.",
  liveUrl: "https://mobixa-official.vercel.app/",
  facts: [
    { label: "Business", value: "Technology and accessories retail, Sri Lanka" },
    { label: "My role", value: "Full-stack developer: UI, API, database, deployment" },
    { label: "Platform", value: "Responsive web application on Vercel" },
    { label: "Audience", value: "Shoppers looking for genuine devices with warranty" },
  ],
  features: [
    { title: "Catalog and search", description: "Browse the full range and search by product name." },
    { title: "Category collections", description: "Android, Apple, Audio, Gaming, Gadgets and Accessories." },
    { title: "Deals and promotions", description: "A dedicated page for current tech offers." },
    { title: "Cart and accounts", description: "Customer registration, sign-in and a shopping cart." },
    { title: "Order tracking", description: "Customers follow their orders from one place." },
    { title: "Warranty check", description: "Look up warranty status by IMEI, invoice or serial number." },
    { title: "Store locations", description: "Find boutiques with details and directions." },
    { title: "Responsive design", description: "A consistent experience on phones, tablets and desktops." },
  ],
  technologies: [
    { name: "React.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "Vercel", category: "Hosting" },
  ],
  responsibilities: [
    "Full-stack development",
    "UI/UX implementation",
    "Backend API development",
    "Database design",
    "Authentication",
    "E-commerce functionality",
    "Testing and deployment",
  ],
  outcomes: [],
};
export const DEFAULT_SETTINGS = {
  ownerName: "",
  contactEmail: "",
  socialLinks: [],
  seoTitle: "Mobixa — E-commerce case study",
  seoDescription:
    "Case study of Mobixa, a full-stack e-commerce website for smartphones, laptops, audio and accessories, built with the MERN stack.",
};
export const DEFAULT_CATEGORY_NAMES = ["Home", "Products", "Cart", "Checkout", "Mobile"];
export const DEFAULT_CATEGORIES = DEFAULT_CATEGORY_NAMES.map((name, i) => ({
  id: `default-${i}`,
  name,
  slug: name.toLowerCase(),
  displayOrder: i,
  isVisible: true,
}));
