import { clean, handle } from './_lib.js'

// Reviews are emailed to you for moderation. Nothing is published automatically:
// after verifying a review, add it to src/data/reviews.js and redeploy.
export const POST = handle((d) => {
  const name = clean(d.name, 80), text = clean(d.text, 800, true), rating = Number(d.rating)
  if (name.length < 2) return { error: 'Enter your name.' }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: 'Choose a star rating.' }
  if (text.length < 20) return { error: 'Write at least 20 characters.' }
  return { subject: 'Review awaiting moderation', text: `Name: ${name}\nRating: ${rating}/5\nReceived: ${new Date().toISOString().slice(0, 10)}\n\n${text}` }
})
