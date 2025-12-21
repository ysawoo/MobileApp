import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC-jF_c-CLVJ05n5W35mSI1J4aDQApprGM",
  authDomain: "mobileapp-6d34b.firebaseapp.com",
  projectId: "mobileapp-6d34b",
  storageBucket: "mobileapp-6d34b.firebasestorage.app",
  messagingSenderId: "15340447912",
  appId: "1:15340447912:web:ad5cebb630e9aeb3ceba9d",
  measurementId: "G-B653DXLF89"
};

const app = initializeApp(firebaseConfig);

// Inicializamos la autenticación con persistencia de AsyncStorage
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };

