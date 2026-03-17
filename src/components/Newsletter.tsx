'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-[#1a6b5a] py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl font-playfair">
          Never Miss a New Spring
        </h2>
        <p className="mt-4 text-lg text-teal-100">
          Get the latest additions, seasonal guides, and insider tips delivered to your inbox.
        </p>
        {submitted ? (
          <div className="mt-8 rounded-2xl bg-white/10 px-6 py-4 backdrop-blur-sm">
            <p className="text-lg font-medium text-white">✨ Thanks for subscribing!</p>
            <p className="text-sm text-teal-100 mt-1">We'll keep you updated on the best soaks.</p>
          </div>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (email) {
                try {
                  await fetch(`https://magic.beehiiv.com/v1/0ff7d643-eb9f-4ce3-8ae6-00abd5a97ade?email=${encodeURIComponent(email)}`, { mode: 'no-cors' });
                } catch (_) {}
                setSubmitted(true);
              }
            }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 rounded-xl border-0 bg-white/10 px-6 py-4 text-white placeholder:text-teal-200/60 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#c4633e] px-8 py-4 font-semibold text-white transition hover:bg-[#a8502f] hover:shadow-lg"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="mt-4 text-xs text-teal-200/60">
          Join 1,000+ hot spring enthusiasts. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
