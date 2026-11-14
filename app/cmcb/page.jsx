"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import {
  Terminal,
  Calendar,
  Clock,
  Code,
  AlertTriangle,
  ShieldX,
  Trophy,
  Users,
  Crown,
  Sparkles,
  Swords,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"], display: "swap" });
const body = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600"], display: "swap" });

/* ✏️ Grand Final-er date/time ekhane bosalei pura page e update hoye jabe */
const GRAND_FINAL = {
  date: "শীঘ্রই ঘোষণা করা হবে",
  time: "শীঘ্রই ঘোষণা করা হবে",
};

const ease = [0.22, 1, 0.36, 1];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

/* ===== ANIMATION HELPERS ===== */

const CONFETTI_COLORS = ["#fbbf24", "#a855f7", "#60a5fa", "#34d399", "#f472b6"];

/* thin progress line at the bottom of the navbar */
function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.span style={{ scaleX: s, originX: 0 }} className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-purple-500 via-amber-400 to-blue-500" aria-hidden />;
}

/* code types itself, waits, erases, repeats */
function Typewriter({ text }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return;
    let i = 0, dir = 1, hold = 0;
    const id = setInterval(() => {
      if (hold > 0) { hold--; return; }
      i += dir;
      setN(i);
      if (i >= text.length) { dir = -1; hold = 35; }
      else if (i <= 0) { dir = 1; hold = 8; }
    }, 70);
    return () => clearInterval(id);
  }, [text, reduce]);
  return (
    <span className="inline-block min-w-[16.5rem] text-left sm:min-w-[19rem]">
      {text.slice(0, n)}
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-purple-300" />
    </span>
  );
}

/* purple glow that follows the mouse inside its parent */
function CursorGlow() {
  const ref = useRef(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const m = (e) => {
      const r = el.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    el.addEventListener("mousemove", m);
    return () => el.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block" aria-hidden>
      <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0 -ml-52 -mt-52 h-[26rem] w-[26rem] rounded-full bg-purple-500/20 blur-3xl" />
    </div>
  );
}

/* tiny dots drifting upward like sparks */
function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 22 }).map((_, i) => (
        <motion.span
          key={i}
          style={{ left: `${(i * 47) % 100}%`, bottom: -10, width: 2 + (i % 3), height: 2 + (i % 3) }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -820, opacity: [0, 0.9, 0] }}
          transition={{ duration: 9 + (i % 6) * 2, repeat: Infinity, delay: (i % 8) * 0.9, ease: "linear" }}
          className={`absolute rounded-full ${i % 3 === 0 ? "bg-amber-300" : i % 3 === 1 ? "bg-purple-300" : "bg-blue-300"}`}
        />
      ))}
    </div>
  );
}

/* one-time burst when the Grand Final section scrolls into view */
function Confetti() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const d = 70 + (i % 4) * 22;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            whileInView={{ x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: [0, 1, 0], scale: [0, 1.1, 0.5], rotate: i * 40 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 + (i % 3) * 0.05, ease: "easeOut" }}
            style={{ background: CONFETTI_COLORS[i % 5] }}
            className="absolute h-2 w-2 rounded-sm"
          />
        );
      })}
    </div>
  );
}

/* card with a glow that follows the cursor */
function Spot({ children, className = "", ...props }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div onMouseMove={onMove} className={`group relative overflow-hidden ${className}`} {...props}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--x) var(--y), rgba(251,191,36,.16), transparent 60%)" }} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

/* podium: bars grow up, the winner gets a bobbing crown */
function Podium() {
  const places = [
    { n: 4, h: 56 }, { n: 2, h: 88 }, { n: 1, h: 120 }, { n: 3, h: 72 }, { n: 5, h: 44 },
  ];
  return (
    <div className="flex items-end justify-center gap-2" aria-label="Top 5 winners podium">
      {places.map(({ n, h }, i) => (
        <div key={n} className="relative flex flex-col items-center">
          {n === 1 && (
            <motion.div animate={{ y: [0, -6, 0], rotate: [-6, 6, -6] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} className="mb-1">
              <Crown className="h-6 w-6 text-amber-300" />
            </motion.div>
          )}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: h }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`flex w-12 items-start justify-center overflow-hidden rounded-t-lg pt-2 text-sm font-bold sm:w-14 ${
              n === 1
                ? "bg-gradient-to-b from-amber-300 to-amber-600 text-black shadow-[0_0_24px_rgba(251,191,36,.5)]"
                : "border border-amber-500/30 bg-gradient-to-b from-amber-900/50 to-amber-950/30 text-amber-300"
            }`}
          >
            {n}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

const finalInfo = [
  { icon: Swords, label: "Stage", value: "Grand Final", note: "চূড়ান্ত লড়াই", tone: "text-amber-300" },
  { icon: Users, label: "Participants", value: "নির্বাচিত Finalists", note: "শুধু বাছাইকৃতরা", tone: "text-purple-300" },
  { icon: Calendar, label: "Grand Final Date", value: GRAND_FINAL.date, note: "আমাদের সাথে থাকুন", tone: "text-blue-300" },
  { icon: Clock, label: "Contest Time", value: GRAND_FINAL.time, note: "আমাদের সাথে থাকুন", tone: "text-emerald-300" },
];

/* ---------- NAVBAR ---------- */

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
      className="fixed w-full z-50 bg-black/60 backdrop-blur-md border-b border-gray-800"
    >
      <ScrollBar />
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <Image src="/ByteCamp logo.jpg" alt="ByteCamp" width={40} height={40} className="rounded-lg" />
          <span className="text-xl font-bold text-slate-100">ByteCamp</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="relative group">
            <span className="text-slate-200 font-medium">হোম</span>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-teal-400 transition-all group-hover:w-full"></span>
          </Link>

          <div className="relative group" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
            <button className="flex items-center text-slate-200 font-medium">
              ক্যাটাগরিজ <ChevronDown className="ml-1 w-4 h-4" />
            </button>
            {dropdownOpen && (
              <div className="absolute top-8 left-0 bg-gray-800 border border-gray-700 rounded-lg shadow-lg w-48 py-2">
                <Link href="/courses?category=education" className="block px-4 py-2 text-slate-200 hover:bg-gray-700 transition">এডুকেশন</Link>
                <Link href="/courses?category=skill-development" className="block px-4 py-2 text-slate-200 hover:bg-gray-700 transition">স্কিল ডেভেলপমেন্ট</Link>
              </div>
            )}
          </div>

          <Link href="/about" className="relative group">
            <span className="text-slate-200 font-medium">এবাউট</span>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-teal-400 transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/exclusive-batch" className="relative group">
            <span className="text-slate-200 font-medium">এক্সক্লুসিভ ব্যাচ</span>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-teal-400 transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/events" className="relative group">
            <span className="text-purple-300 font-medium">বুটক্যাম্প / ইভেন্টস</span>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-teal-400 transition-all group-hover:w-full"></span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Link href="/register" className="px-4 py-2 rounded-lg font-medium bg-gradient-to-r from-teal-500 to-emerald-400 text-white shadow-md hover:opacity-90 transition-opacity">
              Register
            </Link>
          </div>
          <div className="hidden sm:block">
            <Link href="/login" className="px-4 py-2 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md hover:opacity-90 transition-opacity">
              Login
            </Link>
          </div>

          <button className="md:hidden p-2 rounded-md hover:bg-white/5 transition" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="w-6 h-6 text-slate-100" /> : <Menu className="w-6 h-6 text-slate-100" />}
          </button>

          {mobileOpen && (
            <div className="absolute top-16 right-4 w-56 bg-slate-900 border border-gray-800 p-4 rounded-xl shadow-2xl flex flex-col gap-2 md:hidden z-50">
              {[["/", "Home"], ["/courses", "Courses"], ["/about", "About"], ["/events", "BootCamp/Events"], ["/exclusive-batch", "Exclusive Batch"]].map(([href, label]) => (
                <Link key={href} href={href} className="text-white py-2 px-3 rounded hover:bg-white/10 transition" onClick={() => setMobileOpen(false)}>{label}</Link>
              ))}
              <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-2 text-center bg-white text-slate-900 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

/* ---------- PAGE ---------- */

export default function CodeMindClash() {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${body.className} min-h-screen bg-[#080810] text-gray-100 selection:bg-purple-600 selection:text-white overflow-x-hidden`}>
        <style>{`
          @keyframes shimmer { to { background-position: 200% center; } }
          @keyframes spin-slow { to { transform: rotate(360deg); } }
          @keyframes shine { 0% { transform: translateX(-120%) skewX(-12deg); } 55%, 100% { transform: translateX(520%) skewX(-12deg); } }
          @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
        `}</style>

        <Navbar />

        {/* ================= HERO ================= */}
        <header className="relative min-h-[92vh] pt-24 pb-16 flex flex-col items-center justify-center text-center px-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/40 via-blue-900/20 to-[#080810] border-b border-gray-800/50 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
          <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] h-[320px] md:w-[560px] md:h-[560px] bg-purple-600/15 rounded-full blur-[90px] md:blur-[130px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[220px] h-[220px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <Particles />
          <CursorGlow />

          {/* floating code symbols */}
          {[
            { s: "{ }", l: "7%", t: "28%", d: 7 },
            { s: "</>", l: "89%", t: "22%", d: 9 },
            { s: "O(n)", l: "5%", t: "72%", d: 8 },
            { s: "#include", l: "82%", t: "76%", d: 10 },
          ].map((x) => (
            <motion.span key={x.s} style={{ left: x.l, top: x.t }} animate={{ y: [0, -22, 0], rotate: [-5, 5, -5] }} transition={{ duration: x.d, repeat: Infinity, ease: "easeInOut" }} className="absolute hidden md:block font-mono text-lg text-purple-300/25" aria-hidden>
              {x.s}
            </motion.span>
          ))}

          <div className="relative z-10 flex flex-col items-center">
            {/* terminal chip */}
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-5 flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-900/80 border border-purple-500/30 text-purple-300 text-sm font-mono shadow-lg backdrop-blur-sm">
              <Terminal className="w-4 h-4" />
              <Typewriter text={'int main() { cout << "Welcome!"; }'} />
            </motion.div>

            {/* Grand Final badge */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-sm font-semibold text-amber-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
              </span>
              Grand Final
            </motion.div>

            {/* TITLE */}
            <h1 className={`${display.className} font-extrabold tracking-tight leading-[1.05]`}>
              <motion.span
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.25, ease }}
                className="block text-5xl sm:text-6xl lg:text-8xl bg-gradient-to-r from-white via-purple-300 to-blue-400 bg-clip-text text-transparent [animation:shimmer_6s_linear_infinite]"
                style={{ backgroundSize: "200% auto" }}
              >
                CodeMind Clash
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease }}
                className="mt-4 flex items-center justify-center gap-4 text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-200"
              >
                <span className="hidden sm:block h-px w-12 lg:w-20 bg-gradient-to-r from-transparent to-purple-400" />
                <span>with ByteCamp - 2026</span>
                <span className="hidden sm:block h-px w-12 lg:w-20 bg-gradient-to-l from-transparent to-purple-400" />
              </motion.span>
            </h1>

            {/* ORGANIZED BY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-5 backdrop-blur-sm"
            >
              <Image src="/ByteCamp logo.jpg" alt="ByteCamp BD" width={36} height={36} className="rounded-full" />
              <span className="text-left leading-tight">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">Organized by</span>
                <span className={`${display.className} text-base font-bold text-white`}>ByteCamp BD</span>
              </span>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }} className="mt-8 text-lg md:text-2xl text-gray-400 font-medium max-w-2xl px-4">
              A Battlefield of Logic, Speed, and Competitive Excellence.
            </motion.p>

            {/* registration is off: status badge instead of a button */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.05 }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-xl border border-gray-700 bg-gray-900/70 px-6 py-3 font-semibold text-gray-400">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Registration Closed
              </span>
              <a href="#grand-final" className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 px-6 py-3 font-semibold text-white transition hover:border-purple-300 hover:bg-purple-500/10">
                Grand Final দেখুন <ChevronDown className="h-5 w-5" />
              </a>
            </motion.div>
          </div>
        </header>

        {/* ================= CONTENT ================= */}
        <div className="max-w-6xl mx-auto px-4 py-16 space-y-24">

          {/* GRAND FINAL */}
          <motion.section
            id="grand-final"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-b from-gray-900/70 to-gray-900/20 p-8 md:p-12 backdrop-blur-md"
          >
            <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[30rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
              <motion.div variants={fadeInUp} className="text-center lg:text-left">
                <div className="mx-auto lg:mx-0 relative flex h-28 w-28 items-center justify-center">
                  <Confetti />
                  <span className="absolute inset-0 rounded-full border border-dashed border-amber-400/50 [animation:spin-slow_14s_linear_infinite]" />
                  <motion.span animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-3 rounded-full bg-amber-400/15" />
                  <motion.div animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} className="relative">
                    <Crown className="h-12 w-12 text-amber-300 drop-shadow-[0_0_14px_rgba(251,191,36,.7)]" />
                  </motion.div>
                </div>
                <h2 className={`${display.className} mt-6 text-4xl md:text-5xl font-extrabold text-amber-300`}>Grand Final</h2>
                <p className="mt-4 leading-relaxed text-gray-400">
                  নির্বাচিত প্রতিযোগীরা চূড়ান্ত প্রতিযোগিতায় অংশ নিয়ে <strong className="text-white">CMCB Champion</strong> হওয়ার জন্য লড়বে।
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {finalInfo.map(({ icon: Icon, label, value, note, tone }) => (
                  <Spot key={label} variants={fadeInUp} whileHover={{ y: -4 }} className="rounded-2xl border border-gray-800/80 bg-gray-950/60 p-5 transition-colors hover:border-amber-400/30">
                    <Icon className={`mb-3 h-6 w-6 ${tone}`} />
                    <div className="text-sm text-gray-500">{label}</div>
                    <div className="text-lg font-bold text-gray-100">{value}</div>
                    <div className="text-xs text-gray-400">{note}</div>
                  </Spot>
                ))}
              </div>
            </div>
          </motion.section>

          {/* FORMAT + LANGUAGES */}
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp} className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-4 text-purple-400 flex items-center gap-2">
                <Code className="w-6 h-6" /> Contest Format
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                প্রতিযোগিতায় অংশগ্রহণকারীদের প্রোগ্রামিং দক্ষতা, সমস্যা সমাধানের ক্ষমতা এবং যৌক্তিক বিশ্লেষণী চিন্তাশক্তি যাচাই করা হবে। এ জন্য কোডিং চ্যালেঞ্জ ও মূল্যায়ন কার্যক্রম পরিচালনার লক্ষ্যে আধুনিক অনলাইন প্ল্যাটফর্ম ব্যবহার করা হবে।
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-purple-500" />
                  <span><strong>HackerRank Contest:</strong> Core programming and problem solving environment.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-amber-400" />
                  <span><strong>Finalists Only:</strong> নির্বাচিত প্রতিযোগীরাই Grand Final-এ অংশ নিতে পারবে।</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-4 text-purple-400 flex items-center gap-2">
                <Terminal className="w-6 h-6" /> Allowed Languages
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                প্রতিযোগীরা নিচে উল্লেখিত পেশাদার প্রোগ্রামিং ভাষাগুলোর মধ্যে থেকে নিজেদের পছন্দ অনুযায়ী ভাষা ব্যবহার করে প্রতিযোগিতার সমস্যা সমাধান করতে পারবে:
              </p>
              <div className="flex flex-wrap gap-3">
                {["C", "C++", "Python"].map((lang, li) => (
                  <motion.span key={lang} animate={{ y: [0, -5, 0] }} transition={{ duration: 3 + li * 0.5, repeat: Infinity, ease: "easeInOut" }} whileHover={{ y: -4, scale: 1.08 }} className="px-5 py-2.5 bg-gray-950 rounded-xl border border-gray-800 font-mono text-sm text-gray-300 hover:border-purple-500/60 hover:text-white transition-colors">
                    {lang}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.section>

          {/* RULES */}
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="bg-gray-900/30 p-8 md:p-12 rounded-3xl border border-red-900/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-red-400 flex items-center gap-3">
              <ShieldX className="w-8 h-8" /> Event Rules & Regulations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-gray-950/60 border border-gray-800 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,.12)] transition-all duration-300">
                <h4 className="text-lg font-bold text-gray-200 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Plagiarism & Copying
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  কোনো ধরনের কোড কপি করা বা কোড শেয়ার করা সম্পূর্ণভাবে নিষিদ্ধ। অন্য কারো কোড ব্যবহার করলে বা প্লেজিয়ারিজম ধরা পড়লে সরাসরি প্রতিযোগিতা থেকে ডিসকোয়ালিফাই করা হবে। ByteCamp-এর AI-ভিত্তিক মনিটরিং সিস্টেম “ByCam” প্রতিটি সাবমিশন বিশ্লেষণ করবে এবং যেকোনো ধরনের অনিয়ম বা কপি করা কন্টেন্ট শনাক্ত করতে সক্ষম। তাই সকল অংশগ্রহণকারীকে কঠোরভাবে সতর্ক করা হচ্ছে যে তারা শুধুমাত্র নিজের দক্ষতার ভিত্তিতেই প্রতিযোগিতায় অংশগ্রহণ করবে।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gray-950/60 border border-gray-800 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,.12)] transition-all duration-300">
                <h4 className="text-lg font-bold text-gray-200 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> False Information
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Registration form-এ কোনো ধরনের ভুল বা মিথ্যা তথ্য (যেমন ভুল profile URL, fake identity বা ভুল HackerRank username) প্রদান করা যাবে না। সঠিক এবং যাচাইকৃত তথ্য প্রদান করা বাধ্যতামূলক। ভুল তথ্য প্রদান করলে সরাসরি registration বাতিল করা হবে এবং প্রয়োজনে অ্যাকাউন্ট টার্মিনেশন পর্যন্ত ব্যবস্থা নেওয়া হতে পারে। প্রতিযোগিতার স্বচ্ছতা ও ন্যায্যতা বজায় রাখতে ByteCamp এই নিয়ম কঠোরভাবে অনুসরণ করে।
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gray-950/60 border border-gray-800 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,.12)] transition-all duration-300 col-span-1 md:col-span-2">
                <h4 className="text-lg font-bold text-amber-400 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> Consequences of Misconduct
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  কোনো ধরনের অনিয়ম, নকল করা বা সিস্টেম পলিসি ভঙ্গ করলে তাৎক্ষণিকভাবে নিয়ম অনুযায়ী ইভেন্ট থেকে ব্ল্যাকলিস্ট করা হবে। ByteCamp-এর ভবিষ্যৎ যেকোনো ইভেন্টে অংশগ্রহণের সুযোগ স্থায়ীভাবে বাতিল করা হতে পারে। প্রতিযোগিতার ন্যায্যতা ও স্বচ্ছতা বজায় রাখতে সকল অংশগ্রহণকারীকে সর্বোচ্চ সততা ও নৈতিকতা বজায় রাখার জন্য কঠোরভাবে নির্দেশ দেওয়া হচ্ছে।
                </p>
              </div>
            </div>
          </motion.section>

          {/* PRIZES */}
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="space-y-12">
            <motion.div variants={fadeInUp} className="text-center max-w-xl mx-auto">
              <h2 className={`${display.className} text-3xl md:text-4xl font-extrabold text-amber-400 mb-3 flex justify-center items-center gap-3`}>
                <Trophy className="w-8 h-8" /> Grand Final Rewards
              </h2>
              <p className="text-sm text-gray-400">Hard work deserves ultimate recognition. Push your limits.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Top 5 */}
              <motion.div variants={fadeInUp} className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-b from-gray-900 via-gray-900/40 to-transparent p-8 text-center">
                <div className="pointer-events-none absolute inset-0 bg-amber-500/5 blur-xl" />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent [animation:shine_5s_ease-in-out_infinite]" />
                <div className="relative">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-950/30">
                    <Trophy className="h-7 w-7 text-amber-400" />
                  </div>
                  <h4 className="mb-2 text-xl font-bold text-amber-400">Top 5 Winners</h4>
                  <p className="mb-6 text-sm leading-relaxed text-gray-400">
                    Grand Final-এর <strong className="text-gray-200">Top 5 winners</strong>-দের জন্য থাকছে এক্সক্লুসিভ মেইন হেভি রিওয়ার্ডস!
                  </p>
                  <Podium />
                </div>
              </motion.div>

              {/* Special honours */}
              <motion.div variants={fadeInUp} className="rounded-2xl border border-purple-500/25 bg-gradient-to-b from-gray-900 via-gray-900/40 to-transparent p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-950/40">
                  <Sparkles className="h-7 w-7 text-purple-300" />
                </div>
                <h4 className="mb-2 text-xl font-bold text-purple-300">Every Finalist</h4>
                <p className="text-sm leading-relaxed text-gray-400">
                  Grand Final-এ পৌঁছানো প্রতিটি প্রতিযোগীর পারফরম্যান্সের জন্য থাকবে গ্যারান্টিড <strong className="text-gray-200">বিশেষ সম্মাননা (Special Honours) ও মিনি রিওয়ার্ডস</strong>।
                </p>
              </motion.div>
            </div>
          </motion.section>
        </div>

        {/* ================= FOOTER ================= */}
        <footer className="bg-gray-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Image src="/ByteCamp logo.jpg" alt="ByteCamp" width={32} height={32} className="rounded-lg" />
                  <span className="text-xl font-bold text-slate-100">ByteCamp</span>
                </div>
                <p className="text-sm">Let&apos;s build your dream and career without any obstacles.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-slate-100">Platform</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/courses" className="hover:text-white transition-colors">Courses</Link></li>
                  <li><Link href="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link href="/founder-coo" className="hover:text-white transition-colors">View Details our director</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-slate-100">Our Policy</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms and Conditions</Link></li>
                  <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund and Return Policy</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-slate-100">Categories</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/courses?category=skill-development" className="hover:text-white transition-colors">Skill Development</Link></li>
                  <li><Link href="/courses?category=education" className="hover:text-white transition-colors">Education</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-slate-100">Contact</h3>
                <p className="text-sm">bytecampskill@gmail.com</p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-slate-500 text-xs">
              <p>&copy; {new Date().getFullYear()} ByteCamp. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
