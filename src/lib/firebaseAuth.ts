import { auth } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  updateProfile,
  User as FirebaseUser,
  onAuthStateChanged
} from 'firebase/auth';
import type { User } from '../types/auth';

// Initialize Firebase Authentication listeners
export const initAuthListener = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, (firebaseUser) => {
    if (firebaseUser) {
      const user: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email ?? '',
        displayName: firebaseUser.displayName ?? '',
        photoURL: firebaseUser.photoURL ?? null,
        emailVerified: firebaseUser.emailVerified,
      };
      callback(user);
    } else {
      callback(null);
    }
  });
};

// Email/password sign up
export const signUpWithEmail = async (
  email: string, 
  password: string, 
  displayName: string
): Promise<{ success: boolean; error?: string; user?: User }> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    
    const user: User = {
      id: userCredential.user.uid,
      email: userCredential.user.email ?? '',
      displayName: userCredential.user.displayName ?? '',
      photoURL: userCredential.user.photoURL ?? null,
      emailVerified: userCredential.user.emailVerified,
    };
    
    return { success: true, user };
  } catch (error: any) {
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Email/password sign in
export const signInWithEmail = async (
  email: string, 
  password: string
): Promise<{ success: boolean; error?: string; user?: User }> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    const user: User = {
      id: userCredential.user.uid,
      email: userCredential.user.email ?? '',
      displayName: userCredential.user.displayName ?? '',
      photoURL: userCredential.user.photoURL ?? null,
      emailVerified: userCredential.user.emailVerified,
    };
    
    return { success: true, user };
  } catch (error: any) {
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Sign out
export const signOutUser = async (): Promise<{ success: boolean; error?: string }> => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    return { 
      success: false, 
      error: error.message 
    };
  }
};