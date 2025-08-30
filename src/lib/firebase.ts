
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "homefit-udc31",
  "appId": "1:299608137634:web:4684025815e37a503b1cfb",
  "storageBucket": "homefit-udc31.firebasestorage.app",
  "apiKey": "AIzaSyAeHvyehbRrApvIkd5tPmqg10iTphkY-Ss",
  "authDomain": "homefit-udc31.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "299608137634"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
