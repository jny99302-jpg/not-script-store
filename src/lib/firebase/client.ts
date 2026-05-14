"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export function getFirebaseApp() {
  if (getApps().length) return getApp();

  return initializeApp({
    apiKey: "AIzaSyBx_vPdacXiQ1RCCmtL80Kh5TeusFAMkMQ",
    authDomain: "not-script.firebaseapp.com",
    projectId: "not-script",
    storageBucket: "not-script.firebasestorage.app",
    messagingSenderId: "36979061832",
    appId: "1:36979061832:web:fef982149c25376e76547d",
  });
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

export function getFirebaseDb() {
  return getFirestore(getFirebaseApp());
}

export function getFirebaseStorage() {
  return getStorage(getFirebaseApp());
}