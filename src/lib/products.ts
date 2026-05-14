"use client";

import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";

export type Product = {
  id: string;
  title: string;
  description?: string;
  priceSar: number;
  imageUrl?: string;
  active: boolean;
  createdAt?: number;
};

export async function listProducts(): Promise<Product[]> {
  const firebaseDb = getFirebaseDb();
  const q = query(collection(firebaseDb, "products"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, "id">) }));
}

export async function getProduct(productId: string): Promise<Product | null> {
  const firebaseDb = getFirebaseDb();
  const ref = doc(firebaseDb, "products", productId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<Product, "id">) };
}
