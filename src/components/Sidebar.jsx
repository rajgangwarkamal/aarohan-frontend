import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function Sidebar({ active, setActive }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { id: "overview", name: "Overview", icon: "🏠", route: "/dashboard" },
    { id: "vault", name: "Idea Vault", icon: "💡", route: "/dashboard?vault=true" },
    { id: "profile", name: "Profile", icon: "👤", route: "/dashboard?profile=true" },
    { id: "ai", name: "AI Mentor", icon: "🤖", route: "/ai" },
  ];

  // ✅ Sync active tab with route
  useEffect(() => {
    if (location.pathname.includes("ai")) setActive("ai");
    else if (location.search.includes("vault")) setActive("vault");
    else if (location.search.includes("profile")) setActive("profile");
    else setActive("overview");
  }, [location.pathname, location.search]);

  const handleClick = (item) => {
    setActive(item.id);
    navigate(item.route);
  };

  return (
    <aside className="w-full md:w-64 bg-white/5 border-r border-white/10 backdrop-blur-md">
      <nav className="flex md:flex-col gap-2 p-3 overflow-x-auto md:overflow-visible">
        {menu.map((m) => (
          <button
            key={m.id}
            onClick={() => handleClick(m)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition ${
              active === m.id
                ? "bg-[linear-gradient(90deg,var(--color-brand3),var(--color-brand2))] text-white shadow-md shadow-[var(--color-brand2)]/30"
                : "hover:bg-white/10 text-white/70"
            }`}
          >
            <span>{m.icon}</span>
            <span>{m.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
