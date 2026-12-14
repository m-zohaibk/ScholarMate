'use client';

import React, { useEffect, useMemo, type ReactNode } from 'react';
import { signInAnonymously } from 'firebase/auth';
import { usePathname } from 'next/navigation';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const pathname = usePathname();
  const firebaseServices = useMemo(() => {
    // Initialize Firebase on the client side, once per component mount.
    return initializeFirebase();
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    // Never create an anonymous session on the auth pages. An anonymous
    // user there looks like a signed-in account with no email and no
    // profile, which used to replace the Google/email choice buttons with
    // a blank "One last step" card.
    if (pathname === '/login' || pathname === '/register') return;
    if (firebaseServices.auth.currentUser) return;
    signInAnonymously(firebaseServices.auth).catch((error: unknown) => {
      console.warn('[Firebase] Anonymous sign-in unavailable; using local persistence.', error);
    });
  }, [firebaseServices.auth, pathname]);

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}