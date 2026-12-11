'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const POINTS = [
  {
    title: 'Notes from your own material.',
    text: 'Chapters, slides and photographed handwritten pages become structured notes, written section by section with the summary at the end.',
  },
  {
    title: 'Quizzes marked on meaning.',
    text: 'Typed answers are graded on what they mean, not matched word for word, and the feedback names what was missing.',
  },
  {
    title: 'Weak areas from your attempts.',
    text: 'Every finished quiz scores its topics, so your revision list is built from your own marks rather than guesswork.',
  },
];

/** The ScholarMate brand lockup: graduation cap mark in a solid tile, Plus Jakarta Sans wordmark. */
export function BrandLockup({ dark = false, centered = false }: { dark?: boolean; centered?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary text-white">
        <GraduationCap className="size-6" />
      </span>
      <span className="leading-none">
        <span className={`block font-headline text-[22px] font-bold tracking-tight ${dark ? 'text-[#0a1a38] dark:text-white' : 'text-white'}`}>
          Scholar<span className={dark ? 'text-primary dark:text-[#e8b33c]' : 'text-[#e8b33c]'}>Mate</span>
        </span>
        <span className={`mt-1 block text-[13px] ${dark ? 'text-slate-600 dark:text-white/60' : 'text-white/60'}`}>
          Smart Academic Assistant
        </span>
      </span>
    </Link>
  );
}

/**
 * Full page auth shell: a solid navy panel beside the form on desktop, a
 * plain lockup above the form on mobile. The page owns its entire
 * background, so the form never floats over another page.
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="aurora relative flex min-h-screen w-full bg-[#eef3fa] dark:bg-background">
      <div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>
      <aside className="relative hidden w-[44%] overflow-hidden bg-[#0a1a38] lg:flex xl:w-[40%]">
        <div className="pointer-events-none absolute -right-24 -top-28 size-96 rounded-full bg-[#2563eb]/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-[#e8b33c]/20 blur-3xl" aria-hidden="true" />
        <div className="relative flex w-full flex-col p-10 xl:p-14">
          <BrandLockup />
          <div className="mt-16 xl:mt-20">
            <h2 className="font-headline text-4xl font-bold leading-[1.15] tracking-tight text-white xl:text-[40px]">
              Notes and quizzes from the material you already have
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
              Upload a chapter, a set of slides, or photographs of your handwritten pages.
              ScholarMate writes the notes, generates the quizzes, and keeps track of the
              topics where your marks are lowest.
            </p>
          </div>
          <div className="mt-12 space-y-6 border-t border-white/15 pt-8">
            {POINTS.map((point) => (
              <p key={point.title} className="max-w-md text-[14px] leading-relaxed text-white/65">
                <span className="font-semibold text-white">{point.title}</span> {point.text}
              </p>
            ))}
          </div>
          <p className="mt-auto pt-12 text-[13px] text-white/45">
            A final year project from Emerson University Multan.
          </p>
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-[440px]">
          <div className="mb-7 lg:hidden">
            <BrandLockup dark centered />
          </div>
          <div className="glass rounded-[28px] p-6 sm:p-8">
            {children}
          </div>
          <p className="mt-5 text-center text-xs text-slate-600 dark:text-muted-foreground">
            Your notes, quizzes and schedule stay private to your account.
          </p>
        </div>
      </main>
    </div>
  );
}

/** Official-style multicolor Google "G" for the sign-in button. */
export function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.58v2.97h3.88c2.27-2.09 3.57-5.16 3.57-8.74z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-2.97c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.96H1.28v3.07A11.99 11.99 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.31A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.58.38-2.31V6.62H1.28a12 12 0 0 0 0 10.76l4.01-3.07z" />
      <path fill="#EA4335" d="M12 4.73c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.28 6.62l4.01 3.07C6.23 6.84 8.88 4.73 12 4.73z" />
    </svg>
  );
}
