import { useEffect, useState } from "react";

function useAnimatedNumber(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const stepTime = 30;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = (target - start) / steps;
    let i = 0;
    const t = setInterval(() => {
      i++;
      start = start + increment;
      if (i >= steps) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(Math.round(start));
      }
    }, stepTime);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

export default function Hero() {
  const lines = [
    "Fueling India’s Next Generation of Innovators.",
    "Connecting Students, Mentors & Ideas.",
    "Building Bharat’s Innovation Network — Together."
  ];

  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let char = 0;
    setTyped(lines[lineIdx][0] || "");
    const t = setInterval(() => {
      char++;
      if (char < lines[lineIdx].length) {
        setTyped(prev => prev + lines[lineIdx][char]);
      } else {
        clearInterval(t);
        setTimeout(() => setLineIdx((lineIdx + 1) % lines.length), 1600);
      }
    }, 40);
    return () => clearInterval(t);
  }, [lineIdx]);

  const students = useAnimatedNumber(15800);
  const mentors = useAnimatedNumber(1020);
  const projects = useAnimatedNumber(4760);
  const states = useAnimatedNumber(36);

  // Track mouse for parallax motion
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const parallax = (factor) => ({
    transform: `translate(${(mouse.x - 0.5) * factor}px, ${(mouse.y - 0.5) * factor}px)`
  });

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-32">
      {/* === Holographic Scanning Beam === */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[rgba(255,255,255,0.05)] to-transparent animate-[scan_6s_ease-in-out_infinite]" />
      </div>

      {/* === Parallax Background Blobs === */}
      <div className="absolute -left-40 -top-20 w-[32rem] h-[32rem] hero-blob rounded-full bg-[linear-gradient(135deg,var(--color-brand3),var(--color-brand2))] opacity-40 blur-[60px]" style={parallax(40)} />
      <div className="absolute right-0 top-20 w-[24rem] h-[24rem] hero-blob rounded-full bg-[linear-gradient(45deg,#38bdf8,#7c3aed)] opacity-30 blur-[70px]" style={parallax(-30)} />

      {/* === Parallax Neon Rings === */}
      <div className="absolute left-[50%] top-[45%] -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full border-2 border-[--color-brand2]/20 animate-[spin_25s_linear_infinite]" style={parallax(20)} />
      <div className="absolute left-[50%] top-[45%] -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] rounded-full border-2 border-[--color-brand3]/20 animate-[spin_40s_linear_reverse_infinite]" style={parallax(-20)} />

      {/* === Floating Data Particles === */}
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-[--color-brand2]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            filter: "blur(1px)",
            animation: `floaty ${6 + Math.random() * 8}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}

      {/* === HERO CONTENT === */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* === LEFT TEXT === */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <span className="text-[--color-brand3]">🇮🇳</span>
              <span className="text-white/80 font-medium tracking-wide">
                National Mission for Innovation & Creativity
              </span>
            </div>

            <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
              Empowering Young Innovators of Bharat
            </h1>

            <p className="mt-5 text-white/80 text-lg max-w-xl leading-relaxed">
              <span className="font-semibold">{typed}</span>
              <span className="typewriter" aria-hidden></span>
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <a className="btn" href="/login">Join the Movement</a>
              <a className="btn-outline" href="#showcase">See Live Innovations</a>
            </div>

            {/* === STATS === */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 text-center">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold">{students.toLocaleString()}</div>
                <div className="text-sm text-white/70">Students</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold">{mentors.toLocaleString()}</div>
                <div className="text-sm text-white/70">Mentors</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold">{projects.toLocaleString()}</div>
                <div className="text-sm text-white/70">Projects</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                <div className="text-3xl font-bold">{states}</div>
                <div className="text-sm text-white/70">States</div>
              </div>
            </div>
          </div>

          {/* === RIGHT SIDE — Data Arc Visualization === */}
          <div className="relative w-full flex justify-center items-center">
            {/* Holographic Arc */}
            <div className="absolute w-64 h-64 border-t-4 border-[--color-brand2] rounded-full opacity-60 blur-sm animate-[spin_18s_linear_infinite]" />
            <div className="absolute w-64 h-64 border-b-4 border-[--color-brand3] rounded-full opacity-60 blur-sm animate-[spin_25s_linear_reverse_infinite]" />

            {/* Scanning Grid */}
            <div className="absolute w-[18rem] h-[18rem] bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px] animate-[pulse_4s_ease-in-out_infinite] opacity-40 rounded-full"></div>

            {/* Data flow pulse */}
            <div className="absolute w-[12rem] h-[12rem] rounded-full bg-[radial-gradient(circle,var(--color-brand2)_10%,transparent_70%)] blur-[50px] animate-[floaty_8s_ease-in-out_infinite] opacity-90"></div>
          </div>
        </div>

        {/* === Sub-section to fill height === */}
        <div className="mt-20 grid md:grid-cols-3 gap-6 text-center text-white/80">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2 text-white">💡 Innovation Ecosystem</h3>
            <p>Students across India co-create, prototype, and showcase real-world problem-solving ideas.</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2 text-white">🌐 Mentor Collaboration</h3>
            <p>Experienced mentors guide young innovators with domain insights and design thinking.</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2 text-white">🚀 National Recognition</h3>
            <p>Top projects are showcased at the National Buildathon and funded for further development.</p>
          </div>
        </div>

        {/* Vision Quote */}
        <div className="mt-16 text-center text-white/70 italic text-lg max-w-2xl mx-auto">
          “Innovation is not a privilege — it’s the responsibility of every young mind of Bharat.”
        </div>
      </div>

      {/* === Custom Animations === */}
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
