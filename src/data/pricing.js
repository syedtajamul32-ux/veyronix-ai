// ALL PRICING LIVES HERE. Edit this file and every page updates; no component changes needed.
// price: { INR, USD } are whole numbers. plus: true shows "+" (the price is a starting price for a larger scope).
// popular: true shows the "Most Popular" badge. visible: false hides a plan. delivery / features / description are editable text.
// Development plans are one-time projects (50% advance, 50% on delivery). Monthly plans are billed monthly.

export const currencies = {
  INR: { code: 'INR', symbol: '₹', label: 'India', locale: 'en-IN', whatsapp: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', label: 'International', locale: 'en-US', whatsapp: 'USD ($)' },
}

export const categories = [
  { id: 'website-development', tab: 'Websites', name: 'Website Development', group: 'development', billing: 'one-time', blurb: 'From a single landing page to a full custom website or online store.' },
  { id: 'app-development', tab: 'Mobile apps', name: 'Mobile Application Development', group: 'development', billing: 'one-time', blurb: 'Android and iOS applications built around your customers and workflow.' },
  { id: 'ai-chatbots', tab: 'Chatbots', name: 'AI Chatbot Development', group: 'development', billing: 'one-time', blurb: 'Assistants for your website and WhatsApp that answer questions and capture leads.' },
  { id: 'ai-agents', tab: 'AI agents', name: 'AI Agent Development', group: 'development', billing: 'one-time', blurb: 'Task-focused agents for support, sales, reception and lead generation.' },
  { id: 'ai-automation', tab: 'Automation', name: 'AI Automation Development', group: 'development', billing: 'one-time', blurb: 'Workflows that remove repetitive follow-ups, reminders and data entry.' },
  { id: 'crm-development', tab: 'CRM', name: 'CRM Development', group: 'development', billing: 'one-time', blurb: 'A customer and sales system shaped to your pipeline.' },
  { id: 'hrm-development', tab: 'HRM', name: 'HRM Development', group: 'development', billing: 'one-time', blurb: 'Employee records, attendance, leave and recruitment in one system.' },
  { id: 'saas-development', tab: 'SaaS', name: 'SaaS Development', group: 'development', billing: 'one-time', blurb: 'Subscription software from first MVP to a full platform.' },
  { id: 'social-media-management', tab: 'Social media', name: 'Social Media Management', group: 'monthly', billing: 'monthly', blurb: 'Monthly strategy, content and reporting for your social accounts.' },
  { id: 'maintenance', tab: 'Maintenance and support', name: 'Monthly Maintenance and Support', group: 'monthly', billing: 'monthly', blurb: 'Ongoing upkeep for what we build. Separate from the development price.' },
]

const dev = 'Final cost depends on your requirements.'
const scoped = 'Scope, timeline and final price are agreed in a written proposal.'

// [name, INR, USD, options]
const rows = {
  'website-development': [
    ['Landing Page', 4999, 99, { delivery: '2–4 days', description: 'One focused page that explains your offer and gets enquiries.', features: ['Single responsive page', 'Contact form and WhatsApp button', 'Basic on-page SEO setup', 'Fast loading on mobile'] }],
    ['Business Website', 19999, 399, { popular: true, delivery: '5–10 days', description: 'A multi-page website for a business that takes enquiries or bookings.', features: ['Up to 6 pages', 'Custom responsive design', 'Enquiry or booking flow', 'On-page SEO setup'] }],
    ['Premium Website', 34999, 699, { delivery: '10–15 days', description: 'A larger custom website with richer design and more functionality.', features: ['Custom design and animations', 'Blog or content section', 'Third-party integrations', 'Performance and SEO setup'] }],
    ['E-commerce Website', 49999, 999, { delivery: '15–25 days', description: 'An online store with products, cart and checkout.', features: ['Product catalogue and cart', 'Payment gateway integration', 'Order management', 'Mobile-friendly checkout'] }],
    ['Enterprise Website', 79999, 1499, { plus: true, delivery: 'Agreed in proposal', description: 'Large or complex websites with custom requirements.', features: ['Custom architecture', 'Advanced integrations', 'Multi-role or multi-language needs', scoped] }],
  ],
  'app-development': [
    ['Basic App', 24999, 599, { delivery: '3–4 weeks', description: 'A simple mobile app with a small set of screens.', features: ['Core screens and navigation', 'Android or iOS', 'Basic backend connection', 'Testing on real devices'] }],
    ['Business App', 44999, 999, { popular: true, delivery: '4–6 weeks', description: 'A business app with accounts and an admin area.', features: ['User accounts', 'Admin dashboard', 'Notifications', 'API integrations'] }],
    ['Advanced App', 74999, 1499, { delivery: '6–10 weeks', description: 'A feature-rich app with deeper integrations.', features: ['Android and iOS', 'Payments or bookings', 'Advanced admin tools', 'Analytics and reporting'] }],
    ['Enterprise App', 149999, 2999, { plus: true, delivery: 'Agreed in proposal', description: 'Large apps for organisations with complex needs.', features: ['Custom architecture', 'Role-based access', 'Security and scale planning', scoped] }],
  ],
  'ai-chatbots': [
    ['Basic Chatbot', 4999, 99, { delivery: '2–4 days', description: 'A rule-based chatbot for common questions.', features: ['Fixed question flows', 'Website chat widget', 'Lead capture form', 'Handover to a person'] }],
    ['AI Chatbot', 9999, 199, { popular: true, delivery: '4–7 days', description: 'An AI chatbot that answers from your business information.', features: ['Trained on your content', 'Website chat widget', 'Lead capture', 'Handover to a person'] }],
    ['Advanced Chatbot', 19999, 399, { delivery: '1–2 weeks', description: 'A chatbot connected to your tools and data.', features: ['Multi-language replies', 'Integration with your tools', 'Conversation history', 'Review and tuning period'] }],
    ['WhatsApp AI Chatbot', 24999, 499, { delivery: '1–2 weeks', description: 'An AI chatbot on your WhatsApp Business number.', features: ['WhatsApp Business setup help', 'Answers from your content', 'Lead capture and handover', 'Meta approval and message fees apply separately'] }],
    ['Enterprise Chatbot', 49999, 999, { plus: true, delivery: 'Agreed in proposal', description: 'Chatbots for large teams, many channels or sensitive data.', features: ['Multiple channels', 'Custom integrations', 'Access controls and logging', scoped] }],
  ],
  'ai-agents': [
    ['Basic AI Agent', 9999, 199, { delivery: '1 week', description: 'A single-task agent with clear limits.', features: ['One defined task', 'Your tools or data connected', 'Approval step for key actions', 'Testing on real examples'] }],
    ['Customer Support Agent', 19999, 399, { popular: true, delivery: '1–2 weeks', description: 'An agent that answers customer questions and escalates when needed.', features: ['Trained on your support content', 'Escalation to your team', 'Conversation logs', 'Review and tuning period'] }],
    ['AI Sales Agent', 24999, 499, { delivery: '1–2 weeks', description: 'An agent that talks to prospects and qualifies them.', features: ['Lead qualification questions', 'CRM or sheet hand-off', 'Follow-up messages', 'Review and tuning period'] }],
    ['AI Receptionist', 19999, 399, { delivery: '1–2 weeks', description: 'An agent that greets visitors and handles bookings and enquiries.', features: ['Appointment requests', 'Common questions answered', 'Hand-off to staff', 'Voice or chat as agreed'] }],
    ['Lead Generation Agent', 24999, 499, { delivery: '1–2 weeks', description: 'An agent that finds, sorts and prepares leads for you.', features: ['Lead research workflow', 'Lead scoring rules', 'Export to your CRM or sheet', 'Compliance with channel rules'] }],
    ['Multi-Agent System', 49999, 999, { delivery: '3–5 weeks', description: 'Several agents working together on a larger process.', features: ['Two or more specialised agents', 'Shared tools and memory', 'Human approval steps', 'Monitoring and logs'] }],
    ['Enterprise AI Agents', 99999, 1999, { plus: true, delivery: 'Agreed in proposal', description: 'Agent systems for organisations with strict requirements.', features: ['Custom agent architecture', 'Security and access controls', 'Evaluation and monitoring', scoped] }],
  ],
  'ai-automation': [
    ['Basic Automation', 4999, 99, { delivery: '2–4 days', description: 'One simple workflow between your tools.', features: ['One workflow', 'Up to 2 connected tools', 'Error alerts', 'Testing before launch'] }],
    ['Business Workflow Automation', 9999, 199, { popular: true, delivery: '4–7 days', description: 'Automation of a repeated business process.', features: ['Process mapping', 'Up to 3 workflows', 'Tool integrations', 'Error alerts'] }],
    ['Lead Management Automation', 14999, 299, { delivery: '1–2 weeks', description: 'Capture, sort and follow up leads automatically.', features: ['Lead capture from forms or ads', 'Assignment and follow-up reminders', 'Sheet or CRM sync', 'Error alerts'] }],
    ['CRM Automation', 19999, 399, { delivery: '1–2 weeks', description: 'Automations inside or around your existing CRM.', features: ['Stage-based actions', 'Email and task triggers', 'Data synchronisation', 'Reporting hooks'] }],
    ['WhatsApp Automation', 9999, 199, { delivery: '4–7 days', description: 'Automated WhatsApp messages and replies.', features: ['Reminders and notifications', 'Template message setup', 'Opt-in handling', 'Meta approval and message fees apply separately'] }],
    ['Advanced AI Automation', 29999, 599, { delivery: '2–3 weeks', description: 'Workflows that use AI to read, sort or draft.', features: ['AI steps with human review', 'Multiple connected tools', 'Logging and error handling', 'AI usage billed by the provider'] }],
    ['Enterprise Automation', 59999, 1199, { plus: true, delivery: 'Agreed in proposal', description: 'Large-scale automation across teams and systems.', features: ['Custom integrations', 'Monitoring and audit logs', 'Access controls', scoped] }],
  ],
  'crm-development': [
    ['Basic CRM', 14999, 299, { delivery: '2–3 weeks', description: 'A simple CRM for contacts and leads.', features: ['Contact and lead records', 'Basic pipeline', 'Notes and follow-ups', 'Single team role'] }],
    ['Business CRM', 29999, 599, { popular: true, delivery: '3–5 weeks', description: 'A CRM with sales pipelines and team access.', features: ['Custom pipeline stages', 'Team roles and permissions', 'Dashboards', 'Data import'] }],
    ['Advanced CRM', 59999, 1199, { delivery: '5–8 weeks', description: 'A deeper CRM with automation and reports.', features: ['Workflow automation', 'Reports and analytics', 'Email or WhatsApp integration', 'Customer dashboards'] }],
    ['Enterprise CRM', 99999, 1999, { plus: true, delivery: 'Agreed in proposal', description: 'A CRM for large teams and complex processes.', features: ['Custom data model', 'Advanced permissions', 'Integrations with your systems', scoped] }],
  ],
  'hrm-development': [
    ['Basic HRM', 19999, 399, { delivery: '2–3 weeks', description: 'Core employee records and attendance.', features: ['Employee records', 'Attendance tracking', 'Basic leave requests', 'Admin dashboard'] }],
    ['Business HRM', 34999, 699, { popular: true, delivery: '3–5 weeks', description: 'HR tools for a growing team.', features: ['Leave approvals', 'Role-based access', 'Recruitment tracking', 'Reports'] }],
    ['Advanced HRM', 69999, 1399, { delivery: '5–8 weeks', description: 'A fuller HR system with performance tracking.', features: ['Performance tracking', 'Management dashboards', 'Document management', 'Custom approval flows'] }],
    ['Enterprise HRM', 119999, 2499, { plus: true, delivery: 'Agreed in proposal', description: 'HR systems for large or multi-branch organisations.', features: ['Multi-branch support', 'Advanced permissions', 'Integrations with your systems', scoped] }],
  ],
  'saas-development': [
    ['SaaS MVP', 39999, 799, { delivery: '4–8 weeks', description: 'The first usable version of your product.', features: ['User accounts', 'Core feature set', 'Basic dashboard', 'Admin panel'] }],
    ['Business SaaS', 79999, 1599, { popular: true, delivery: '8–12 weeks', description: 'A launch-ready subscription product.', features: ['Subscription billing integration', 'User and admin dashboards', 'Email notifications', 'Reporting'] }],
    ['Professional SaaS', 149999, 2999, { delivery: '12–20 weeks', description: 'A more complete platform with advanced features.', features: ['Multi-tenant or team accounts', 'Advanced admin tools', 'Integrations and API', 'Analytics'] }],
    ['Enterprise SaaS', 249999, 4999, { plus: true, delivery: 'Agreed in proposal', description: 'Large SaaS platforms with demanding requirements.', features: ['Custom architecture', 'Security and scale planning', 'Advanced integrations', scoped] }],
  ],
  'social-media-management': [
    ['Starter', 4999, 99, { delivery: 'Monthly', description: 'A steady presence on one platform.', features: ['1 platform', '8 posts per month', 'Content calendar', 'Monthly performance report'] }],
    ['Growth', 9999, 199, { popular: true, delivery: 'Monthly', description: 'More content across two platforms.', features: ['2 platforms', '12 posts and 4 reels per month', 'Content calendar', 'Monthly performance report'] }],
    ['Professional', 19999, 399, { delivery: 'Monthly', description: 'Regular content and one managed ad campaign.', features: ['3 platforms', '20 posts and 8 reels per month', 'Management of 1 ad campaign', 'Monthly performance report'] }],
    ['Enterprise', 34999, 699, { delivery: 'Monthly', description: 'High-volume content and ongoing campaign management.', features: ['4 platforms', '30 posts and 12 reels per month', 'Management of multiple ad campaigns', 'Weekly reports'] }],
  ],
  maintenance: [
    ['Website Maintenance', 999, 19, { delivery: 'Monthly', maintains: 'Website', description: 'Basic upkeep for a business website.', features: ['Software and security updates', 'Monthly backup and uptime check', 'Up to 1 hour of small changes', 'Replies within 2 working days'] }],
    ['Premium Website Support', 2499, 49, { delivery: 'Monthly', maintains: 'Website', description: 'Priority support for a premium website.', features: ['Everything in Website Maintenance', 'Up to 3 hours of changes', 'Monthly performance check', 'Replies within 1 working day'] }],
    ['E-commerce Maintenance', 4999, 99, { delivery: 'Monthly', maintains: 'E-commerce store', description: 'Upkeep for an online store.', features: ['Updates, backups and monitoring', 'Up to 5 hours of product or price changes', 'Checkout and payment checks', 'Bug fixes'] }],
    ['App Maintenance', 4999, 99, { delivery: 'Monthly', maintains: 'Mobile app', description: 'Upkeep for a mobile app we built.', features: ['Bug fixes', 'OS compatibility updates', 'Up to 4 hours of changes', 'Help with one store update per month'] }],
    ['AI Chatbot Maintenance', 1999, 39, { delivery: 'Monthly', maintains: 'AI chatbot', description: 'Keeps your chatbot accurate and working.', features: ['Up to 2 hours of knowledge updates', 'Monthly conversation review', 'Issue fixes', 'AI usage fees billed separately'] }],
    ['AI Agent Maintenance', 4999, 99, { delivery: 'Monthly', maintains: 'AI agent', description: 'Monitoring and tuning for a live agent.', features: ['Run monitoring and failure fixes', 'Up to 3 hours of tuning', 'Monthly review of results', 'AI usage fees billed separately'] }],
    ['Advanced AI Agent Management', 9999, 199, { delivery: 'Monthly', maintains: 'AI agents', description: 'Hands-on management for larger agent setups.', features: ['Weekly review of agent results', 'Up to 8 hours of tuning and changes', 'Tool and integration updates', 'Monthly report'] }],
    ['Basic Automation Maintenance', 1999, 39, { delivery: 'Monthly', maintains: 'Automation', description: 'Monitoring for a few simple workflows.', features: ['Monitoring of up to 5 workflows', 'Failure fixes', 'Up to 1 hour of changes', 'Error alerts'] }],
    ['Advanced Automation Management', 4999, 99, { delivery: 'Monthly', maintains: 'Automation', description: 'Management of larger automation setups.', features: ['Monitoring of up to 15 workflows', 'Failure fixes', 'Up to 4 hours of changes', 'Monthly report'] }],
    ['CRM Maintenance', 2999, 59, { delivery: 'Monthly', maintains: 'CRM', description: 'Upkeep for a CRM we built.', features: ['Updates, backups and monitoring', 'Bug fixes', 'Up to 3 hours of changes', 'Replies within 2 working days'] }],
    ['HRM Maintenance', 3999, 79, { delivery: 'Monthly', maintains: 'HRM', description: 'Upkeep for an HRM system we built.', features: ['Updates, backups and monitoring', 'Bug fixes', 'Access and permission review', 'Up to 3 hours of changes'] }],
    ['SaaS Technical Support', 4999, 99, { delivery: 'Monthly', maintains: 'SaaS product', description: 'Technical support for a live SaaS product.', features: ['Bug fixes', 'Dependency and security updates', 'Uptime monitoring', 'Up to 4 hours of changes'] }],
  ],
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const plans = Object.entries(rows).flatMap(([categoryId, list]) =>
  list.map(([name, inr, usd, o]) => ({
    id: `${categoryId}-${slug(name)}`, categoryId, name,
    price: { INR: inr, USD: usd }, plus: !!o.plus, popular: !!o.popular,
    delivery: o.delivery, description: o.description, features: o.features, maintains: o.maintains ?? null,
    cta: 'Get Started', visible: true,
  })))

export const getCategory = (id) => categories.find((c) => c.id === id)

export function formatPrice(plan, currencyCode) {
  const c = currencies[currencyCode]
  const amount = new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, maximumFractionDigits: 0 }).format(plan.price[currencyCode])
  return amount + (plan.plus ? '+' : '')
}

// Exact WhatsApp message format requested for Veyronix AI.
export const quoteMessage = (plan, currencyCode) =>
  `Hi Veyronix AI, I'm interested in the ${plan.name} package for ${getCategory(plan.categoryId).name}.\n\nCurrency: ${currencies[currencyCode].whatsapp}\n\nPlease share more details about the package.`

export const customQuoteMessage = (category, currencyCode) =>
  `Hi Veyronix AI, I'd like a custom quote for ${category.name}.\n\nCurrency: ${currencies[currencyCode].whatsapp}\n\nPlease share more details.`

export const pricingNotes = {
  main: 'All development prices are starting prices. Final project costs depend on requirements and complexity. Project-based development is paid 50% in advance and 50% on delivery.',
  points: [
    ['Starting prices', 'A price with a + sign is where that scope begins. Your written proposal confirms the final cost before work starts.'],
    ['Development and monthly charges are separate', 'The development price is a one-time project fee. Maintenance, support and social media management are monthly plans billed in advance and listed separately, with what they include and their limits.'],
    ['50% advance, 50% on delivery', 'For project-based development, half is paid before work begins and half when the project is delivered, as agreed in the proposal.'],
  ],
  recurring: [
    ['Hosting and domains', 'Hosting and domain registration are charged separately unless a proposal says they are included.'],
    ['API usage and cloud', 'AI model usage, cloud infrastructure, storage and messaging (WhatsApp, SMS, email) are billed by the provider on your account or passed on at cost.'],
    ['Third-party subscriptions', 'Payment gateways, app store accounts, CRM or email tools and similar subscriptions charge their own fees.'],
    ['Advertising spend', 'Ad budgets are paid to the ad platform and are not part of our monthly fee.'],
  ],
}
