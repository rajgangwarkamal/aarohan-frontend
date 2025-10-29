import { useEffect, useState } from "react";
import { addData, fileToBase64 } from "../lib/firestoreHelpers";
import { auth, db } from "../lib/firebaseClient";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function IdeaVault() {
  const [ideas, setIdeas] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [theme, setTheme] = useState("AI & Automation");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadIdeas() {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    const q = query(collection(db, "projects"), where("ownerId", "==", uid));
    const snap = await getDocs(q);
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setIdeas(data);
  }

  useEffect(() => {
    loadIdeas();
  }, []);

  async function handleAdd() {
    if (!title || !desc) return alert("Please fill all fields");
    setLoading(true);
    try {
      let base64Image = "";
      if (file) {
        base64Image = await fileToBase64(file);
      }

      await addData("projects", {
        title,
        description: desc,
        theme,
        ownerId: auth.currentUser.uid,
        username: auth.currentUser.displayName || "Anonymous",
        stage: "Draft",
        image: base64Image,
      });

      setTitle("");
      setDesc("");
      setFile(null);
      await loadIdeas();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this idea?")) return;
    await deleteDoc(doc(db, "projects", id));
    await loadIdeas();
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">💡 Idea Vault</h2>
        <button onClick={handleAdd} disabled={loading} className="btn">
          {loading ? "Saving..." : "Save New Idea"}
        </button>
      </div>

      {/* === INPUT SECTION === */}
      <div className="grid gap-4 mb-6">
        <input
          className="bg-white/10 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-brand2)]"
          placeholder="Idea title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="bg-white/10 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-brand2)]"
          placeholder="Describe your idea or solution..."
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="
  bg-[var(--color-brand3)]/40 text-white p-3 rounded-lg border border-white/10
  focus:outline-none focus:ring-2 focus:ring-[var(--color-brand2)]
  [&>option]:bg-[var(--color-brand1)] [&>option]:text-white
"
          >
            <option>AI & Automation</option>
            <option>Education Technology</option>
            <option>Environment & Sustainability</option>
            <option>Health & Wellness</option>
            <option>Renewable Energy</option>
            <option>Agriculture & Rural Development</option>
            <option>Robotics & Hardware</option>
            <option>Space & Aerospace</option>
            <option>Smart Cities</option>
            <option>Women Empowerment</option>
            <option>Cybersecurity & Privacy</option>
            <option>Transportation & Mobility</option>
            <option>Waste Management</option>
            <option>Social Innovation</option>
            <option>Disaster Management</option>
          </select>

          <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (file && file.size > 800*1024) {
      alert(`⚠️ File too large! (${(file.size / 1024).toFixed(1)} KB). Please upload under 800 kb.`);
      e.target.value = null;
      return;
    }
    try{
      setFile(file);
    } catch (error){
      console.log(error);
      alert(error.message);
    }

  }}
  className="text-white text-sm"
/>


        </div>
      </div>

      {/* === IDEA CARDS === */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ideas.map((idea) => (
          <div
            key={idea.id}
            className="card relative hover:bg-white/10 transition-all duration-200"
          >
            <h3 className="font-semibold text-lg">{idea.title}</h3>
            <p className="text-sm text-white/70 mt-1">{idea.description}</p>
            <div className="text-xs text-[var(--color-brand2)] mt-2 font-medium">
              {idea.theme}
            </div>
            {idea.image && (
              <img
                src={idea.image}
                alt={idea.title}
                className="mt-3 w-full h-40 object-cover rounded-xl border border-white/10"
              />
            )}
            <button
              onClick={() => handleDelete(idea.id)}
              className="absolute top-2 right-2 text-xs text-red-400 hover:text-red-200"
            >
              ✖
            </button>
          </div>
        ))}

        {ideas.length === 0 && (
          <div className="col-span-full text-center text-white/60 py-10">
            No ideas yet — start your first one above!
          </div>
        )}
      </div>
    </div>
  );
}
