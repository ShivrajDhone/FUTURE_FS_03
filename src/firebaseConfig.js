import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = { /*...your project config...*/ };
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);