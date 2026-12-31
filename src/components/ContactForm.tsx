'use client'

import { useEffect, useRef, useState, FormEvent } from 'react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const noteRef = useRef<HTMLParagraphElement>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  useEffect(() => {
    if (submitted) noteRef.current?.focus()
  }, [submitted])

  const inputClass =
    "w-full bg-transparent border-b border-espresso py-3 font-mono text-body text-espresso focus:border-terracotta transition-colors duration-150"
  const labelClass =
    "block font-mono text-caption text-espresso/80 mb-1 mt-7 first:mt-0"

  return (
    <>
      <form onSubmit={handleSubmit} className="py-2">
        <label className={labelClass} htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={inputClass}
        />

        <label className={labelClass} htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
        />

        <label className={labelClass} htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-none`}
        />

        <div className="mt-10">
          <button
            type="submit"
            className="w-full bg-espresso text-linen font-mono text-body-sm py-4 hover:bg-terracotta transition-colors duration-200"
          >
            Send
          </button>
        </div>
      </form>

      {submitted && (
        <p ref={noteRef} tabIndex={-1} className="mt-6 border border-espresso p-5 font-mono text-body leading-[1.8]">
          Nothing was sent. This is a sample cafe, so the form is not connected to anyone. On a real
          site your note would reach the owner&apos;s inbox.
        </p>
      )}
    </>
  )
}
