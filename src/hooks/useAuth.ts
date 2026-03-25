'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase/client';
import {
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { useAuthStore } from '@/store/authStore';
import { UserDocument } from '@/types';

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const { user, userDoc, role, credits, setUser, setCredits } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // 1. Check and create user document
          const userRef = doc(db, 'users', firebaseUser.uid);
          let docSnap = await getDoc(userRef);

          if (!docSnap.exists()) {
            const newUserDoc = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'User',
              email: firebaseUser.email || '',
              photoURL: firebaseUser.photoURL || '',
              role: 'free',
              streak: 0,
              lastActive: serverTimestamp(),
              createdAt: serverTimestamp(),
            };
            await setDoc(userRef, newUserDoc);
            docSnap = await getDoc(userRef);
          } else {
            // Update last active
            await setDoc(userRef, { lastActive: serverTimestamp() }, { merge: true });
          }

          const userData = docSnap.data() as UserDocument;
          setUser(firebaseUser, userData);

          // 2. Create session cookie via API
          // ABSOLUTE RULE: Credit operations must happen server-side.
          // The API route will securely initialize creditWallets/{uid} using Admin SDK
          // to comply with the strict rule: "Never write to creditWallets from client"
          const idToken = await firebaseUser.getIdToken();
          await fetch('/api/auth/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken }),
          });

          // 3. Listen to credit wallet
          const walletRef = doc(db, 'creditWallets', firebaseUser.uid);
          const unsubscribeWallet = onSnapshot(walletRef, (walletSnap) => {
            if (walletSnap.exists()) {
              setCredits(walletSnap.data().balance || 0);
            }
          });

          setLoading(false);
          return () => unsubscribeWallet();
        } catch (error) {
          console.error("Error in auth state change:", error);
          setLoading(false);
        }
      } else {
        setUser(null, null);
        setCredits(0);
        await fetch('/api/auth/session', { method: 'DELETE' });
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [setUser, setCredits]);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInWithEmail = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    const userRef = doc(db, 'users', firebaseUser.uid);
    await setDoc(userRef, {
      uid: firebaseUser.uid,
      name,
      email,
      photoURL: '',
      role: 'free',
      streak: 0,
      lastActive: serverTimestamp(),
      createdAt: serverTimestamp(),
    });
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  const sendPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  return {
    user,
    userDoc,
    loading,
    role,
    credits,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    sendPasswordReset,
  };
}
