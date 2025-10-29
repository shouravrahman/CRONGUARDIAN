'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  // CRITICAL: Call signInAnonymously directly. Do NOT use 'await signInAnonymously(...)'.
  signInAnonymously(authInstance).catch((error) => {
    console.error('Anonymous sign-in error:', error);
    toast({
      variant: 'destructive',
      title: 'Authentication Failed',
      description: 'Could not sign in anonymously. Please try again.',
    });
  });
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): Promise<void> {
  // CRITICAL: Call createUserWithEmailAndPassword directly. Do NOT use 'await createUserWithEmailAndPassword(...)'.
  return createUserWithEmailAndPassword(authInstance, email, password).then(() => {}).catch((error) => {
    console.error('Sign-up error:', error.code);
    let description = 'Could not create account. Please try again.';
    if (error.code === 'auth/email-already-in-use') {
      description = 'This email is already in use. Please sign in instead.';
    }
    toast({
      variant: 'destructive',
      title: 'Sign-up Failed',
      description,
    });
    throw error;
  });
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<void> {
  // CRITICAL: Call signInWithEmailAndPassword directly. Do NOT use 'await signInWithEmailAndPassword(...)'.
  return signInWithEmailAndPassword(authInstance, email, password).then(() => {}).catch((error) => {
    console.error('Sign-in error:', error.code);
    let description = 'An error occurred during sign-in. Please try again.';
    if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      description = 'Invalid credentials. Please check your email and password.';
    }
    toast({
      variant: 'destructive',
      title: 'Sign-in Failed',
      description,
    });
    throw error;
  });
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}
