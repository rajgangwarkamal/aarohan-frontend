import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout } = useUser();

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-[rgba(15,23,42,0.65)] backdrop-blur-xl border-b border-white/10 shadow-md relative">
      {/* === Left Section: Logo === */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-xl bg-[var(--color-brand3)]/40 flex items-center justify-center text-lg font-bold text-white group-hover:scale-105 transition">
          A
        </div>
        <div>
          <h1 className="text-xl font-extrabold leading-tight tracking-wide">
            AAROHAN
          </h1>
          <p className="text-[10px] text-white/60 uppercase tracking-widest -mt-1">
            Build • Innovate • Rise
          </p>
        </div>
      </div>

      {/* === Center Section: Title + Powered By === */}
      <div className="absolute left-1/2 -translate-x-1/2 text-center">
        <h2 className="text-lg md:text-xl font-semibold text-white/90">
          National Innovation Network
        </h2>
        <p className="text-xs text-[var(--color-brand2)] tracking-wide animate-pulse">
          ⚙️ Powered by <span className="font-bold text-[var(--color-brand3)]">Algorythm</span>
        </p>
      </div>

      {/* === Right Section: User / Auth === */}
      {user ? (
        <div
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full cursor-pointer hover:bg-white/15 transition"
        >
          <div className="w-9 h-9 rounded-full bg-[var(--color-brand3)] flex items-center justify-center text-sm font-bold">
            {user.type === "mentor"
              ? user.data.name?.[0]?.toUpperCase()
              : user.data.displayName?.[0]?.toUpperCase()}
          </div>
          <div className="text-sm font-medium text-white">
            {user.type === "mentor"
              ? user.data.name
              : user.data.displayName?.split(" ")[0]}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              logout();
            }}
            className="text-xs text-white/60 hover:text-white ml-2 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="btn-ghost text-sm"
          >
            Student Login
          </button>
          <button
            onClick={() => navigate("/mentor-login")}
            className="btn text-sm"
          >
            Mentor Login
          </button>
        </div>
      )}
    </header>
  );
}
