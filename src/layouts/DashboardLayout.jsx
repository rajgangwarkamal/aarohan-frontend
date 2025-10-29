import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

export default function DashboardLayout({ children }) {
  const [active, setActive] = useState("overview");
  const location = useLocation();

  // ✅ Auto-detect active tab from URL path or query
  useEffect(() => {
    if (location.pathname.includes("ai")) setActive("ai");
    else if (location.search.includes("vault")) setActive("vault");
    else if (location.search.includes("profile")) setActive("profile");
    else setActive("overview");
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen bg-[var(--color-brand1)] text-white flex flex-col">
      <Header />

      <div className="flex flex-1 min-h-[calc(100vh-80px)]">
  <Sidebar active={active} setActive={setActive} />
  <main className="flex-1 px-4 py-6 overflow-y-auto h-full">
    {children}
  </main>
</div>

      <Footer />
    </div>
  );
}
