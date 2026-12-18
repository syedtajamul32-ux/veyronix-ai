// Body format: array of [heading, paragraph, paragraph...]. Rendered as plain text (no HTML).
export const posts = [
  {
    slug: 'what-a-small-business-website-needs', title: 'What a small business website actually needs', category: 'Websites', date: '2026-12-01', image: '/images/blog-websites.svg',
    excerpt: 'What a visitor looks for before they call you, and what you can safely skip.',
    body: [
      ['Answer the visitor first', 'People arrive with questions: do you do the thing I need, where are you, what does it cost, and how do I reach you. Put those answers near the top in plain words.', 'A price range is better than silence. It saves both of you a conversation that was never going to work.'],
      ['Make contact a single tap', 'On a phone, a call button and a WhatsApp link usually matter more than a long form. Keep the form short and ask only for what you will use.'],
      ['Show real things', 'Photos of your actual place, team and work build more trust than stock images. Only publish reviews from real customers who agreed to it.'],
      ['Keep it fast', 'Compress images, avoid heavy sliders and test on an ordinary phone over mobile data.'],
    ],
  },
  {
    slug: 'when-a-chatbot-helps', title: 'When a chatbot helps, and when it gets in the way', category: 'AI', date: '2026-12-08', image: '/images/blog-ai.svg',
    excerpt: 'Chatbots are useful for repeated questions. They are a poor substitute for a person when the stakes are high.',
    body: [
      ['Good fits', 'Opening hours, prices, delivery areas, appointment requests and order status are repeated and predictable. A bot can handle them at any hour.'],
      ['Poor fits', 'Complaints, medical or legal questions and money disputes need a person. The bot should say so and hand over quickly.'],
      ['Before you launch', 'Write down the questions you really receive. Test the bot with misspellings and mixed languages. Decide who reads the conversations each week.'],
    ],
  },
  {
    slug: 'automate-follow-ups', title: 'Start automating with your follow-ups', category: 'Automation', date: '2026-12-14', image: '/images/blog-automation.svg',
    excerpt: 'The least glamorous automation is often the one that pays for itself first.',
    body: [
      ['Why follow-ups', 'Enquiries go cold because someone was busy. A reminder or first reply sent on time needs little judgement, which makes it a good first workflow.'],
      ['Keep it human', 'Send few messages, say who you are, and stop as soon as the person replies or asks you to. Follow the rules of the channel you use.'],
      ['Measure one thing', 'Track how many enquiries received a reply within a day. If it does not improve, change the workflow before adding more of it.'],
    ],
  },
]
export const readingTime = (post) => Math.max(1, Math.ceil(post.body.flat().join(' ').split(/\s+/).length / 200))
export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
