import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxQliXm59BRg9zsVpK5qthB0nowqU0GEg",
  authDomain: "lancamentomanual-6cac4.firebaseapp.com",
  projectId: "lancamentomanual-6cac4",
  storageBucket: "lancamentomanual-6cac4.appspot.com",
  messagingSenderId: "710102934933",
  appId: "1:710102934933:web:a5dc954d01d40518a5c29c",
  measurementId: "G-MLLXPXR7EC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export async function registerUser(matricula, nome, senha) {
  try {
    const emailFake = matricula + "@movebuss.com";
    const userCred = await createUserWithEmailAndPassword(auth, emailFake, senha);
    await setDoc(doc(db, "users", userCred.user.uid), {
      matricula, nome, admin: ["4144","70029","6266"].includes(matricula)
    });
    alert("Usuário registrado com sucesso!");
    window.location.href = "index.html";
  } catch (error) {
    alert("Erro no registro: " + error.message);
  }
}

export async function loginUser(matricula, senha) {
  try {
    const emailFake = matricula + "@movebuss.com";
    await signInWithEmailAndPassword(auth, emailFake, senha);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erro no login: " + error.message);
  }
}

export async function logoutUser() {
  await signOut(auth);
  window.location.href = "index.html";
}

export function checkAuth() {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "index.html";
    }
  });
}
