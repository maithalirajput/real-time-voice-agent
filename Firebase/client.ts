// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBwDldJM2xC1wfL1PtcbcRc333yl-9nM6o",
    authDomain: "prepwise-a316d.firebaseapp.com",
    projectId: "prepwise-a316d",
    storageBucket: "prepwise-a316d.firebasestorage.app",
    messagingSenderId: "215496084828",
    appId: "1:215496084828:web:e5145b6c23a3b2aefd8599",
    measurementId: "G-CVN59C6XJR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app)
export const db = getFirestore(app);

export const getAnalyticsInstance = async () => {
    if (typeof window !== "undefined") {
        const { getAnalytics } = await import("firebase/analytics");
        return getAnalytics(app);
    }
};