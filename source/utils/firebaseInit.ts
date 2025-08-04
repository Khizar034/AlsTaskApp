import { initializeApp, getApps } from '@react-native-firebase/app';

let firebaseInitPromise: Promise<void> | null = null;

export const ensureFirebaseInitialized = (): Promise<void> => {
  if (!firebaseInitPromise) {
    firebaseInitPromise = new Promise((resolve) => {
      if (!getApps().length) {
        initializeApp();
      }
      resolve();
    });
  }
  return firebaseInitPromise;
};
