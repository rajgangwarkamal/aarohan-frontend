import { auth, provider } from "../lib/firebaseClient";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  async function login() {
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-brand1)] text-white text-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to AAROHAN</h1>
      <p className="text-white/70 mb-6 max-w-md">
        Sign in with your school Google account to start innovating.
      </p>
      <button onClick={login} className="btn">Sign in with Google</button>
    </div>
  );
}
