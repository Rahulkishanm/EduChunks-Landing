import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase hosting, you'll need to replace these with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyDyLelTqc4bJ7d-9cPqragcxUUOowX5L60",
  authDomain: "educhunks-8e59b.firebaseapp.com",
  projectId: "educhunks-8e59b",
  storageBucket: "educhunks-8e59b.firebasestorage.app",
  messagingSenderId: "1041796097801",
  appId: "1:1041796097801:web:7bc3801e555f18120495d8",
  measurementId: "G-GYWF28Z709"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Function to add email to waitlist
export const addToWaitlist = async (email: string) => {
  try {
    const docRef = await addDoc(collection(db, 'waitlist'), {
      email: email,
      timestamp: serverTimestamp(),
      createdAt: new Date().toISOString()
    });
    console.log('Document written with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding document: ', error);
    return { success: false, error: error };
  }
};
