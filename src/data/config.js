// All business details live here. Edit this file, not the components.
const env = import.meta.env ?? {}

export const config = {
  name: 'Veyronix AI',
  founder: 'Tajamul Reyaz',
  tagline: 'Your Vision, Our Technology.',
  description:
    'Veyronix AI is a digital technology agency providing websites, AI-powered solutions, intelligent automation, custom applications, and business software to clients worldwide.',
  email: 'veyronixai07@gmail.com',
  whatsappNumber: '916005605781',
  whatsappDisplay: '+91 6005605781',
  instagram: 'veyronix_ai',
  // Set VITE_SITE_URL in .env. Never use localhost here.
  siteUrl: (env.VITE_SITE_URL || '').replace(/\/$/, ''),
  formsEndpoint: (env.VITE_FORMS_ENDPOINT || '').replace(/\/$/, ''),
  copyrightYear: 2026,
  // Add a script URL to a category and it loads only after the visitor consents to it.
  // Also add its domain to the Content-Security-Policy in vercel.json and public/_headers.
  trackingScripts: { analytics: [], functional: [], marketing: [] },
}

export const whatsappLink = (message = 'Hi Veyronix, I would like to discuss a project.') =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`
export const instagramLink = `https://www.instagram.com/${config.instagram}/`
export const mailLink = `mailto:${config.email}`
