/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// All portfolio content lives here. Drop real files into /public/portfolio/... with the names below
// and they replace the placeholders automatically (a missing file shows a labelled placeholder).
//
// Screenshots: /public/portfolio/screens/<shot>-pc.png | <shot>-tab.png | <shot>-mobile.png
//              (if a device version is missing, <shot>.png is used, then the placeholder)
// Clients:     /public/portfolio/clients/<logo>
// Gallery:     /public/portfolio/gallery/<file>
// Videos:      /public/portfolio/videos/<file>.mp4  OR set youtube: '<video id>'
// Raxwo:       /public/portfolio/raxwo/<file>

export const BRAND = {
  name: 'Mobixa',
  tagline: 'Mobile Shop ERP — Smart ERP. Simple Growth.',
  company: 'Raxwo (Pvt) Ltd',
  logo: '/mobixa-logo.png',
  icon: '/mobixa-icon.png',
  whatsapp: '94700000000', // TODO: real WhatsApp number (country code, no +)
  email: 'hello@raxwo.com', // TODO: real email
  phone: '+94 70 000 0000', // TODO: real phone
  address: 'Sri Lanka',
};

export const HERO = {
  headline: 'Billing, stock, repairs and staff. One system for your mobile shop.',
  sub: 'Mobixa runs the whole counter: IMEI stock, POS billing, warranty, payroll and the online shop, on PC, tablet and phone.',
};

// How big the PC / tablet / mobile screens in Features are, as a percentage of the largest size that fits.
export const DISPLAY = { deviceSizePct: 100 };

export const NAV = [
  ['overview', 'Overview'],
  ['features', 'Features'],
  ['customers', 'Customers'],
  ['videos', 'Videos'],
  ['pricing', 'Price'],
  ['feedback', 'Feedback'],
  ['gallery', 'Gallery'],
  ['stack', 'Stack'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export const STATS = [
  ['🏪', '50+', 'Shops using Mobixa'],
  ['🧾', '1M+', 'Invoices printed'],
  ['📱', '100K+', 'IMEIs tracked'],
  ['⚡', '99.9%', 'Cloud uptime'],
];

export const CLIENTS = [
  { name: 'SR Mobile', logo: 'sr-mobile.png' },
  { name: 'Client 2', logo: 'client-2.png' },
  { name: 'Client 3', logo: 'client-3.png' },
  { name: 'Client 4', logo: 'client-4.png' },
  { name: 'Client 5', logo: 'client-5.png' },
  { name: 'Client 6', logo: 'client-6.png' },
  { name: 'Client 7', logo: 'client-7.png' },
  { name: 'Client 8', logo: 'client-8.png' },
];

// Each role -> modules. Each module: emoji, title, desc, subtopics, steps (how a new user does it), shot.
export const ROLES = [
  {
    id: 'admin', emoji: '👑', name: 'Admin / Owner',
    intro: 'Full control of every branch, every rupee and every phone.',
    modules: [
      { emoji: '📊', title: 'Owner Dashboard', shot: 'admin-dashboard',
        desc: 'See today’s sales, profit, cash in hand and low stock the moment you log in.',
        subtopics: ['Live sales & profit', 'Branch-wise summary', 'Low stock alerts', 'Top selling items'],
        steps: ['Log in with your admin account', 'Pick a date range or branch', 'Tap any card to open the full report'] },
      { emoji: '📦', title: 'Products & Inventory', shot: 'admin-inventory',
        desc: 'Phones, accessories and parts with IMEI, barcode, cost and selling price.',
        subtopics: ['IMEI-wise stock', 'Barcode printing', 'GRN (stock receiving)', 'Category & brand'],
        steps: ['Open Products → Add Product', 'Enter name, price and scan IMEI / barcode', 'Save — it is instantly available in POS'] },
      { emoji: '💰', title: 'Financials & Reports', shot: 'admin-reports',
        desc: 'Profit reports, expenses, cheques, supplier payments and accounts in one place.',
        subtopics: ['Profit by item', 'Expenses & cheques', 'Supplier payments', 'Export to Excel / PDF'],
        steps: ['Open Reports', 'Choose report type and dates', 'Download as Excel or PDF'] },
      { emoji: '👥', title: 'Staff, HR & Payroll', shot: 'admin-hr',
        desc: 'Attendance, leaves, overtime, salary advances and payroll — done automatically.',
        subtopics: ['QR / quick check-in', 'Late deductions', 'Overtime & leaves', 'Payslips'],
        steps: ['Add an employee with salary details', 'Staff check in daily', 'Run payroll at month end'] },
      { emoji: '🛠️', title: 'Repairs, Warranty & Trade-in', shot: 'admin-repairs',
        desc: 'Track every repair job, warranty claim and phone trade-in from start to finish.',
        subtopics: ['Repair job tickets', 'Warranty check by IMEI', 'Trade-in valuation', 'Returns'],
        steps: ['Create a repair job with customer phone', 'Update status as work progresses', 'Customer gets notified when ready'] },
      { emoji: '🤖', title: 'AI Analyzer & Marketing', shot: 'admin-ai',
        desc: 'AI sales predictions, campaigns, vouchers and loyalty to bring customers back.',
        subtopics: ['Sales predictions', 'SMS / WhatsApp campaigns', 'Vouchers & promotions', 'Loyalty points'],
        steps: ['Open AI Analyzer', 'Read the suggestions for your shop', 'Launch a campaign in one click'] },
    ],
  },
  {
    id: 'manager', emoji: '🧑‍💼', name: 'Manager',
    intro: 'Runs the branch day to day without owner-level access.',
    modules: [
      { emoji: '📋', title: 'Branch Dashboard', shot: 'manager-dashboard',
        desc: 'Branch sales, staff on duty and pending orders at a glance.',
        subtopics: ['Branch sales', 'Staff on duty', 'Pending orders'],
        steps: ['Log in as manager', 'Check today’s numbers', 'Act on pending items'] },
      { emoji: '🎯', title: 'Targets & Performance', shot: 'manager-targets',
        desc: 'Set sales targets for staff and watch progress live.',
        subtopics: ['Staff targets', 'Performance ranking', 'Commission view'],
        steps: ['Open Targets', 'Assign a target per staff member', 'Track progress daily'] },
      { emoji: '🧾', title: 'Orders, Returns & HP', shot: 'manager-orders',
        desc: 'Handle online orders, returns and hire-purchase (HP) customers.',
        subtopics: ['Online orders', 'Returns approval', 'HP / installments'],
        steps: ['Open Orders', 'Confirm or dispatch', 'Approve returns when needed'] },
    ],
  },
  {
    id: 'cashier', emoji: '🧑‍💻', name: 'Cashier (POS)',
    intro: 'Fast billing — 3 steps to complete a sale.',
    modules: [
      { emoji: '🛒', title: 'POS Billing', shot: 'cashier-pos',
        desc: 'Scan barcode or IMEI, totals update automatically, take cash / card / KOKO.',
        subtopics: ['Barcode & IMEI scan', 'Discounts & tax', 'Split payments', 'KOKO installments'],
        steps: ['Scan or search the product', 'Check the auto total', 'Take payment & print / WhatsApp the receipt'] },
      { emoji: '💵', title: 'Opening Cash & Accountability', shot: 'cashier-cash',
        desc: 'Start the day with opening cash and close with a clean, matched drawer.',
        subtopics: ['Opening cash', 'Cash in / out', 'Day-end closing'],
        steps: ['Enter opening cash at shift start', 'Sell as normal', 'Close the day — differences are flagged'] },
      { emoji: '📶', title: 'Reloads & Cards', shot: 'cashier-reloads',
        desc: 'Mobile reloads and card sales tracked with stock carried forward.',
        subtopics: ['Reload sales', 'Card stock', 'eZ Cash wallet'],
        steps: ['Open Reloads', 'Select provider & amount', 'Save — stock updates instantly'] },
    ],
  },
  {
    id: 'employee', emoji: '👷', name: 'Employee / Stock',
    intro: 'Staff self-service and stock work from any phone.',
    modules: [
      { emoji: '⏰', title: 'Attendance & Leaves', shot: 'employee-attendance',
        desc: 'Check in from the phone, apply for leave and see overtime.',
        subtopics: ['Quick check-in', 'Leave requests', 'Overtime'],
        steps: ['Open the employee app', 'Tap Check In', 'Request leave in two taps'] },
      { emoji: '💳', title: 'My Salary', shot: 'employee-salary',
        desc: 'Every employee sees their own salary, advances and deductions.',
        subtopics: ['Payslips', 'Advances', 'Deductions'],
        steps: ['Open Salary', 'Pick the month', 'Download the payslip'] },
      { emoji: '📥', title: 'Stock & Repairs', shot: 'employee-stock',
        desc: 'Receive stock, count items and update repair jobs.',
        subtopics: ['GRN receiving', 'Stock count', 'Repair updates'],
        steps: ['Open Stock', 'Scan items as they arrive', 'Submit — admin sees it live'] },
    ],
  },
  {
    id: 'delivery', emoji: '🛵', name: 'Delivery',
    intro: 'Delivery riders get only what they need.',
    modules: [
      { emoji: '🚚', title: 'My Deliveries', shot: 'delivery-orders',
        desc: 'Assigned orders with address, phone and payment status.',
        subtopics: ['Assigned orders', 'Call customer', 'Cash on delivery'],
        steps: ['Open My Deliveries', 'Navigate to the customer', 'Mark as Delivered'] },
    ],
  },
  {
    id: 'customer', emoji: '🙋', name: 'Customer',
    intro: 'Your own online shop — customers buy from their phone.',
    modules: [
      { emoji: '🛍️', title: 'Online Shop', shot: 'customer-shop',
        desc: 'Beautiful online store with your products, deals and categories.',
        subtopics: ['Shop & deals', 'Search', 'Wishlist'],
        steps: ['Open your shop website', 'Browse or search a phone', 'Add to cart'] },
      { emoji: '✅', title: 'Checkout & Orders', shot: 'customer-checkout',
        desc: 'Simple checkout and order tracking.',
        subtopics: ['Checkout', 'Order tracking', 'KOKO pay'],
        steps: ['Open the cart', 'Enter delivery details', 'Pay and track the order'] },
      { emoji: '🛡️', title: 'Warranty & Loyalty', shot: 'customer-warranty',
        desc: 'Customers check warranty by IMEI and collect loyalty points.',
        subtopics: ['Warranty check', 'Loyalty points', 'Returns'],
        steps: ['Open Warranty Check', 'Enter IMEI', 'See warranty status instantly'] },
    ],
  },
];

// Feature videos, shown one by one with steps (like the screenshots).
export const VIDEOS = [
  { emoji: '🛒', title: 'Make a sale in 3 steps', file: 'pos-sale.mp4', youtube: '',
    steps: ['Scan the phone IMEI', 'Totals calculate themselves', 'Print or WhatsApp the receipt'] },
  { emoji: '📦', title: 'Add stock with GRN', file: 'grn.mp4', youtube: '',
    steps: ['Open GRN', 'Select supplier and scan items', 'Save — stock is live'] },
  { emoji: '🛠️', title: 'Create a repair job', file: 'repair.mp4', youtube: '',
    steps: ['Enter customer & device', 'Add the issue and estimate', 'Update status until collected'] },
  { emoji: '📊', title: 'Read your profit report', file: 'reports.mp4', youtube: '',
    steps: ['Open Reports', 'Pick a date range', 'Export to Excel / PDF'] },
];

// TODO: confirm final prices with the boss. usd is shown when the USD toggle is on.
export const PLANS = [
  { id: 'starter', emoji: '🌱', name: 'Starter', lkr: 4900, usd: 16, for: 'Single small shop',
    features: ['1 branch', '2 users', 'POS billing', 'Inventory & IMEI', 'Basic reports'] },
  { id: 'growth', emoji: '🚀', name: 'Growth', lkr: 9900, usd: 33, for: 'Growing shops', popular: true,
    features: ['1 branch', '5 users', 'Everything in Starter', 'Repairs & warranty', 'Online shop', 'WhatsApp invoices'] },
  { id: 'pro', emoji: '💎', name: 'Pro', lkr: 19900, usd: 66, for: 'Multi-branch shops',
    features: ['Up to 3 branches', '15 users', 'Everything in Growth', 'HR & payroll', 'AI analyzer', 'Priority support'] },
  { id: 'enterprise', emoji: '🏢', name: 'Enterprise', lkr: null, usd: null, for: 'Chains & franchises',
    features: ['Unlimited branches', 'Unlimited users', 'Everything in Pro', 'Custom features', 'Dedicated manager'] },
];

// Plan comparison table. true / false / text per plan (same order as PLANS).
export const COMPARE = [
  ['Branches', '1', '1', '3', 'Unlimited'],
  ['Users', '2', '5', '15', 'Unlimited'],
  ['POS billing & receipts', true, true, true, true],
  ['IMEI & barcode stock', true, true, true, true],
  ['Reports & Excel / PDF export', true, true, true, true],
  ['Repairs & warranty', false, true, true, true],
  ['Online shop for customers', false, true, true, true],
  ['WhatsApp invoices', false, true, true, true],
  ['HP / KOKO installments', false, true, true, true],
  ['HR, attendance & payroll', false, false, true, true],
  ['AI analyzer & predictions', false, false, true, true],
  ['Marketing campaigns', false, false, true, true],
  ['Custom features', false, false, false, true],
  ['Support', 'Email', 'WhatsApp', 'Priority', 'Dedicated'],
];

// TODO: replace with real customer feedback before publishing.
export const TESTIMONIALS = [
  { name: 'Shop Owner', shop: 'SR Mobile', rating: 5,
    text: 'Billing is so fast now. IMEI tracking alone saved us from many mistakes.' },
  { name: 'Shop Owner', shop: 'Client Shop', rating: 5,
    text: 'I can see my profit from home. Staff attendance and salary are automatic.' },
  { name: 'Manager', shop: 'Client Shop', rating: 5,
    text: 'Repairs and warranty used to be in a book. Now everything is in one system.' },
];
export const VOICE_VIDEOS = [
  { name: 'Customer 1', shop: 'SR Mobile', file: 'voice-1.mp4', youtube: '' },
  { name: 'Customer 2', shop: 'Client Shop', file: 'voice-2.mp4', youtube: '' },
  { name: 'Customer 3', shop: 'Client Shop', file: 'voice-3.mp4', youtube: '' },
];

export const WHY_US = [
  ['📱', 'Built only for mobile shops', 'IMEI, repairs, reloads, trade-in, KOKO — things a normal POS does not have.'],
  ['⚡', 'Super fast billing', '3 steps to complete a sale. Barcode or IMEI scan, auto totals, instant receipt.'],
  ['☁️', 'Cloud — use anywhere', 'PC, tablet or phone. See your shop from home, live.'],
  ['🇱🇰', 'Made in Sri Lanka', 'LKR, local payment methods, Sinhala-friendly support from a local team.'],
  ['🔒', 'Safe & backed up', 'Role-based access, every action logged, daily cloud backups.'],
  ['🤝', 'Free setup & training', 'We add your products, train your staff and stay with you after.'],
  ['🤖', 'AI insights', 'Know what will sell, what is slow and where profit is leaking.'],
  ['💬', 'Real support', 'WhatsApp support from people who know your system.'],
];

// type: 'system' = system screenshots, 'shop' = photos of the system used in shops
export const GALLERY = [
  { file: 'system-1.png', type: 'system', label: 'POS billing screen' },
  { file: 'system-2.png', type: 'system', label: 'Owner dashboard' },
  { file: 'system-3.png', type: 'system', label: 'Inventory & IMEI' },
  { file: 'system-4.png', type: 'system', label: 'Customer online shop' },
  { file: 'shop-1.jpg', type: 'shop', label: 'Mobixa at the counter' },
  { file: 'shop-2.jpg', type: 'shop', label: 'Receipt printing' },
  { file: 'shop-3.jpg', type: 'shop', label: 'Staff training day' },
  { file: 'shop-4.jpg', type: 'shop', label: 'Multi-branch setup' },
];

export const STACK = [
  { group: 'Frontend', items: [['⚛️', 'React 19'], ['▲', 'Next.js 15'], ['🎨', 'Tailwind CSS'], ['🎞️', 'Framer Motion']] },
  { group: 'Backend', items: [['🟢', 'Node.js'], ['🚂', 'Express'], ['🍃', 'MongoDB'], ['🔐', 'JWT Auth']] },
  { group: 'Services', items: [['🖼️', 'Cloudinary'], ['✉️', 'Nodemailer'], ['💬', 'WhatsApp'], ['📄', 'PDF / Excel']] },
  { group: 'Hosting & Servers', items: [['🟣', 'Hostinger'], ['🟦', 'Render'], ['🟩', 'Netlify'], ['▲', 'Vercel']] },
];

// TODO: set the real URLs of the two Raxwo websites.
export const RAXWO = {
  about: 'Raxwo (Pvt) Ltd is a Sri Lankan software company building cloud systems for retail businesses. Mobixa is our flagship product, made together with real mobile shop owners to solve their everyday problems — billing, stock, repairs, staff and growth.',
  values: [['🎯', 'Mission', 'Give every Sri Lankan shop enterprise-grade software at a fair price.'],
    ['👀', 'Vision', 'Be the #1 retail software partner in South Asia.'],
    ['💡', 'Promise', 'Simple software, real support, continuous updates.']],
  websites: [
    { name: 'Raxwo — Company Website', url: '', images: ['raxwo-1.png', 'raxwo-2.png', 'raxwo-3.png'] },
    { name: 'Raxwo — Product Website', url: '', images: ['raxwo-product-1.png', 'raxwo-product-2.png', 'raxwo-product-3.png'] },
  ],
};
