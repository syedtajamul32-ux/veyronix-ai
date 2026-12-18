// EDIT PRICES HERE. UI components read everything from this file.
// price: { INR, USD } -> a number, a [min, max] range, or null to show "Custom quote".
// billing: 'one-time' or 'monthly'.  visible: false hides a plan.
// USD is worked out from the INR price: converted at INR_PER_USD, then doubled, rounded to the nearest $10.
// Change INR_PER_USD (or USD_MULTIPLIER) here to reprice every website plan at once.
const INR_PER_USD = 90
const USD_MULTIPLIER = 2
const toUsd = (inr) => Math.round((inr / INR_PER_USD * USD_MULTIPLIER) / 10) * 10

const custom = (categoryId, id, name, description, features, billing = 'one-time') => ({
  id: `${categoryId}-${id}`, categoryId, name,
  price: { INR: null, USD: null }, currency: ['INR', 'USD'], billing,
  delivery: billing === 'monthly' ? 'Monthly cycle' : 'Set in your proposal',
  description, features, recommended: false, cta: 'Get a Quote', visible: true,
})

const web = (id, name, inr, delivery, description, features, recommended = false) => ({
  id: `website-${id}`, categoryId: 'website-development', name,
  price: { INR: inr, USD: inr.map(toUsd) }, currency: ['INR', 'USD'], billing: 'one-time',
  delivery, description, features, recommended, cta: 'Get a Quote', visible: true,
})

export const plans = [
  web('starter', 'Starter Plan', [10000, 15000], '1–2 days', 'A focused site to get your business online.',
    ['One-page or small website', 'Mobile responsive layout', 'WhatsApp and contact links', 'Domain included']),
  web('business', 'Business Plan', [15000, 25000], '1–5 days', 'A multi-page website for a business taking enquiries.',
    ['Multiple pages', 'Custom design', 'Enquiry or booking flow', 'Basic on-page SEO', 'Domain included'], true),
  web('premium', 'Premium Plan', [30000, 100000], 'Up to 10 days', 'Larger or custom builds with more functionality.',
    ['Custom features', 'E-commerce or booking options', 'Third-party integrations', 'SEO setup', 'Domain included']),

  custom('ai-chatbots', 'project', 'Chatbot Setup', 'Design, train on your content and launch.', ['Conversation design', 'Human handover', 'Testing before launch']),
  custom('ai-chatbots', 'care', 'Chatbot Care', 'Ongoing updates and monitoring.', ['Content updates', 'Conversation review', 'Issue fixes'], 'monthly'),
  custom('ai-automation', 'project', 'Automation Build', 'One or more workflows mapped and built.', ['Process mapping', 'Tool integrations', 'Error alerts']),
  custom('ai-automation', 'care', 'Automation Care', 'Monitoring and changes as your tools change.', ['Run monitoring', 'Fixes', 'Small changes'], 'monthly'),
  custom('ai-agents', 'project', 'Agent Project', 'A task-focused agent with agreed limits.', ['Task and permission design', 'Testing on real examples', 'Approval steps']),
  custom('app-development', 'project', 'App Project', 'Android, iOS, cross-platform or web.', ['Scope and screens', 'Development and testing', 'Release help']),
  custom('saas-development', 'mvp', 'SaaS MVP', 'The first usable version of your product.', ['Accounts and dashboard', 'Core feature set', 'Admin panel']),
  custom('crm-development', 'project', 'CRM Project', 'A CRM shaped to your pipeline.', ['Lead and customer records', 'Pipeline stages', 'Reports']),
  custom('hrm-development', 'project', 'HRM Project', 'HR records, attendance and leave.', ['Role-based access', 'Leave approvals', 'Dashboards']),
  custom('social-media-management', 'monthly', 'Monthly Management', 'Planning, content and reporting each month.', ['Content calendar', 'Creatives and reels', 'Performance report'], 'monthly'),
  custom('social-media-management', 'ads', 'Ad Campaign Setup', 'One campaign set up and measured.', ['Audience and creative plan', 'Campaign setup', 'Results summary']),
]

export const pricingNotes = {
  main: 'Domain inclusion depends on the selected website plan. Project payments are generally divided into 50% advance and 50% upon delivery, as agreed before the project begins.',
  recurring: [
    ['Domain renewal', 'Where a plan includes a domain, confirm the included period. Later renewals are billed by the registrar.'],
    ['Hosting', 'Hosting may be free for small static sites or paid monthly or yearly for larger ones. Your proposal states which applies.'],
    ['Third-party subscriptions', 'AI models, WhatsApp messaging, payment gateways, email services and app store accounts charge their own fees.'],
    ['Maintenance', 'Changes and upkeep after the agreed support period are quoted separately or put on a monthly plan.'],
    ['Advertising spend', 'Ad budgets are paid to the platform and are not part of our fee.'],
  ],
}
