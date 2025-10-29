/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebaseClient";
import { useNavigate } from "react-router-dom";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // unified state (student or mentor)
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      const mentor = JSON.parse(localStorage.getItem("mentorData") || "null");

      if (firebaseUser) {
        localStorage.removeItem("mentorData");
        setUser({ type: "student", data: firebaseUser });
      } else if (mentor) {
        setUser({ type: "mentor", data: mentor });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  async function logout() {
    try {
      await signOut(auth).catch(() => {});
    } catch (err) {
      console.log("Sign-out skipped, not student.");
      console.log(err)
    }
    localStorage.removeItem("mentorData");
    setUser(null);
    navigate("/");
  }


  return (
    <UserContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);