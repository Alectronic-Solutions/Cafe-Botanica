'use client'

import { useState, type FormEvent } from 'react'
import { checkFields } from '@/lib/fieldErrors'
import ThankYou from './ThankYou'

const inputClass = 'field w-full px-4 py-3 font-mono text-body text-espresso'
const labelClass = 'block font-mono text-caption text-espresso/80 mb-2 mt-6'

export default function ContactForm() {
  const [done, setDone] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!checkFields(e.currentTarget)) return
    e.currentTarget.reset()
    setDone(true)
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="py-2">
        <p className="font-mono text-body">We need all three.</p>

        <label className={labelClass} htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} />

        <label className={labelClass} htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />

        <label className={labelClass} htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={5} className={`${inputClass} resize-y`} />

        <div className="mt-8">
          <button
            type="submit"
            className="w-full bg-espresso text-linen font-mono text-body-sm py-4 hover:bg-terracotta transition-colors duration-200"
          >
            Send
          </button>
        </div>
      </form>
      <ThankYou open={done} onClose={() => setDone(false)} />
    </>
  )
}
