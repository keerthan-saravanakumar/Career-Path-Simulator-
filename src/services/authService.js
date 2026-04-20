import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile 
} from 'firebase/auth';
import { auth } from './firebase';

export const signup = async (email, password, displayName) => {
  if (!auth) throw new Error("Firebase Auth not initialized.");
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(userCredential.user, { displayName });
  return userCredential.user;
};

export const login = async (email, password) => {
  if (!auth) throw new Error("Firebase Auth not initialized.");
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const logout = async () => {
  if (!auth) throw new Error("Firebase Auth not initialized.");
  return signOut(auth);
};
