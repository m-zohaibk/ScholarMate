'use client';

import { ArrowLeft, ChevronRight, Loader2, Mail } from 'lucide-react';
import { GoogleGlyph } from '@/components/AuthLayout';

/**
 * First auth screen: no form, just the two ways in. Google starts the
 * popup directly; email swaps the card to the email form step.
 */
export function AuthChoiceButtons({
  onGoogle,
  onEmail,
  busy,
}: {
  onGoogle: () => void;
  onEmail: () => void;
  busy: boolean;
}) {
  const row =
    'flex h-14 w-full items-center gap-3.5 rounded-2xl border border-slate-300 bg-white px-4 text-left font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md disabled:opacity-60 dark:border-border dark:bg-card dark:text-foreground';
  return (
    <div className="space-y-3">
      <button type="button" className={row} disabled={busy} onClick={onGoogle}>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-slate-200 dark:ring-border">
          {busy ? <Loader2 className="size-5 animate-spin text-primary" /> : <GoogleGlyph className="size-5" />}
        </span>
        <span className="flex-1">Continue with Google</span>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
      </button>
      <button type="button" className={row} disabled={busy} onClick={onEmail}>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
          <Mail className="size-5" />
        </span>
        <span className="flex-1">Continue with email</span>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
      </button>
    </div>
  );
}

export function BackToAuthOptions({ onBack, label = 'All sign in options' }: { onBack: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" /> {label}
    </button>
  );
}
