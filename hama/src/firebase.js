import firebase from "firebase";
import "firebase/auth";
import "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDbs7_C9VXo_CvFy3Qg8Opq7j-OIJViNhw",
  authDomain: "hamaturizm.firebaseapp.com",
  databaseURL: "https://hamaturizm.firebaseio.com",
  projectId: "hamaturizm",
  storageBucket: "hamaturizm.appspot.com",
  messagingSenderId: "972652785450",
  appId: "1:972652785450:web:d1022b89ff8806fc573853",
  measurementId: "G-6TY331XG4Z"
};
  const firebaseApp = firebase.initializeApp(firebaseConfig);
  const db = firebaseApp.firestore();
 /*  firebase.initializeApp(firebaseConfig);
 export const auth = firebase.auth();
  export const firestore = firebase.firestore();*/
  
  export default db;