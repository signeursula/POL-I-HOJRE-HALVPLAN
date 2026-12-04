// ---------------------------------------------------------------
// FIREBASE – fælles opsætning for hele sitet
//   Konfigurationen her er ikke hemmelig: den fortæller kun hvilket
//   Firebase-projekt sitet taler med. Sikkerheden ligger i
//   Firestore-reglerne i Firebase-konsollen.
// ---------------------------------------------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBDaGh8yHLpkigqUwPuPDLKlmfEuDIyqTI",
  authDomain: "polihojrehalvplan.firebaseapp.com",
  projectId: "polihojrehalvplan",
  storageBucket: "polihojrehalvplan.firebasestorage.app",
  messagingSenderId: "441088354648",
  appId: "1:441088354648:web:8910cf8cef7a67fa6e1d2d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
