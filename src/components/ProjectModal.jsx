import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { addData, getAllData } from "../lib/firestoreHelpers";
import { useCallback } from "react";

export default function ProjectModal({ project, onClose }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const mentor = JSON.parse(localStorage.getItem("mentorData") || "null");


  const loadComments = useCallback(async () => {
    const data = await getAllData("comments", { field: "projectId", value: project.id });
    setComments(data.sort((a, b) => b.createdAt - a.createdAt));
  }, [project?.id]);

  // fetch comments
  useEffect(() => {
    if (project?.id) {
      loadComments();
    }
  }, [project?.id, loadComments]);


  async function postComment() {
    if (!text.trim()) return;
    setLoading(true);
    await addData("comments", {
      projectId: project.id,
      text,
      username: mentor.name,
      role: "Mentor",
      createdAt: new Date(),
    });
    setText("");
    await loadComments();
    setLoading(false);
  }

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="relative bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6 max-w-2xl w-[92%] glass overflow-y-auto max-h-[90vh]"
          initial={{ y: 40, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          {/* ✖ Fancy Close Button */}
          <motion.button
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 text-white/70 hover:text-[var(--color-brand2)] transition text-xl"
            onClick={onClose}
          >
            ✖
          </motion.button>

          {/* Image */}
          {project.image && (
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover rounded-xl mb-5 border border-white/10 shadow-md"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            />
          )}

          {/* Title & Meta */}
          <h2 className="text-3xl font-bold mb-1">{project.title}</h2>
          <div className="text-sm text-[var(--color-brand2)] mb-3 font-medium">
            {project.theme || "General"} •{" "}
            <span className="text-white/60">{project.stage || "Draft"}</span>
          </div>

          {/* Description */}
          <p className="text-white/80 text-sm leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Author */}
          {project.username && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand3)] flex items-center justify-center text-white font-semibold shadow-md">
                {project.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="text-white font-medium">{project.username}</div>
                <div className="text-xs text-white/60">Project Owner</div>
              </div>
            </motion.div>
          )}

          {/* 💬 Comments / Feedback Section */}
          <div className="border-t border-white/10 pt-4">
            <h3 className="text-lg font-semibold mb-3 text-[var(--color-brand2)]">
              💬 Mentor Feedback
            </h3>
            <div className="max-h-40 overflow-y-auto space-y-2 mb-3">
              {comments.length > 0 ? (
                comments.map((c, i) => (
                  <div
                    key={i}
                    className="bg-white/5 p-2.5 rounded-lg border border-white/10"
                  >
                    <div className="text-sm text-white/90">
                      {c.text}
                    </div>
                    <div className="text-xs text-white/50 mt-1">
                      — {c.username}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-white/60 text-sm italic">
                  No feedback yet.
                </div>
              )}
            </div>

            {/* Add comment */}
            {localStorage.getItem("mentorData") ? (
                <div className="flex gap-2">
                    <input
                    type="text"
                    placeholder="Write feedback..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="flex-1 bg-white/10 text-white px-3 py-2 rounded-lg text-sm outline-none"
                    />
                    <motion.button
                    onClick={postComment}
                    whileTap={{ scale: 0.9 }}
                    disabled={loading}
                    className="btn px-4 text-sm"
                    >
                        {loading ? "Posting..." : "Post"}
                    </motion.button>
                </div>
                ) : (
                <p className="text-white/50 text-sm italic mt-3">
                  Only mentors can post feedback.{" "}
                  <button onClick={() => {
                    localStorage.removeItem("mentorData");
                    import("firebase/auth").then(({ getAuth, signOut }) => {
                      signOut(getAuth()).catch(() => {});
                    });
                    window.location.href = "/"; // ✅ Logout + go home
                    setTimeout(() => (window.location.href = "/mentor-login"), 200);
                  }}
                  className="text-[var(--color-brand2)] underline hover:text-[var(--color-brand3)] transition"
                  >
                    Login as Mentor
                    </button>.
                </p>
              )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
