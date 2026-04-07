import { auth, provider } from "../lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Login() {

  const login = async () => {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    await setDoc(doc(db, "users", user.uid), {
      nome: user.displayName,
      email: user.email,
      pontos: 0,
      pago: false
    });

    window.location.href = "/dashboard";
  };

  return (
    <div style={{padding:20}}>
      <h1>Login</h1>
      <button onClick={login}>Entrar com Google</button>
    </div>
  );
}