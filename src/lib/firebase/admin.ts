import * as admin from 'firebase-admin';

// Initialize Firebase Admin only on the server
if (typeof window === 'undefined') {
  if (!admin.apps.length) {
    try {
      const serviceAccountStr = process.env.FIREBASE_SERVICE_ACCOUNT;
      if (serviceAccountStr) {
        try {
          const serviceAccount = JSON.parse(serviceAccountStr);
          admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
          });
          console.log('Firebase Admin initialized successfully with service account.');
        } catch (parseError) {
          console.error('Failed to parse FIREBASE_SERVICE_ACCOUNT JSON:', parseError);
          // Fallback to default if parsing fails, though it will likely cause permission errors
          admin.initializeApp({
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
          });
        }
      } else {
        console.warn('FIREBASE_SERVICE_ACCOUNT is not set. Falling back to default credentials.');
        // Fallback for environments where service account might be injected differently
        admin.initializeApp({
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        });
      }
    } catch (error) {
      console.error('Firebase admin initialization error', error);
    }
  }
}

const adminAuth = typeof window === 'undefined' ? admin.auth() : null;
const adminDb = typeof window === 'undefined' ? admin.firestore() : null;
const adminStorage = typeof window === 'undefined' ? admin.storage() : null;

export { adminAuth, adminDb, adminStorage };
