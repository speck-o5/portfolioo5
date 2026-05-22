"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const orbRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const moveOrb = (e: MouseEvent) => {
      if (!orbRef.current) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 25;
      const y = (e.clientY / window.innerHeight - 0.5) * 25;

      orbRef.current.style.transform =
        `translate(${x}px, ${y}px) translateY(-50%)`;
    };

    window.addEventListener("mousemove", moveOrb);

    return () => {
      window.removeEventListener("mousemove", moveOrb);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white scroll-smooth">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1e3a8a_0%,#0b1020_22%,#050505_55%,#000000_100%)]" />

      {/* GRAIN */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] bg-[size:26px_26px]" />

      {/* GLOW */}
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-cyan-400/[0.06] blur-[140px]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-8 md:px-16 py-8 backdrop-blur-sm">

        <h1 className="text-sm uppercase tracking-[0.35em] text-white/80">
          NARTHAN
        </h1>

        <div className="flex gap-8 text-sm text-white/45">

          <a
            href="#projects"
            className="hover:text-cyan-300 transition duration-300"
          >
            Work
          </a>

          <a
            href="#journey"
            className="hover:text-cyan-300 transition duration-300"
          >
            About
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-300 transition duration-300"
          >
            Contact
          </a>

        </div>

      </nav>

      {/* HERO */}
      <section className="relative z-10 flex min-h-screen items-center px-8 md:px-16">

        <div className="max-w-5xl">

          <div className="mb-8">

            <div className="w-16 h-[1px] bg-cyan-300/30 mb-5" />

            <p className="uppercase tracking-[0.35em] text-white/35 text-sm">
              Personal Space
            </p>

          </div>

          <h1 className="text-[5rem] md:text-[9rem] leading-[0.9] tracking-tight font-semibold">

            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
              Narthan
            </span>

          </h1>

          <p className="mt-8 text-white/45 text-lg md:text-xl max-w-2xl leading-relaxed">
            I build cinematic digital systems, immersive portfolio experiences,
            and ambitious ideas beyond my age.
          </p>

          {/* BUTTONS */}
          <div className="mt-12 flex flex-wrap gap-5">

            <a
              href="https://instagram.com/metamorphi.x"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-300 text-black px-8 py-4 rounded-full text-sm hover:scale-105 hover:bg-cyan-200 transition duration-300 shadow-[0_0_30px_rgba(103,232,249,0.35)]"
            >
              Instagram
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nursingshitty2010@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-300/20 px-8 py-4 rounded-full text-sm hover:bg-cyan-300/10 hover:border-cyan-300/40 transition duration-300"
            >
              Email
            </a>

            <a
              href="https://github.com/specu5"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-300/20 px-8 py-4 rounded-full text-sm hover:bg-cyan-300/10 hover:border-cyan-300/40 transition duration-300"
            >
              GitHub
            </a>

          </div>

        </div>

        {/* ORB */}
        <div
          ref={orbRef}
          className="absolute right-[-180px] top-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full transition-transform duration-300"
        >

          <div className="absolute inset-0 rounded-full border border-cyan-200/10" />

          <div className="absolute inset-[8%] rounded-full border border-cyan-200/10" />

          <div className="absolute inset-[18%] rounded-full bg-cyan-100/[0.03] border border-cyan-100/10 backdrop-blur-sm" />

          <div className="absolute inset-[28%] rounded-full bg-cyan-300/[0.08] blur-2xl" />

          <div className="absolute inset-[40%] rounded-full bg-cyan-100/90 shadow-[0_0_60px_rgba(103,232,249,0.45)]" />

        </div>

      </section>

      {/* SELECTED WORK */}
      <section
        id="projects"
        className="relative z-10 px-8 md:px-16 py-32"
      >

        <div className="mb-20">

          <div className="w-16 h-[1px] bg-cyan-300/30 mb-5" />

          <p className="uppercase tracking-[0.35em] text-white/35 text-sm">
            Selected Work
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* CARD 1 */}
          <div className="group relative border border-cyan-200/10 rounded-[32px] overflow-hidden bg-white/[0.02] hover:border-cyan-300/20 transition duration-500">

            <div
              className="relative h-[320px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop')",
              }}
            >

              <div className="absolute inset-0 bg-black/45" />

              <div className="absolute top-6 right-6 w-14 h-14 rounded-full border border-white/15 bg-white/5 backdrop-blur-md flex items-center justify-center text-white/80 text-sm">
                01
              </div>

            </div>

            <div className="p-10">

              <h2 className="text-3xl font-semibold mb-5">
                Personal Brand Website
              </h2>

              <p className="text-white/45 leading-relaxed">
                A cinematic portfolio inspired by premium modern interfaces,
                immersive visuals, and storytelling systems.
              </p>

            </div>

          </div>

          {/* CARD 2 */}
          <div className="group relative border border-cyan-200/10 rounded-[32px] overflow-hidden bg-white/[0.02] hover:border-cyan-300/20 transition duration-500">

            <div
              className="relative h-[320px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop')",
              }}
            >

              <div className="absolute inset-0 bg-black/45" />

              <div className="absolute top-6 right-6 w-14 h-14 rounded-full border border-white/15 bg-white/5 backdrop-blur-md flex items-center justify-center text-white/80 text-sm">
                02
              </div>

            </div>

            <div className="p-10">

              <h2 className="text-3xl font-semibold mb-5">
                AI Portfolio Builder
              </h2>

              <p className="text-white/45 leading-relaxed">
                An AI-powered platform helping students create premium animated
                portfolios affordably.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* JOURNEY */}
      <section
        id="journey"
        className="relative z-10 px-8 md:px-16 py-20"
      >

        <div className="mb-20">

          <div className="w-16 h-[1px] bg-cyan-300/30 mb-5" />

          <p className="uppercase tracking-[0.35em] text-white/35 text-sm">
            Current Journey
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="border border-cyan-200/10 rounded-[32px] p-10 bg-white/[0.02]">

            <h2 className="text-3xl font-semibold mb-6">
              Student & Creator
            </h2>

            <p className="text-white/45 leading-relaxed text-lg">
              Exploring cinematic web design, branding,
              interactive experiences, AI tools, and digital systems while
              balancing academics and football ambitions.
            </p>

          </div>

          <div className="border border-cyan-200/10 rounded-[32px] overflow-hidden bg-white/[0.02]">

            <div className="h-[280px] bg-gradient-to-br from-cyan-300/20 to-blue-900/20 flex items-center justify-center">

              <div className="w-40 h-40 rounded-full border border-cyan-300/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-6xl font-semibold">
                N
              </div>

            </div>

            <div className="p-10">

              <h3 className="text-2xl font-semibold mb-4">
                Narthan
              </h3>

              <p className="text-white/45 leading-relaxed">
                Creator focused on cinematic portfolios,
                ambitious digital ideas, AI systems, and premium visual identity.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CHAT BOX */}
      <section className="relative z-10 px-8 md:px-16 py-24">

        <div className="max-w-3xl mx-auto border border-cyan-200/10 rounded-[32px] bg-white/[0.02] p-10 backdrop-blur-sm">

          <div className="mb-8">

            <div className="w-16 h-[1px] bg-cyan-300/30 mb-5" />

            <p className="uppercase tracking-[0.35em] text-white/35 text-sm">
              Quick Message
            </p>

          </div>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Drop a message..."
            className="w-full h-40 bg-black/30 border border-cyan-200/10 rounded-2xl p-5 text-white outline-none resize-none"
          />

          <button className="mt-6 bg-cyan-300 text-black px-8 py-4 rounded-full text-sm hover:bg-cyan-200 transition duration-300">
            Send Message
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="relative z-10 px-8 md:px-16 py-16 text-white/35 text-sm"
      >

        <div className="w-full h-[1px] bg-cyan-300/10 mb-8" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <p>
            Built by Narthan.
          </p>

          <div className="flex gap-6 flex-wrap">

            <a
              href="https://instagram.com/metamorphi.x"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition"
            >
              Instagram
            </a>

            <a
              href="https://github.com/specu5"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition"
            >
              GitHub
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nursingshitty2010@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition"
            >
              Email
            </a>

          </div>

        </div>

      </footer>

    </main>
  );
}