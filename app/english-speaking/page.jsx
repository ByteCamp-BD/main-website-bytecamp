"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import {
  Video,
  RotateCcw,
  Mic,
  ClipboardCheck,
  Presentation,
  Users,
  LifeBuoy,
  Check,
  Clock,
  Layers,
  BookOpen,
  EyeOff,
  UserRound,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"], display: "swap" });
const body = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600"], display: "swap" });

/* ✏️ ------------ EDIT HERE ------------ */
const COURSE = {
  name: "English Speaking",
  duration: "3 Months",
  fee: "1,500",
  feeIsTentative: true,
  enrollLink: "/", // enroll link ekhane bosao
};

// Instructor er chobi ready hole path dao, e.g. "/instructor.jpg". null thakle placeholder dekhabe.
const INSTRUCTOR = { name: "শীঘ্রই জানানো হবে", img: null, blur: true };

const semesters = [
  {
    id: "s1",
    label: "Semester 1",
    month: "প্রথম মাস",
    title: "Foundation",
    desc: "ভিত্তি তৈরি: উচ্চারণ, শব্দভান্ডার আর সহজ বাক্য দিয়ে শুরু।",
    modules: [
      { title: "Pronunciation Basics", points: ["Vowel & consonant sounds", "Word stress", "Commonly mispronounced words"] },
      { title: "Everyday Vocabulary", points: ["Daily-use words", "Phrases & expressions", "Word-to-sentence practice"] },
      { title: "Simple Sentences", points: ["Present, past & future basics", "Question making", "Common sentence patterns"] },
      { title: "Self Introduction", points: ["Introducing yourself", "Family, study & work", "Greetings & small talk"] },
    ],
  },
  {
    id: "s2",
    label: "Semester 2",
    month: "দ্বিতীয় মাস",
    title: "Conversation",
    desc: "কথোপকথন: শোনা, বোঝা আর স্বাভাবিকভাবে উত্তর দেওয়া।",
    modules: [
      { title: "Daily Conversation", points: ["Shopping, travel & restaurant", "Phone calls", "Role-play practice"] },
      { title: "Listening Skills", points: ["Understanding natural speed", "Dialogue practice", "Listen & respond"] },
      { title: "Grammar for Speaking", points: ["Tenses in conversation", "Prepositions & articles", "Fixing common mistakes"] },
      { title: "Question & Answer", points: ["Asking & answering smoothly", "Giving opinions", "Agreeing & disagreeing politely"] },
    ],
  },
  {
    id: "s3",
    label: "Semester 3",
    month: "তৃতীয় মাস",
    title: "Fluency",
    desc: "সাবলীলতা: আত্মবিশ্বাস নিয়ে গুছিয়ে কথা বলা।",
    modules: [
      { title: "Storytelling", points: ["Narrating events", "Linking words", "Describing people & places"] },
      { title: "Group Discussion", points: ["Expressing opinions", "Turn-taking", "Handling disagreement"] },
      { title: "Presentation & Public Speaking", points: ["Structuring a talk", "Body language", "Overcoming stage fear"] },
      { title: "Interview & Real-life English", points: ["Common interview questions", "Formal vs informal English", "Mock speaking test"] },
    ],
  },
];
/* ------------------------------------- */

const features = [
  { icon: Video, title: "Weekly Live Class", desc: "প্রতি সপ্তাহে লাইভ ক্লাস, সরাসরি প্রশ্ন করার সুযোগসহ।" },
  { icon: RotateCcw, title: "Upsolving Classes", desc: "যা বুঝতে সমস্যা হয়েছে, আলাদা ক্লাসে আবার পরিষ্কার করা হবে।" },
  { icon: Mic, title: "Practice Class", desc: "শুধু শোনা নয়, মুখে বলে প্র্যাকটিস করার জন্য আলাদা ক্লাস।" },
  { icon: ClipboardCheck, title: "Weekly Test", desc: "প্রতি ক্লাসের পর সাপ্তাহিক টেস্ট, নিজের উন্নতি নিজেই মাপুন।" },
  { icon: Presentation, title: "Slide Share", desc: "প্রতিটি ক্লাসের স্লাইড পাবেন, যখন খুশি রিভিশন দিন।" },
  { icon: Users, title: "1:1 Mentor Support", desc: "মেন্টরের সাথে ব্যক্তিগত গাইডলাইন ও ফিডব্যাক।" },
  { icon: LifeBuoy, title: "24 Hours Support", desc: "যেকোনো সময় সমস্যা জানান, প্রব্লেম সল্ভিং সাপোর্ট সবসময় খোলা।" },
];

const week = [
  { icon: Video, title: "Live Class", desc: "নতুন টপিক শেখা" },
  { icon: Mic, title: "Practice Class", desc: "মুখে বলে অনুশীলন" },
  { icon: ClipboardCheck, title: "Weekly Test", desc: "নিজেকে যাচাই" },
  { icon: RotateCcw, title: "Upsolving", desc: "ভুলগুলো ঠিক করা" },
];



const ease = [0.22, 1, 0.36, 1];

/* ---------- helpers ---------- */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Spot({ children, className = "" }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0C1218] transition-colors duration-300 hover:border-teal-400/40 ${className}`}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(300px circle at var(--x) var(--y), rgba(45,212,191,.16), transparent 60%)" }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* equalizer bars: speaking vibe */
function Wave() {
  return (
    <div className="flex h-6 items-end gap-[3px]" aria-hidden>
      {[0.5, 1, 0.7, 0.9, 0.4, 0.8, 0.6].map((h, i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.3, h, 0.3] }}
          transition={{ duration: 0.9 + i * 0.12, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-[3px] origin-bottom rounded-full bg-teal-300"
        />
      ))}
    </div>
  );
}

/* Interactive FAQ: click a question to reveal its answer */
const faqs = [
  {
    question: "Is this course for everyone?",
    answer: "হ্যাঁ। একদম Beginner থেকে শুরু করে যারা নিজেদের Spoken English আরও ভালো করতে চান—সবাই এই কোর্সে অংশ নিতে পারবেন।",
  },
  {
    question: "Do I need to know English before joining?",
    answer: "না। আগে থেকে ভালো ইংরেজি জানা বাধ্যতামূলক নয়। Basic vocabulary, pronunciation এবং simple sentence দিয়ে ধাপে ধাপে শেখানো হবে।",
  },
  {
    question: "Will there be live speaking practice?",
    answer: "হ্যাঁ। Live class-এর পাশাপাশি আলাদা speaking practice, role-play এবং conversation-based activities থাকবে।",
  },
  {
    question: "How will I track my progress?",
    answer: "প্রতি সপ্তাহে test, practice এবং mentor feedback-এর মাধ্যমে নিজের অগ্রগতি যাচাই করতে পারবেন।",
  },
  {
    question: "Will I get support outside the classes?",
    answer: "হ্যাঁ। কোর্স চলাকালে 1:1 mentor support এবং 24 hours support-এর ব্যবস্থা থাকবে।",
  },
];

function FAQSection() {
  const [activeFaq, setActiveFaq] = useState(-1);

  return (
    <section className="border-t border-white/10 px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            ByCam 
          </div>
          <h2 className={`${display.className} mt-5 text-3xl font-extrabold text-white sm:text-5xl`}>
            Ask anything about
            <span className="block bg-gradient-to-r from-teal-300 to-violet-300 bg-clip-text text-transparent">
              English Speaking Course
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            আপনার প্রশ্নটি বেছে নিন—ByteCamp AI Assistant সঙ্গে সঙ্গেই উত্তর দেবে।
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1117] shadow-[0_24px_80px_rgba(0,0,0,.35)]">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-violet-500 text-black shadow-lg shadow-teal-500/10">
                  <Mic className="h-5 w-5" />
                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#0B1117] bg-emerald-400" />
                </div>
                <div>
                  <p className="font-bold text-white">ByteCamp AI</p>
                  <p className="text-xs text-emerald-300">Course assistant · Online</p>
                </div>
              </div>
              <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                AI Mode
              </div>
            </div>

            <div className="min-h-[245px] space-y-5 px-5 py-6 sm:px-8">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-violet-500 text-xs font-black text-black">AI</div>
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-3">
                  <p className="text-sm leading-relaxed text-slate-200">
                    Assalamu Alaikum! 👋 আমি ByCam AI Assistant of ByteCamp BD। English Speaking Course সম্পর্কে কী জানতে চান? নিচের যেকোনো প্রশ্নে ক্লিক করুন।
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeFaq !== -1 && (
                  <motion.div
                    key={activeFaq}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-teal-400 px-4 py-3 text-sm font-medium text-slate-950">
                        {faqs[activeFaq].question}
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-violet-500 text-xs font-black text-black">AI</div>
                      <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-teal-400/20 bg-teal-400/[0.07] px-4 py-3">
                        <p className="mb-1 text-xs font-semibold text-teal-300">ByteCamp AI</p>
                        <p className="text-sm leading-relaxed text-slate-200">{faqs[activeFaq].answer}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-white/10 bg-black/10 px-5 py-5 sm:px-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Suggested questions
              </p>
              <div className="flex flex-wrap gap-2">
                {faqs.map((faq, index) => (
                  <motion.button
                    key={faq.question}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveFaq(index)}
                    className={`rounded-full border px-4 py-2.5 text-left text-sm transition-all duration-200 ${
                      activeFaq === index
                        ? "border-teal-300 bg-teal-400 text-slate-950 shadow-lg shadow-teal-500/10"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-teal-400/40 hover:bg-teal-400/10 hover:text-teal-200"
                    }`}
                  >
                    {faq.question}
                  </motion.button>
                ))}
              </div>
              <p className="mt-4 text-center text-[11px] text-slate-600">
                Select a question to see its answer · ByteCamp English Speaking Course
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InstructorPhoto({ className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-teal-900/60 via-[#0C1218] to-amber-900/30 ${className}`}>
      {INSTRUCTOR.img ? (
        <Image src={INSTRUCTOR.img} alt="Instructor" fill className={`object-cover ${INSTRUCTOR.blur ? "scale-110 blur-xl" : ""}`} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center blur-md">
          <UserRound className="h-2/3 w-2/3 text-teal-200/60" strokeWidth={1.2} />
        </div>
      )}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8 text-sm text-slate-200">
        <EyeOff className="h-4 w-4 text-teal-300" />
        ছবি শীঘ্রই প্রকাশ করা হবে
      </div>
    </div>
  );
}

/* ---------- navbar ---------- */

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease }} className="fixed z-50 w-full border-b border-gray-800 bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <Image src="/ByteCamp logo.jpg" alt="ByteCamp" width={40} height={40} className="rounded-lg" />
          <span className="text-xl font-bold text-slate-100">ByteCamp</span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="group relative"><span className="font-medium text-slate-200">হোম</span><span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-teal-400 transition-all group-hover:w-full" /></Link>
          <div className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
            <button className="flex items-center font-medium text-slate-200">ক্যাটাগরিজ <ChevronDown className="ml-1 h-4 w-4" /></button>
            {dropdownOpen && (
              <div className="absolute left-0 top-8 w-48 rounded-lg border border-gray-700 bg-gray-800 py-2 shadow-lg">
                <Link href="/courses?category=education" className="block px-4 py-2 text-slate-200 transition hover:bg-gray-700">এডুকেশন</Link>
                <Link href="/courses?category=skill-development" className="block px-4 py-2 text-slate-200 transition hover:bg-gray-700">স্কিল ডেভেলপমেন্ট</Link>
              </div>
            )}
          </div>
          <Link href="/about" className="group relative"><span className="font-medium text-slate-200">এবাউট</span><span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-teal-400 transition-all group-hover:w-full" /></Link>
          <Link href="/exclusive-batch" className="group relative"><span className="font-medium text-slate-200">এক্সক্লুসিভ ব্যাচ</span><span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-teal-400 transition-all group-hover:w-full" /></Link>
          <Link href="/events" className="group relative"><span className="font-medium text-slate-200">বুটক্যাম্প / ইভেন্টস</span><span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-teal-400 transition-all group-hover:w-full" /></Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/register" className="hidden rounded-lg bg-gradient-to-r from-teal-500 to-emerald-400 px-4 py-2 font-medium text-white shadow-md transition-opacity hover:opacity-90 sm:block">Register</Link>
          <Link href="/login" className="hidden rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-2 font-medium text-white shadow-md transition-opacity hover:opacity-90 sm:block">Login</Link>
          <button className="rounded-md p-2 transition hover:bg-white/5 md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="h-6 w-6 text-slate-100" /> : <Menu className="h-6 w-6 text-slate-100" />}
          </button>
          {mobileOpen && (
            <div className="absolute right-4 top-16 z-50 flex w-56 flex-col gap-2 rounded-xl border border-gray-800 bg-slate-900 p-4 shadow-2xl md:hidden">
              {[["/", "Home"], ["/courses", "Courses"], ["/about", "About"], ["/events", "BootCamp/Events"], ["/exclusive-batch", "Exclusive Batch"]].map(([h, l]) => (
                <Link key={h} href={h} className="rounded px-3 py-2 text-white transition hover:bg-white/10" onClick={() => setMobileOpen(false)}>{l}</Link>
              ))}
              <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-2 rounded-lg bg-white py-2 text-center font-medium text-slate-900">Login</Link>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

/* ---------- page ---------- */

export default function EnglishSpeakingCoursePage() {
  const [active, setActive] = useState(semesters[0].id);
  const [openModules, setOpenModules] = useState([]);
  const sem = semesters.find((s) => s.id === active);

  const toggleModule = (title) => {
    setOpenModules((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title]
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${body.className} min-h-screen overflow-x-hidden bg-[#070B0F] text-slate-300 selection:bg-teal-500 selection:text-black`}>
        <style>{`@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`}</style>
        <Navbar />

        {/* HERO */}
        <header className="relative overflow-hidden px-5 pb-20 pt-32">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 50% 25%, black 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 25%, black 20%, transparent 70%)" }} />
            <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="absolute right-0 top-56 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-semibold text-teal-300">
                <Wave /> ByteCamp Course
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.1, ease }} className={`${display.className} mt-6 text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl`}>
                {COURSE.name}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                ভুল হওয়ার ভয় ছেড়ে ইংরেজিতে কথা বলুন। লাইভ ক্লাস, প্র্যাকটিস আর মেন্টরের সাথে ৩ মাসে আত্মবিশ্বাসী ইংরেজি স্পিকার হয়ে উঠুন।
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }} className="mt-8 flex flex-wrap gap-3">
                <Link href={COURSE.enrollLink} className="rounded-xl bg-teal-400 px-7 py-3 font-bold text-black transition hover:bg-teal-300 hover:shadow-[0_0_30px_rgba(45,212,191,.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
                  এখনই ভর্তি হন
                </Link>
                <a href="#syllabus" className="rounded-xl border border-white/20 px-7 py-3 font-semibold text-white transition hover:border-teal-400 hover:bg-white/5">সিলেবাস দেখুন</a>
              </motion.div>

              <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {[["3", "Months"], ["3", "Semesters"], ["12", "Modules"]].map(([n, l]) => (
                  <div key={l}>
                    <dt className={`${display.className} text-3xl font-extrabold text-white`}>{n}</dt>
                    <dd className="text-sm text-slate-500">{l}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* course highlight card */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.9, ease }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-teal-500/25 via-transparent to-amber-500/15 blur-2xl" aria-hidden />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1117] p-7 shadow-2xl sm:p-9"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
                    <BookOpen className="h-4 w-4" /> Learn. Practice. Speak.
                  </div>
                  <h2 className={`${display.className} mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl`}>
                    Your journey to
                    <span className="block text-teal-300">confident English</span>
                    starts here.
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-slate-400">
                    Build your speaking skills step by step with live classes, guided practice and personal feedback.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <Mic className="h-5 w-5 text-teal-300" />
                      <p className="mt-3 font-semibold text-white">Speak confidently</p>
                      <p className="mt-1 text-xs text-slate-500">Practice every week</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <Users className="h-5 w-5 text-teal-300" />
                      <p className="mt-3 font-semibold text-white">Personal guidance</p>
                      <p className="mt-1 text-xs text-slate-500">Learn with mentor support</p>
                    </div>
                  </div>
                  <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                    <Wave />
                    <span className="text-sm text-slate-400">Make English a part of your everyday life.</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </header>

        {/* WHAT YOU GET */}
        <section className="px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className={`${display.className} max-w-xl text-3xl font-extrabold text-white sm:text-4xl`}>এই কোর্সে যা যা পাচ্ছেন</h2>
              <p className="mt-4 max-w-md text-slate-400">শুধু ক্লাস নয়, শেখা পাকা করার পুরো সিস্টেম একসাথে।</p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, desc }, i) => (
                <Reveal key={title} delay={(i % 3) * 0.1}>
                  <Spot className="h-full p-6">
                    <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3 + i * 0.35, repeat: Infinity, ease: "easeInOut" }} className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-400/10 text-teal-300 transition-all duration-300 group-hover:bg-teal-400 group-hover:text-black">
                      <Icon className="h-6 w-6" />
                    </motion.span>
                    <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-slate-400">{desc}</p>
                  </Spot>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WEEKLY RHYTHM */}
        <section className="border-t border-white/10 px-5 py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="text-center">
              <h2 className={`${display.className} text-3xl font-extrabold text-white sm:text-4xl`}>একটি সপ্তাহ কেমন কাটবে</h2>
              <p className="mt-4 text-slate-400">প্রতি সপ্তাহে একই ছন্দ, তাই অভ্যাস আপনাআপনি তৈরি হয়।</p>
            </Reveal>
            <div className="relative mt-14 grid gap-6 md:grid-cols-4">
              <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3, ease }} style={{ originX: 0 }} className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-teal-400/0 via-teal-400/60 to-teal-400/0 md:block" aria-hidden />
              {week.map(({ icon: Icon, title, desc }, i) => (
                <Reveal key={title} delay={i * 0.12} className="relative text-center">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-teal-400/40 bg-[#0C1218] text-teal-300 shadow-[0_0_24px_rgba(45,212,191,.15)]">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-teal-400 text-xs font-bold text-black">{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{title}</h3>
                  <p className="text-sm text-slate-500">{desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SYLLABUS: SEMESTERS + MODULES */}
        <section id="syllabus" className="border-t border-white/10 px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className={`${display.className} text-3xl font-extrabold text-white sm:text-4xl`}>সিলেবাস: সেমিস্টার ও মডিউল</h2>
              <p className="mt-4 max-w-xl text-slate-400">৩ মাস, ৩টি সেমিস্টার, প্রতিটিতে ৪টি মডিউল। সেমিস্টার বেছে নিয়ে ভেতরের মডিউলগুলো দেখুন।</p>
            </Reveal>

            {/* tabs */}
            <div role="tablist" className="mt-10 flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 sm:inline-flex">
              {semesters.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={active === s.id}
                  onClick={() => {
                    setActive(s.id);
                    setOpenModules([]);
                  }}
                  className={`relative whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-teal-300 ${active === s.id ? "text-black" : "text-slate-300 hover:text-white"}`}
                >
                  {active === s.id && <motion.span layoutId="semTab" className="absolute inset-0 rounded-xl bg-teal-400" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="relative">{s.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={sem.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-widest text-teal-300">{sem.month}</div>
                    <h3 className={`${display.className} mt-1 text-3xl font-extrabold text-white`}>{sem.title}</h3>
                    <p className="mt-2 text-slate-400">{sem.desc}</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {sem.modules.map((m, i) => (
                    <motion.div
                      key={m.title}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.5, ease }}
                    >
                      <Spot className="h-full">
                        <button
                          type="button"
                          aria-expanded={openModules.includes(m.title)}
                          onClick={() => toggleModule(m.title)}
                          className="flex w-full items-center justify-between gap-4 p-6 text-left"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-sm font-bold text-teal-300">{i + 1}</span>
                            <span>
                              <span className="block text-xs uppercase tracking-widest text-slate-500">Module {i + 1}</span>
                              <span className="mt-1 block font-semibold text-white">{m.title}</span>
                              <span className="mt-1 block text-xs text-slate-500">{m.points.length} topics included</span>
                            </span>
                          </span>
                          <motion.span
                            animate={{ rotate: openModules.includes(m.title) ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                            className="shrink-0 text-teal-300"
                          >
                            <ChevronDown className="h-5 w-5" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {openModules.includes(m.title) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease }}
                              className="overflow-hidden"
                            >
                              <ul className="space-y-3 border-t border-white/10 px-6 pb-6 pt-4">
                                {m.points.map((p) => (
                                  <li key={p} className="flex gap-2 text-sm text-slate-300">
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Spot>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* INSTRUCTOR */}
        <section className="border-t border-white/10 px-5 py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[320px_1fr]">
            <Reveal><InstructorPhoto className="aspect-[4/5] w-full" /></Reveal>
            <Reveal delay={0.15}>
              <div className="text-sm font-semibold uppercase tracking-widest text-teal-300">Your Instructor</div>
              <h2 className={`${display.className} mt-2 text-3xl font-extrabold text-white sm:text-4xl`}>{INSTRUCTOR.name}</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-slate-400">
                ইনস্ট্রাক্টরের পরিচয় ও ছবি খুব শীঘ্রই প্রকাশ করা হবে। ততদিন পর্যন্ত কোর্স সম্পর্কে যেকোনো প্রশ্ন থাকলে আমাদের জানান।
              </p>
            </Reveal>
          </div>
        </section>

        {/* PRICING */}
        <section className="px-5 pb-24 pt-8">
          <Reveal className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-teal-400/30 bg-gradient-to-b from-[#0C1A1C] to-[#0A1014] p-8 sm:p-12">
              <motion.div animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 6, repeat: Infinity }} className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-teal-500/25 blur-3xl" aria-hidden />
              <div className="relative grid gap-8 sm:grid-cols-[1fr_1.1fr] sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                    <Layers className="h-4 w-4 text-teal-300" /> Course Fee: ৳{COURSE.fee}
                    <span className="mx-1 text-slate-600">•</span>
                    <Clock className="h-4 w-4 text-teal-300" /> {COURSE.duration}
                  </div>
                  <h2 className={`${display.className} mt-3 text-2xl font-extrabold text-white`}>{COURSE.name}</h2>
                  <div className="mt-5 flex items-end gap-2">
                    <span className={`${display.className} text-6xl font-extrabold text-white`}>৳{COURSE.fee}</span>
                    <span className="pb-2 text-slate-400">/ পুরো কোর্স</span>
                  </div>
                  {COURSE.feeIsTentative && (
                    <span className="mt-3 inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">আপাতত ফি, পরিবর্তন হতে পারে</span>
                  )}
                  <Link href={COURSE.enrollLink} className="mt-8 block rounded-xl bg-teal-400 py-3.5 text-center font-bold text-black transition hover:bg-teal-300 hover:shadow-[0_0_30px_rgba(45,212,191,.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
                    এখনই ভর্তি হন
                  </Link>
                </div>

                <ul className="space-y-3">
                  {features.map((f, i) => (
                    <motion.li key={f.title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07 }} className="flex items-center gap-3 text-slate-200">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"><Check className="h-4 w-4" /></span>
                      {f.title}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FAQ - placed near the bottom, just above the poster and footer */}
        <FAQSection />

        {/* FOOTER */}
        <footer className="border-t border-gray-800 bg-gray-900 px-4 py-12 text-slate-400 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
              <div>
                <div className="mb-4 flex items-center space-x-2">
                  <Image src="/ByteCamp logo.jpg" alt="ByteCamp" width={32} height={32} className="rounded-lg" />
                  <span className="text-xl font-bold text-slate-100">ByteCamp</span>
                </div>
                <p className="text-sm">Let&apos;s build your dream and career without any obstacles.</p>
              </div>
              <div>
                <h3 className="mb-4 font-semibold text-slate-100">Platform</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/courses" className="transition-colors hover:text-white">Courses</Link></li>
                  <li><Link href="/about-us" className="transition-colors hover:text-white">About Us</Link></li>
                  <li><Link href="/founder-coo" className="transition-colors hover:text-white">View Details our director</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-semibold text-slate-100">Our Policy</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/terms-and-conditions" className="transition-colors hover:text-white">Terms and Conditions</Link></li>
                  <li><Link href="/refund-policy" className="transition-colors hover:text-white">Refund and Return Policy</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-semibold text-slate-100">Categories</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/courses?category=skill-development" className="transition-colors hover:text-white">Skill Development</Link></li>
                  <li><Link href="/courses?category=education" className="transition-colors hover:text-white">Education</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-semibold text-slate-100">Contact</h3>
                <p className="text-sm">bytecampskill@gmail.com</p>
              </div>
            </div>
            <div className="mt-8 border-t border-gray-800 pt-8 text-center text-xs text-slate-500">
              <p>&copy; {new Date().getFullYear()} ByteCamp. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
