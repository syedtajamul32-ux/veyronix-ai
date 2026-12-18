import { clean, handle } from './_lib.js'

export const POST = handle((d) => {
  const name = clean(d.name, 80), email = clean(d.email, 120), business = clean(d.business, 120)
  const service = clean(d.service, 60), budget = clean(d.budget, 60), description = clean(d.description, 1500, true)
  if (name.length < 2) return { error: 'Enter your name.' }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) return { error: 'Enter a valid email address.' }
  if (!service) return { error: 'Choose a service.' }
  if (description.length < 20) return { error: 'Describe the project in at least 20 characters.' }
  return {
    replyTo: email,
    subject: `Website enquiry: ${service}`,
    text: `Name: ${name}\nEmail: ${email}\nBusiness: ${business || '-'}\nService: ${service}\nBudget: ${budget}\n\n${description}`,
  }
})
