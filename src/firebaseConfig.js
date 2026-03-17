// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCQBhsoHI0hHYdFeeQ0nN9BlUtwia_dnfY",
  authDomain: "auth-demo-ea981.firebaseapp.com",
  projectId: "auth-demo-ea981",
  storageBucket: "auth-demo-ea981.appspot.com",
  messagingSenderId: "364999019221",
  appId: "1:364999019221:web:3dfcb0ebecb73c7cf2705c",
  measurementId: "G-4DHCXGDT0H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth
export const auth = getAuth(app);
