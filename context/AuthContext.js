import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, updateProfile } from "firebase/auth";
import { firebaseConfig } from "../firebase/config";
import { createContext, useContext, useEffect, useState, useCallback } from "react";


import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth } from "../firebase/auth";
import { db } from "../firebase/firestore";

const AuthContext = createContext(null);

export function AuthProvider({ children }){
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null)
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser){
                try {
                    const snap = await getDoc(doc(db, "users", firebaseUser.uid));
                    setProfile(snap.exists() ? snap.data() : null);
                } catch (err) {
                    console.log("Error loading user profile:", err);
                    setProfile(null);
                }

            } else {
                setProfile(null);
            }

            setInitializing(false);
        });

        return unsubscribe;
    }, []);

    const signIn = useCallback((email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }, []);

    const signUp = useCallback(async (email, password, name, role = "reporter") => {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name });

        const userProfile = {
            name, email, role, createdAt: serverTimestamp(),
        };

        await setDoc(doc(db, "users", credential.user.uid), userProfile);
        setProfile(userProfile);
        return credential.user;
    }, []);

    const createStaffAccount = useCallback(async (email, password, name, role) => {
        const secondaryApp = initializeApp(firebaseConfig, `staff-${Date.now()}`);
        const secondaryAuth = getAuth(secondaryApp);

        try {
            const credential = await createUserWithEmailAndPassword(secondaryAuth, email, password);
            await updateProfile(credential.user, { displayName: name });

            await setDoc(doc(db, "users", credential.user.uid), {
                name, email, role, createdAt: serverTimestamp(),
            });

            await firebaseSignOut(secondaryAuth);
            return credential.user;
        } finally {
            await deleteApp(secondaryApp);
        }
    }, []);

    const signOut = useCallback(() => {
        return firebaseSignOut(auth);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user, profile, role: profile?.role ?? null, signIn, signUp, signOut, createStaffAccount, initializing,

            }}
        >
            {children}
        </AuthContext.Provider>
    );

}

export function useAuth() {
    const value = useContext(AuthContext);
    if (!value) throw new Error("useAuth must be used inside an AuthProvider");
    return value;
}

export function authErrorMessage(code){
    switch (code) {
        case "auth/invalid-credential":
            return "Incorrect email or password.";
        case "auth/email-already-in-use":
            return "An account already exists for this email.";
        case "auth/weak-password":
            return "Use at least 6 characters.";
        case "auth/invalid-email":
            return "Enter a valid email address.";
        case "auth/network-request-failed":
            return "Check your connection and try again.";
        case "auth/too-many-requests":
            return "Too many attempts. Please wait and try again.";
        default:
            return "Something went wrong. Please try again.";
    }
}