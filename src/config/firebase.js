
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your actual Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB_u227RfBitRCwNf7nM_RB8LzPZwXIc-8",
    authDomain: "verdiq-a26bb.firebaseapp.com",
    projectId: "verdiq-a26bb",
    storageBucket: "verdiq-a26bb.firebasestorage.app",
    messagingSenderId: "254314642616",
    appId: "1:254314642616:web:1b9c35ac549b886323884d",
    measurementId: "G-986PH4LM20"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
