"use client";

import { useEffect, useMemo, useState } from "react";
import { User, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { siteConfig } from "@/config/site";

export function useAuthUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const firebaseAuth = getFirebaseAuth();
    const unsub = onAuthStateChanged(firebaseAuth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const api = useMemo(
    () => ({
      user,
      loading,
      signIn: (email: string, password: string) => signInWithEmailAndPassword(getFirebaseAuth(), email, password),
      signOut: () => signOut(getFirebaseAuth()),
      isAdmin:
        !!user?.email &&
        siteConfig.admin.emails.map((e) => e.trim().toLowerCase()).includes(user.email.toLowerCase()),
    }),
    [user, loading],
  );

  return api;
}
