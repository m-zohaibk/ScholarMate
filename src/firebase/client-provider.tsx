'use client';

import React, { useEffect, useMemo, type ReactNode } from 'react';
import { browserLocalPersistence, setPersistence, signInAnonymously } from 'firebase/auth';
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
    let cancelled = false;
    (async () => {
      const auth = firebaseServices.auth;
      // Keep the signed-in account in browser storage so a reload or a
      // later visit stays logged in.
      await setPersistence(auth, browserLocalPersistence).catch(() => {});
      // Wait until Firebase has restored any saved session before
      // deciding nobody is signed in. Checking currentUser immediately
      // on mount reads null while the saved session is still loading,
      // and the anonymous sign-in below then replaced the real account,
      // which logged the user out on every reload.
      await auth.authStateReady();
      if (cancelled || auth.currentUser) return;
      // Never create an anonymous session on the auth pages. An anonymous
      // user there looks like a signed-in account with no email and no
      // profile, which used to replace the Google/email choice buttons
      // with a blank "One last step" card.
      if (pathname === '/login' || pathname === '/register') return;
      signInAnonymously(auth).catch((error: unknown) => {
        console.warn('[Firebase] Anonymous sign-in unavailable; using local persistence.', error);
      });
    })();
    return () => {
      cancelled = true;
    };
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