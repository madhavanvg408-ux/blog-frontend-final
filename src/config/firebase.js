import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD5xe2U2hE3D_HnuJFTy-loqbkRFanUMqk",
  authDomain: "blog-app-gvgfinal.firebaseapp.com",
  projectId: "blog-app-gvgfinal",
  storageBucket: "blog-app-gvgfinal.firebasestorage.app",
  messagingSenderId: "337638360654",
  appId: "1:337638360654:web:070297ab911c2c21c6651f",
  measurementId: "G-ZPHTJKK98R"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
