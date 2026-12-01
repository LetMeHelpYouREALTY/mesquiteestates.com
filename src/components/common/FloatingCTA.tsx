"use client";

import { CONTACT } from "@/data/mesquiteEstates";

/** Mobile engagement bar: call, text, and book a consultation. */
export default function FloatingCTA() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-3 md:hidden">
      <a
        href={CONTACT.phoneHref}
        className="flex items-center justify-center rounded-full bg-clay p-4 text-white shadow-lg transition duration-300 hover:bg-clay-dark"
        aria-label={`Call Dr. Jan Duffy at ${CONTACT.phone}`}
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      </a>
      <a
        href={CONTACT.smsHref}
        className="flex items-center justify-center rounded-full bg-ink p-4 text-white shadow-lg transition duration-300 hover:bg-sage"
        aria-label={`Text Dr. Jan Duffy at ${CONTACT.phone}`}
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" />
        </svg>
      </a>
      <a
        href={CONTACT.calendly}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center rounded-full border border-clay/40 bg-sand p-4 text-ink shadow-lg transition duration-300 hover:bg-white"
        aria-label="Book a time with Dr. Jan Duffy (opens Calendly in a new tab)"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M4 11h16M6 5h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" />
        </svg>
        <span className="sr-only"> (opens Calendly in a new tab)</span>
      </a>
    </div>
  );
}
