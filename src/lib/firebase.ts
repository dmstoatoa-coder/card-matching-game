import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

import firebaseConfig from "../../firebase-applet-config.json";

// Check if project is properly configured
const isConfigured = firebaseConfig && firebaseConfig.projectId && firebaseConfig.projectId !== "";

const app = getApps().length === 0 
  ? initializeApp(isConfigured ? firebaseConfig : {
      apiKey: "mock",
      authDomain: "mock",
      projectId: "mock",
      storageBucket: "mock",
      messagingSenderId: "mock",
      appId: "mock"
    }) 
  : getApps()[0];

export const db = getFirestore(app, isConfigured ? firebaseConfig.firestoreDatabaseId : undefined);

