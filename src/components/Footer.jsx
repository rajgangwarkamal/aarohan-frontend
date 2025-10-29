import React from "react";

export default function Footer() {
  const youtubeURL = import.meta.env.VITE_YOUTUBE_URL || "#";

  return (
    <footer className="mt-20 bg-gradient-to-t from-black/30 to-transparent pt-16 pb-10 relative overflow-hidden">
      {/* === Animated Glow Line === */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[--color-brand3] to-transparent animate-[pulseGlow_4s_ease-in-out_infinite]" />

      <div className="w-full px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* === Logo & Intro === */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--color-brand3)] flex items-center justify-center shadow-md">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L21 8v8l-9 6-9-6V8l9-6z"
                    fill="white"
                    opacity="0.95"
                  />
                  <path
                    d="M12 13.2L16.9 10.2 12 7.2 7.1 10.2 12 13.2z"
                    fill="#0f172a"
                  />
                </svg>
              </div>
              <div>
                <div className="font-bold text-lg">AAROHAN</div>
                <div className="text-xs text-white/60">
                  National Innovation Network
                </div>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed">
              Aarohan is India’s open innovation network — connecting students,
              teachers, mentors, and communities to build solutions that uplift
              Bharat.
            </p>

            <div className="flex gap-3 mt-5">
              <a
                className="p-2 rounded-md bg-white/6 hover:bg-white/10 transition"
                href={youtubeURL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="youtube"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M23.5 6.2s-.2-1.7-.8-2.4c-.7-.8-1.5-.8-1.9-.9C18.6 2.6 12 2.6 12 2.6s-6.6 0-8.8.3c-.4 0-1.3.1-2 .9C.7 4.5.5 6.2.5 6.2S.2 8 .2 9.8v1.8c0 1.8.3 3.6.3 3.6s.2 1.7.8 2.4c.7.8 1.7.8 2.1.9 1.5.2 6.6.3 6.6.3s6.6 0 8.8-.3c.4 0 1.3-.1 2-.9.6-.7.8-2.4.8-2.4s.3-1.8.3-3.6V9.8c0-1.8-.3-3.6-.3-3.6zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z"
                    fill="white"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* === Mission & Vision === */}
          <div>
            <div className="font-semibold mb-3 text-lg">Our Mission</div>
            <p className="text-white/70 text-sm leading-relaxed">
              To empower every student of Bharat with the tools, mentorship, and
              ecosystem to innovate for real-world impact — from classrooms to
              communities.
            </p>

            <div className="font-semibold mt-6 mb-3 text-lg">Our Vision</div>
            <p className="text-white/70 text-sm leading-relaxed italic">
              “To make innovation a culture — not a competition.”
            </p>
          </div>

          {/* === Contact & Info === */}
          <div>
            <div className="font-semibold mb-3 text-lg">Connect With Us</div>
            <div className="text-white/70 text-sm space-y-2">
              <p>
                📍 <strong>HQ:</strong> Digital India Innovation Cell, New Delhi
              </p>
              <p>
                📧 <strong>Email:</strong>{" "}
                <a
                  href="mailto:contact@aarohan.in"
                  className="hover:text-white underline underline-offset-2"
                >
                  contact@aarohan.in
                </a>
              </p>
              <p>
                ☎️ <strong>Support:</strong> +91-99999-99999
              </p>
            </div>

            <div className="mt-6 text-white/60 text-sm">
              <div className="font-medium mb-2 text-white/70">
                Project Partners:
              </div>
              <ul className="space-y-1">
                <li>• Ministry of Education</li>
                <li>• @Algorythm</li>
              </ul>
            </div>
          </div>
        </div>

        {/* === Impact Stats Scroller === */}
        <div className="mt-10 marquee rounded-xl bg-white/5 py-3 overflow-hidden border border-white/10">
          <p className="text-white/70 text-sm whitespace-nowrap animate-[scrollLeft_22s_linear_infinite] px-4">
            🚀 Over 15,000+ Students Engaged • 🌐 800+ Mentors Active • 🧠 4,700+ 
            Projects Built • 🎓 1,200+ Schools Onboarded • 💡 36 States Connected 
            • 🇮🇳 Empowering Bharat Through Innovation
          </p>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-white/60 text-sm">
          © {new Date().getFullYear()} <span className="text-white">AAROHAN</span> — 
          Built for Bharat • All Rights Reserved
        </div>
      </div>

      {/* === Animations === */}
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
      `}</style>
    </footer>
  );
}
