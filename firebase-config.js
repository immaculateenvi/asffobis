// ===== firebase-config.js =====
// CREATE THIS FILE LOCALLY - DO NOT UPLOAD TO GITHUB!

const firebaseConfig = {
    apiKey: "AIzaSyB_wmql7oR8s-C3q3maVw8BHkgq3G6Hp3g",
    authDomain: "asf-fobis-85c81.firebaseapp.com",
    projectId: "asf-fobis-85c81",
    storageBucket: "asf-fobis-85c81.firebasestorage.app",
    messagingSenderId: "416238996326",
    appId: "1:416238996326:web:1e568f691f4da3db3916a7"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();