import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider, db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function signup(email, password, fullName) {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile with display name
    await updateProfile(res.user, {
      displayName: fullName
    });
    
    // Save user data to Firestore
    await setDoc(doc(db, 'users', res.user.uid), {
      uid: res.user.uid,
      email: res.user.email,
      name: fullName,
      photoURL: res.user.photoURL || null
    });
    
    return res;
  }

  async function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function googleSignIn() {
    const res = await signInWithPopup(auth, googleProvider);
    
    // Save user data to Firestore if it doesn't exist
    const userDoc = doc(db, 'users', res.user.uid);
    const userData = {
      uid: res.user.uid,
      email: res.user.email,
      name: res.user.displayName,
      photoURL: res.user.photoURL
    };
    
    await setDoc(userDoc, userData, { merge: true });
    
    return res;
  }

  function logout() {
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    googleSignIn,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}