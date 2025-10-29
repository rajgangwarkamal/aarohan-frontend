import { useState, useEffect, useRef } from "react";
import { auth } from "../lib/firebaseClient";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import IdeaVault from "../components/IdeaVault";
import { getAllData } from "../lib/firestoreHelpers";
import ProjectModal from "../components/ProjectModal";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("overview");
  const [stats, setStats] = useState({ projects: 0, mentors: 0 });
  const [feed, setFeed] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const mentorData = JSON.parse(localStorage.getItem("mentorData") || "null");
  const isMentor = !!mentorData;
  const location = useLocation();

  // 🔹 Sync active tab from URL
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    if (query.has("vault")) setActive("vault");
    else if (query.has("profile")) setActive("profile");
    else setActive("overview");
  }, [location.search]);

  // 🔹 Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      const mentor = JSON.parse(localStorage.getItem("mentorData") || "null");
      if (u) {
        localStorage.removeItem("mentorData");
        setUser(u);
      } else if (mentor) {
        setUser({ displayName: mentor.name, role: "mentor" });
      } else {
        navigate("/login");
      }
    });
    return () => unsub();
  }, []);

  // 🔹 Fetch Firestore data
  useEffect(() => {
    async function loadData() {
      const [projects, mentors] = await Promise.all([
        getAllData("projects"),
        getAllData("mentorCodes"),
      ]);

      const feedData = [...projects].sort(
        (a, b) => b.createdAt?.seconds - a.createdAt?.seconds
      );

      setStats({
        projects: projects.length + 1000,
        mentors: mentors.length + 150,
      });
      setFeed(feedData);
    }
    loadData();
  }, []);

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );

  // 🔹 Fake data for insights
  const insights = [
    {
      title: "Top Innovation Themes",
      items: [
        { label: "Sustainability", value: 42 },
        { label: "AI for Education", value: 38 },
        { label: "Rural Development", value: 29 },
        { label: "Health & Wellness", value: 21 },
      ],
    },
    {
      title: "Active Participation",
      description:
        "Over 12,000 students and 800 mentors are building projects across Bharat. Each state contributes to real-world change through innovation.",
    },
    {
      title: "Impact Metrics",
      items: [
        { label: "Projects Impacting Communities", value: "68%" },
        { label: "Cross-State Collaborations", value: "230+" },
        { label: "Ideas Funded via Grants", value: "114" },
      ],
    },
  ];

  // 🔹 Scroll Handlers
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <DashboardLayout active={active} setActive={setActive}>
      <section className="p-6">
        <h1 className="text-4xl font-bold">
          Welcome back, {isMentor ? mentorData.name : user.displayName?.split(" ")[0]} 👋
        </h1>
        <p className="text-white/70 mt-2">
          {isMentor
            ? "You're logged in as a Mentor."
            : "Let’s continue your innovation journey."}
        </p>

        {/* === OVERVIEW SECTION === */}
        {active === "overview" && (
          <>
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-8 mt-6">
              {[
                { title: "Projects Uploaded", value: stats.projects },
                { title: "Mentors Onboard", value: stats.mentors },
                { title: "Ideas in Progress", value: Math.floor(stats.projects * 0.6) },
              ].map((s) => (
                <div
                  key={s.title}
                  className="card text-center hover:scale-[1.02] transition"
                >
                  <h3 className="text-3xl font-bold text-[var(--color-brand2)]">
                    {s.value}
                  </h3>
                  <p className="text-sm text-white/70 mt-2">{s.title}</p>
                </div>
              ))}
            </div>

            {/* === Innovation Feed === */}
            <div className="mb-10 relative">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">🔥 Innovation Feed</h2>
                {feed.length > 3 && (
                  <button
                    onClick={() => setShowAllProjects(true)}
                    className="text-sm text-[var(--color-brand2)] hover:underline"
                  >
                    View All →
                  </button>
                )}
              </div>

              {/* Arrows */}
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 transition z-10"
              >
                ◀
              </button>
              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 transition z-10"
              >
                ▶
              </button>

              {feed.length > 0 ? (
                <div
                  ref={scrollRef}
                  className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4 px-2"
                >
                  {feed.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      className="min-w-[280px] bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 transition-all duration-300 flex-shrink-0"
                    >
                      {proj.image && (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-40 object-cover rounded-xl mb-3"
                        />
                      )}
                      <h3 className="font-semibold text-white">{proj.title}</h3>
                      <p className="text-sm text-white/70 mt-1">
                        {proj.description?.slice(0, 80)}...
                      </p>
                      <div className="text-xs text-white/50 mt-2">
                        {proj.theme || "General"}
                      </div>
                      {proj.username && (
                        <div className="mt-2 text-sm text-[var(--color-brand2)] font-medium">
                          — {proj.username}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white/60">No projects yet.</p>
              )}

              <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
              />
            </div>

            {/* === All Projects Modal === */}
            {showAllProjects && (
              <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-6">
                <div className="bg-white/10 border border-white/20 rounded-2xl max-w-6xl w-full max-h-[80vh] overflow-y-auto p-8 relative">
                  <button
                    onClick={() => setShowAllProjects(false)}
                    className="absolute top-4 right-4 text-white/70 hover:text-white text-xl"
                  >
                    ✕
                  </button>

                  <h2 className="text-2xl font-bold mb-6 text-center text-[var(--color-brand2)]">
                    🌟 All Projects
                  </h2>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {feed.map((proj) => (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedProject(proj)}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 transition"
                      >
                        {proj.image && (
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-full h-40 object-cover rounded-xl mb-3"
                          />
                        )}
                        <h3 className="font-semibold">{proj.title}</h3>
                        <p className="text-sm text-white/70 mt-1">
                          {proj.description?.slice(0, 100)}...
                        </p>
                        <div className="text-xs text-white/50 mt-2">
                          {proj.theme || "General"}
                        </div>
                        {proj.username && (
                          <div className="mt-2 text-sm text-[var(--color-brand2)] font-medium">
                            — {proj.username}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* === Community Insights === */}
            <div>
              <h2 className="text-2xl font-bold mb-6">🌍 Community Insights</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {insights.map((block, i) => (
                  <div
                    key={i}
                    className="card hover:scale-[1.02] hover:bg-white/10 transition-all duration-300"
                  >
                    <h3 className="text-lg font-semibold mb-3">
                      {block.title}
                    </h3>
                    {block.description && (
                      <p className="text-sm text-white/70 leading-relaxed">
                        {block.description}
                      </p>
                    )}
                    {block.items && (
                      <ul className="space-y-2">
                        {block.items.map((item, idx) => (
                          <li key={idx} className="flex justify-between text-sm">
                            <span className="text-white/80">{item.label}</span>
                            <span className="text-[var(--color-brand2)] font-semibold">
                              {item.value}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center text-white/70 text-sm italic">
                “Innovation is not just invention — it’s the courage to improve what exists.”
              </div>
            </div>
          </>
        )}

        {/* === IDEA VAULT SECTION === */}
        {active === "vault" && <IdeaVault />}

        {/* === PROFILE SECTION === */}
        {active === "profile" && (
          <div className="p-6 flex flex-col items-center">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 max-w-md w-full text-center shadow-lg backdrop-blur-md relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[radial-gradient(circle_at_top_right,var(--color-brand3)_0%,transparent_70%)] opacity-40" />

              <div className="w-24 h-24 rounded-full bg-[var(--color-brand3)]/40 flex items-center justify-center text-3xl font-bold text-white shadow-inner mb-4 mx-auto">
                {user.displayName?.[0]?.toUpperCase() || "U"}
              </div>

              <h2 className="text-2xl font-bold mb-1">{user.displayName || "User"}</h2>
              <p className="text-white/70 text-sm mb-4">{user.email}</p>

              <span className="text-xs bg-[var(--color-brand2)]/30 px-3 py-1 rounded-full text-[var(--color-brand2)] font-medium">
                {user.role || "Student"}
              </span>

              <div className="grid grid-cols-3 gap-3 text-center mt-6">
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-xl font-bold text-[var(--color-brand2)]">03</div>
                  <div className="text-xs text-white/60">Projects</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-xl font-bold text-[var(--color-brand2)]">1</div>
                  <div className="text-xs text-white/60">Mentor</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-xl font-bold text-[var(--color-brand2)]">2025</div>
                  <div className="text-xs text-white/60">Joined</div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10"></div>

              <button
                onClick={async () => {
                  await signOut(auth);
                  navigate("/");
                }}
                className="btn mt-6 w-full text-sm font-medium bg-gradient-to-r from-[var(--color-brand3)] to-[var(--color-brand2)] hover:opacity-90 transition"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
