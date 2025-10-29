import { useState } from "react";
import { db } from "../lib/firebaseClient";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { getAuth, signOut } from "firebase/auth";

export default function MentorLogin() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useUser();

  async function handleLogin(e) {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    // fetch mentor codes from Firestore
    const snap = await getDocs(collection(db, "mentorCodes"));
    let isValid = false;
    let matchedMentor = null;

    snap.forEach((doc) => {
      const data = doc.data();

      // ✅ match both name and code (case-insensitive)
      if (
        data.code?.trim().toLowerCase() === code.trim().toLowerCase() &&
        data.name?.trim().toLowerCase() === name.trim().toLowerCase()
      ) {
        isValid = true;
        matchedMentor = data;
      }
    });

    if (!isValid) {
      setError("Invalid mentor name or code ❌");
      setLoading(false);
      return;
    }

    // ✅ Logout from any Firebase user session
    try {
      await signOut(getAuth());
    } catch (err) {
      console.log("SignOut ignored:", err);
    }

    // ✅ Local mentor session
    const mentor = {
      name: matchedMentor.name.trim(),
      code: matchedMentor.code.trim(),
      role: "mentor",
    };

    localStorage.setItem("mentorData", JSON.stringify(mentor));
    setUser({ type: "mentor", data: mentor });

    navigate("/dashboard");
  } catch (err) {
    console.error("Login error:", err);
    setError("Something went wrong. Try again later.");
  } finally {
    setLoading(false);
  }
}


  return (
    <div className="min-h-screen bg-[var(--color-brand1)] text-white flex items-center justify-center p-6">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 p-8 rounded-2xl max-w-md w-full shadow-lg border border-white/10 glass"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-[var(--color-brand2)]">
          Mentor Login
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-white/10 text-white p-3 rounded-lg mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Enter mentor code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full bg-white/10 text-white p-3 rounded-lg mb-4 outline-none"
        />

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn w-full mt-3"
        >
          {loading ? "Verifying..." : "Login as Mentor"}
        </button>

        <p className="text-center text-white/60 text-sm mt-4">
          For students, use{" "}
          <a href="/login" className="text-[var(--color-brand2)] underline">
            Student Login
          </a>
        </p>
      </form>
    </div>
  );
}
