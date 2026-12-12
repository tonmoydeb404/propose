import { getApp, getApps, initializeApp } from "firebase/app";
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  type Auth,
} from "firebase/auth";
import {
  connectFirestoreEmulator,
  getFirestore,
  type Firestore,
} from "firebase/firestore";

// NEXT_PUBLIC_FIREBASE_EMULATORS=1 → talk to `firebase emulators:start` on localhost instead
export const usingEmulators =
  process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "1";
const authEmulator =
  process.env.NEXT_PUBLIC_AUTH_EMULATOR_HOST ?? "127.0.0.1:9199";
export const firestoreEmulator =
  process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST ?? "127.0.0.1:8180";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// only initialize when real keys are present, so the rest of the app (static flow) still
// works before NEXT_PUBLIC_FIREBASE_* env vars are configured
const isConfigured = Boolean(firebaseConfig.apiKey);

const firebaseApp = isConfigured
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

export const auth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;
export const db: Firestore | null = firebaseApp
  ? getFirestore(firebaseApp)
  : null;

// guard against hot reload connecting twice
const globalFlag = globalThis as { __proposeEmulators?: boolean };
if (usingEmulators && auth && db && !globalFlag.__proposeEmulators) {
  globalFlag.__proposeEmulators = true;
  connectAuthEmulator(auth, `http://${authEmulator}`, {
    disableWarnings: true,
  });
  const [host, port] = firestoreEmulator.split(":");
  connectFirestoreEmulator(db, host, Number(port));
}
export const googleAuthProvider = new GoogleAuthProvider();
