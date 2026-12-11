'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { clearPendingRole, describeAuthError, ensureUserProfile, portalPathForRole, saveUserProfile, stashPendingRole, type UserRole } from '@/lib/auth-profile';
import { RolePicker } from '@/components/RolePicker';
import { AuthLayout } from '@/components/AuthLayout';
import { AuthChoiceButtons, BackToAuthOptions } from '@/components/AuthChoiceButtons';

function RegisterForm() {
  const { auth, firestore } = useFirebase();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(searchParams.get('role') === 'teacher' ? 'teacher' : 'student');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // First screen is the choice of sign up method, no form. Clicking
  // Continue with email swaps to the email form step.
  const [step, setStep] = useState<'choice' | 'email'>('choice');

  // Remember the picked role for the whole tab session, so whichever
  // sign-in path completes the account (Google popup, or finishing via
  // the login page) applies this exact choice to the profile.
  useEffect(() => {
    stashPendingRole(role);
  }, [role]);

  const finishSignUp = async (uid: string, accountName: string, accountEmail: string, chosenRole: UserRole) => {
    await saveUserProfile(firestore, {
      id: uid,
      name: accountName,
      email: accountEmail,
      role: chosenRole,
      createdAt: new Date().toISOString(),
    });
    clearPendingRole();
    router.push(portalPathForRole(chosenRole));
  };

  const handleEmailSignUp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!auth || busy) return;
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await finishSignUp(credential.user.uid, name.trim(), email.trim(), role);
    } catch (signUpError) {
      setError(describeAuthError(signUpError));
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    if (!auth || busy) return;
    setBusy(true);
    setError('');
    try {
      const credential = await signInWithPopup(auth, new GoogleAuthProvider());
      // Creates the profile with the role picked above when this Google
      // account is new; returns the saved profile untouched when it is not.
      const profile = await ensureUserProfile(firestore, credential.user, role);
      router.push(portalPathForRole(profile?.role ?? role));
    } catch (googleError) {
      setError(describeAuthError(googleError));
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      {step === 'choice' ? (
        <div className="space-y-5">
          <div>
            <h1 className="font-headline text-[26px] font-bold leading-tight tracking-tight text-[#0a1a38] dark:text-foreground">Create your account</h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-muted-foreground">Your notes, quizzes, scores, and study plan stay saved under your account.</p>
          </div>

          <div className="space-y-2">
            <Label>I am registering as a</Label>
            <RolePicker value={role} onChange={setRole} />
          </div>

          {error && <p className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-sm font-medium text-red-600">{error}</p>}

          <AuthChoiceButtons onGoogle={() => void handleGoogle()} onEmail={() => { setError(''); setStep('email'); }} busy={busy} />

          <p className="text-center text-sm text-slate-500 dark:text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <BackToAuthOptions onBack={() => { setError(''); setStep('choice'); }} label="All sign up options" />
          <div>
            <h1 className="font-headline text-[26px] font-bold leading-tight tracking-tight text-[#0a1a38] dark:text-foreground">Create account with email</h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-muted-foreground">Registering as a {role}. You can change that on the previous screen.</p>
          </div>

          <form className="space-y-4" onSubmit={handleEmailSignUp}>
            <div className="space-y-1.5">
              <Label htmlFor="register-name">Full name</Label>
              <Input id="register-name" className="h-11 rounded-2xl" placeholder="e.g. Muhammad Zohaib" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" autoFocus />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="register-email">Email</Label>
              <Input id="register-email" type="email" className="h-11 rounded-2xl" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="register-password">Password</Label>
              <Input id="register-password" type="password" className="h-11 rounded-2xl" placeholder="At least 6 characters" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" />
            </div>

            {error && <p className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-sm font-medium text-red-600">{error}</p>}

            <Button type="submit" className="btn-brand h-12 w-full rounded-2xl text-base font-semibold text-white" disabled={busy}>
              {busy ? <><Loader2 className="mr-2 size-5 animate-spin" /> Creating account...</> : `Create ${role} account`}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      )}
    </AuthLayout>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
