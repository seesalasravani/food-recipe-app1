// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [tableNumber, setTableNumber] = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Sign up ─────────────────────────────────────────────────
  const signup = async (email, password, displayName) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName });
    // Save user doc in Firestore
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      email,
      displayName,
      createdAt: new Date().toISOString(),
    });
    return cred;
  };

  // ── Login ────────────────────────────────────────────────────
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // ── Logout ───────────────────────────────────────────────────
  const logout = () => {
    setTableNumber(null);
    return signOut(auth);
  };

  // ── Save selected table in Firestore ─────────────────────────
  const selectTable = async (table) => {
    setTableNumber(table);
    if (currentUser) {
      await setDoc(
        doc(db, "users", currentUser.uid),
        { tableNumber: table },
        { merge: true }
      );
    }
  };

  // ── Watch auth state ─────────────────────────────────────────
  useEffect(() => {
    let isMounted = true;
    const timeoutId = setTimeout(() => {
      if (isMounted) {
        console.warn("Auth loading timeout - showing content anyway");
        setLoading(false);
      }
    }, 5000); // 5 second timeout

    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!isMounted) return;
      try {
        setCurrentUser(user);
        if (user) {
          const snap = await getDoc(doc(db, "users", user.uid));
          if (isMounted && snap.exists() && snap.data().tableNumber) {
            setTableNumber(snap.data().tableNumber);
          }
        }
      } catch (err) {
        console.error("Auth error:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    });
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      unsub();
    };
  }, []);

  const value = {
    currentUser,
    tableNumber,
    signup,
    login,
    logout,
    selectTable,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#f5f5f5',
          fontSize: '18px',
          color: '#666'
        }}>
          <div>Loading...</div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
