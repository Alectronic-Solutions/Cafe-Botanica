import { span } from "@/lib/clock";
import Link from 'next/link'
import StillButton from './StillButton'
import {
  cafeName,
  cafeAddress,
  cafeCity,
  cafeRegion,
  cafePostal,
  cafePhone,
  established,
  hours,
} from '@/data/botanica'

export default function SiteFooter() {
  return (
    <footer className="bg-espresso text-linen mt-auto">
      <div className="mx-auto max-w-6xl px-6">

        {/* Wordmark band */}
        <div className="border-b border-linen/15 py-12 md:py-16">
          <p className="font-display text-display font-light leading-none tracking-[-0.02em] text-linen/90">
            {cafeName}
          </p>
          <p className="mt-3 font-mono text-eyebrow text-balance text-linen/80">
            {cafeAddress}. Est. {established}
          </p>
        </div>

        {/* Info grid - 12 col asymmetric */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:gap-0 md:py-14">

          {/* Contact - 4 cols */}
          <div className="md:col-span-4">
            <p className="mb-5 font-mono text-eyebrow text-terracotta-light">
              Contact
            </p>
            <address className="font-mono text-body leading-loose not-italic text-balance text-linen/80">
              {cafeAddress}<br />
              {cafeCity}, {cafeRegion} {cafePostal}
            </address>
            <a
              href={`tel:${cafePhone}`}
              className="mt-2 block font-mono text-body text-linen/80 hover:text-terracotta-light transition-colors duration-150"
            >
              (209) 555-0174
            </a>
            <a
              href="mailto:hello@cafebotanica.example"
              className="mt-1 block py-1 font-mono text-body md:max-lg:text-[0.8125rem] text-linen/80 hover:text-terracotta-light transition-colors duration-150"
            >
              hello@cafebotanica.example
            </a>
          </div>

          {/* Hours - 4 cols */}
          <div className="md:col-span-4 md:pl-6 lg:pl-0">
            <p className="mb-5 font-mono text-eyebrow text-terracotta-light">
              Hours
            </p>
            <dl className="font-mono text-body">
              {hours.schedule.map((d) => (
                <div key={d.day} className="flex justify-between border-b border-linen/15 py-2.5 last:border-b-0">
                  <dt className="text-linen/80">{d.day}</dt>
                  <dd className="tabular-nums text-linen/85">
                    {d.open && d.close
                      ? `${span(d.open, d.close)}`
                      : <span className="text-linen/80">Closed</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-caption text-linen/80 leading-snug">
              {hours.note}
            </p>
          </div>

          {/* Explore - 3 cols, offset */}
          <div className="md:col-span-3 md:col-start-10">
            <p className="mb-5 font-mono text-eyebrow text-terracotta-light">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-y-3 font-mono text-body md:block md:space-y-3">
              {[
                { label: 'Menu',       href: '/menu' },
                { label: 'About',      href: '/about' },
                { label: 'Gatherings', href: '/gatherings' },
                { label: 'Gallery',    href: '/gallery' },
                { label: 'Contact',    href: '/contact' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-linen/80 hover:text-linen transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
              {/* The chat puts its link here once it has loaded. */}
              <li data-chat-slot="text-left text-linen/80 hover:text-linen transition-colors duration-150" />
            </ul>
          </div>
        </div>

        {/* Bottom bar - legal */}
        <div className="flex flex-col items-start gap-4 border-t border-linen/10 py-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Phones: copyright, then legal links, then back to top - stacked */}
          <div className="contents">
            <span className="font-mono text-eyebrow text-linen/80">
              &copy; {new Date().getFullYear()} {cafeName}
            </span>
            <a
              href="#main-content"
              className="order-last whitespace-nowrap py-1 font-mono text-eyebrow text-linen/80 hover:text-linen transition-colors duration-150 lg:border-l lg:border-linen/20 lg:pl-6"
            >
              Back to top
            </a>
          </div>
          {/* Row 2 on mobile: legal links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { label: 'Privacy Policy',    href: '/privacy' },
              { label: 'Terms of Use',      href: '/terms' },
              { label: 'Accessibility',     href: '/accessibility' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="py-1 font-mono text-eyebrow text-linen/80 hover:text-linen transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
            <StillButton className="border-linen/40 text-linen/80" />
          </div>
        </div>

      </div>
    </footer>
  )
}
