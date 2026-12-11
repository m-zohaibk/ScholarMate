'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/**
 * Speed: the landing page is public marketing content and needs no
 * Firebase at all, so the Firebase SDK (auth + firestore, ~87 kB) and the
 * anonymous sign-in round trip are kept off it entirely. Every other route
 * loads the provider on demand. The loading fallback is a plain branded
 * screen, never the children, because portal and auth pages read Firebase
 * context as soon as they render.
 */
const FirebaseClientProvider = dynamic(
  () => import('@/firebase/client-provider').then((m) => m.FirebaseClientProvider),
  {
    ssr: false,
    loading: () => (
      <div className="grid min-h-screen place-items-center bg-background" role="status" aria-label="Loading ScholarMate">
        <div className="flex flex-col items-center gap-4">
          <span className="grid size-12 animate-pulse place-items-center rounded-2xl bg-primary font-headline text-lg font-bold text-white">S</span>
          <span className="text-sm font-medium text-muted-foreground">Loading ScholarMate</span>
        </div>
      </div>
    ),
  }
);

const Toaster = dynamic(() => import('@/components/ui/toaster').then((m) => m.Toaster), { ssr: false });

export function ConditionalFirebase({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/') {
    return <>{children}</>;
  }
  return (
    <FirebaseClientProvider>
      {children}
      <Toaster />
    </FirebaseClientProvider>
  );
}
