import { useEffect, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase.js';

export function useAuth(setError) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    }, (error) => {
      console.error('Firebase authentication failed:', error);
      setError('Не успяхме да проверим входа. Презареди страницата и опитай отново.');
      setLoading(false);
    });
  }, [setError]);

  async function handleSignIn() {
    setBusy(true);
    setError('');
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      console.error('Google sign-in failed:', error);
      setError('Входът с Google не беше успешен. Провери настройките на Firebase и опитай отново.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut(onSuccess) {
    setBusy(true);
    setError('');
    try {
      await signOut(auth);
      onSuccess();
    } catch (error) {
      console.error('Sign-out failed:', error);
      setError('Изходът не беше успешен. Опитай отново.');
    } finally {
      setBusy(false);
    }
  }

  return { user, loading, busy, signIn: handleSignIn, signOut: handleSignOut };
}
