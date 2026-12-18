// Policy text for Veyronix AI. Edit freely. Dates and business details come from config.js.
import { config } from './config'

const contact = ['Contact', `Questions about this page, or requests about your data, can be sent to ${config.email}, on WhatsApp at ${config.whatsappDisplay}, or on Instagram at @${config.instagram}. The business is operated by ${config.name}, founded by ${config.founder}, in India.`]

export const updated = '2026-12-18'
export const legal = {
  privacy: { title: 'Privacy Policy', sections: [
    ['Who we are', `${config.name} is a digital technology agency run by ${config.founder} in India. This policy explains what personal information we collect through this website and through messages you send us, why we use it, and the choices you have.`],
    ['Information we collect', 'Information you give us: your name, email address, business name, the service you are interested in, your budget, your project description, and any review you submit, together with your star rating. Information from messages: anything you send us on WhatsApp, Instagram or email. Technical information: our hosting provider may keep standard server logs such as IP address, browser type and the pages requested. Browser storage: we save your cookie choice in your browser (see the Cookie Policy). We do not ask you for payment card details on this website.'],
    ['How we use it', 'To reply to your enquiry and prepare a quote or proposal. To deliver work you have hired us for and to manage payments and support. To check and moderate reviews before they are published. To keep the website secure and prevent spam. To meet legal and accounting obligations. We do not sell your personal information and we do not use it to make automated decisions about you.'],
    ['Who we share it with', 'Only the services we need to run the website and talk to you: our website host, our email provider for delivering the contact form, Google for Gmail, and Meta for WhatsApp and Instagram messages. These providers handle information under their own privacy policies and may process it outside India. When a project requires other tools, for example payment gateways or AI services, we tell you before your information is shared with them. We may also disclose information if the law requires it.'],
    ['How long we keep it', 'Enquiries that do not become projects are kept for up to 12 months after our last message, then deleted. Records of paid projects, including invoices and agreements, are kept for as long as the law requires for business and tax records, and otherwise for up to 5 years after the project ends. Reviews you submit that we publish stay on the site until you ask us to remove them.'],
    ['Your choices and rights', `You can ask us to show you the information we hold about you, correct it, or delete it, and you can withdraw consent for optional cookies at any time. Email ${config.email} from the address you used to contact us. We aim to reply within 30 days. We may need to keep some records where the law requires it.`],
    ['Security', 'We use HTTPS, validate everything submitted through our forms, restrict who can access enquiry data, and keep passwords and API keys out of the website code. No online service is completely secure, so please do not send passwords or card numbers in a form or a message.'],
    ['Children', 'This website is meant for businesses and adults. It is not directed at children under 18, and we do not knowingly collect their information.'],
    ['Changes to this policy', 'If we change how we handle information we will update this page and its date. Material changes will be highlighted on the site.'],
    contact,
  ] },
  terms: { title: 'Terms and Conditions', sections: [
    ['About these terms', `These terms cover the use of this website and the services provided by ${config.name}. If you hire us, a written proposal or agreement for your project forms part of the contract. If it conflicts with this page, the proposal applies to that project.`],
    ['Using this website', 'You may browse the site and contact us for lawful purposes. Do not misuse the forms, attempt to break or probe the site, submit false reviews, or copy the site design or content without permission. The demo projects use made-up businesses and sample data and are not client work.'],
    ['Quotes and proposals', 'Prices shown on this website are guides. A proposal confirms the scope, features, timeline, price and support for your project, and it remains open for the period stated in it. Work starts once you accept the proposal and the advance is received. Changes to the agreed scope may change the price and timeline and will be agreed with you first.'],
    ['Payments', 'Project payments are generally divided into 50% advance and 50% upon delivery, as agreed before the project begins. Monthly services are billed in advance each month. Prices are in the currency stated in your proposal. Third-party costs such as domains, hosting, AI model usage, messaging fees, payment gateway charges, app store accounts and advertising budgets are separate unless the proposal says they are included. If a payment is more than 14 days late we may pause work until it is received.'],
    ['What we need from you', 'Timely content, logos, access to the accounts needed for the work, and feedback within the times agreed. Delays in receiving these move the delivery date. You confirm you own, or have permission to use, everything you give us.'],
    ['Delivery, revisions and support', 'We deliver what the proposal describes. The proposal states the number of revision rounds and the support period. Faults in the agreed scope that are reported during the support period are fixed free of charge. New features, redesigns and requests after delivery are quoted separately.'],
    ['Ownership', 'Once the project has been paid for in full, you own the custom design and code written specifically for you. Third-party software, open-source libraries, fonts, stock material and our own reusable components stay under their own licences. Until full payment is received we keep ownership of the work. Unless you ask us not to, we may show finished work in our portfolio and on social media.'],
    ['AI features', 'AI systems can produce wrong, incomplete or out-of-date answers. We test what we build and set sensible limits, but you are responsible for reviewing important output and for decisions made from it. Third-party AI providers set their own terms, availability and prices.'],
    ['Our responsibility', 'We take care and skill in the work. We cannot guarantee particular business results such as sales, rankings, followers or reach. To the extent the law allows, our total liability for any claim relating to a project is limited to the amount you paid us for that project, and we are not liable for indirect or consequential losses such as lost profit. Nothing in these terms limits liability that cannot lawfully be limited.'],
    ['Ending a project', 'Either of us may end a project in writing. You pay for work completed up to that point and for third-party costs already incurred. Refunds are handled under our Refund Policy.'],
    ['Governing law', 'These terms are governed by the laws of India. We will try to resolve any disagreement by talking first. If that does not work, the courts of competent jurisdiction in India will decide it.'],
    ['Changes', 'We may update these terms from time to time. The version on this page when you accept a proposal applies to that project.'],
    contact,
  ] },
  refund: { title: 'Refund Policy', sections: [
    ['The short version', 'We want you to feel the work was fair. Refunds depend on how far the project has progressed, and the rules below are what we agree to before work begins.'],
    ['Cancelling before work starts', 'If you cancel after paying the advance but before we have started work, we refund the advance in full, less any third-party costs we have already paid for you, such as a domain.'],
    ['Cancelling after work has started', 'The advance covers the planning and work already done. If you cancel during the project, we keep a share of the project price equal to the work completed up to that point, plus third-party costs, and refund any remainder of the advance. We will show you how this was worked out.'],
    ['After delivery', 'Completed and delivered work is not refundable. If something does not match the agreed scope, tell us within the support period in your proposal and we will fix it free of charge.'],
    ['If we cannot deliver', 'If we are unable to complete the agreed work for reasons on our side, you receive a refund for the part not delivered.'],
    ['Monthly services', 'Monthly plans can be cancelled before the next billing date and will not renew. Fees for a month already started are not refunded.'],
    ['Costs paid to others', 'Domains, hosting, software subscriptions, messaging fees, app store accounts and advertising budgets are paid to other companies and follow their refund rules. We cannot refund them, but we will help you request a refund where one is possible.'],
    ['How to ask', `Email ${config.email} with your name, project and the reason. We reply within 3 working days, and approved refunds are returned to the original payment method within 7 to 10 working days.`],
    contact,
  ] },
  cookies: { title: 'Cookie Policy', sections: [
    ['What this site stores', 'This website stores one item in your browser: your cookie choice, so we do not ask you again on every visit. It is necessary for the site to work and holds no personal profile. We do not use advertising or tracking cookies on this site at the moment.'],
    ['The four categories', 'Necessary: always on, keeps the site working and remembers your choice. Analytics: would help us understand which pages are useful. Functional: would remember optional preferences. Marketing: would measure advertising. The last three are off unless you turn them on, and nothing in those categories loads before you agree.'],
    ['Third-party links', 'Links to WhatsApp, Instagram and Gmail take you to services that set their own cookies under their own policies.'],
    ['If this changes', 'If we add analytics or other optional tools in future, we will list them here with what they do and how long they last, and they will stay off until you accept them.'],
    ['Changing your choice', 'Use the button below, or "Cookie settings" in the footer, to review or change your choice at any time. Clearing your browser storage also resets it.'],
    contact,
  ] },
}
