"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import { USER_DATA, TECHNOLOGIES, PROJECTS, NAV_LINKS, SOCIAL_LINKS } from "@/constants/data";

type Lang = "pt" | "en";

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icons = {
  linkedin: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  github: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  x: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
  instagram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  external: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  copy: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
};

// ─── Fade-up helper ───────────────────────────────────────────────────────────
const FadeUp = ({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ─── Section Heading ──────────────────────────────────────────────────────────
const SectionHeading = ({ label, title }: { label: string; title: string }) => (
  <FadeUp className="mb-16 md:mb-20">
    <span className="inline-block text-xs font-black uppercase tracking-[0.25em] text-zinc-400 mb-4 border border-zinc-200 px-3 py-1 rounded-full">
      {label}
    </span>
    <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 leading-none">{title}</h2>
    <div className="flex items-center gap-2 mt-4">
      <div className="h-0.5 w-8 bg-zinc-900 rounded-full" />
      <div className="h-0.5 w-3 bg-zinc-300 rounded-full" />
    </div>
  </FadeUp>
);

// ─── Social Button ────────────────────────────────────────────────────────────
const SocialButton = ({ link }: { link: (typeof SOCIAL_LINKS)[0] }) => {
  const Icon = Icons[link.icon as keyof typeof Icons];
  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.name}
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="w-11 h-11 flex items-center justify-center bg-white border border-zinc-200 rounded-2xl text-zinc-500 hover:text-zinc-900 hover:border-zinc-400 transition-colors shadow-sm"
    >
      <Icon />
    </motion.a>
  );
};

// ─── Project Card ─────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index }: { project: (typeof PROJECTS.pt)[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);

  const categoryColors: Record<string, string> = {
    "JavaScript / Web": "bg-yellow-50 text-yellow-700 border-yellow-200",
    "Game Dev / Godot": "bg-indigo-50 text-indigo-700 border-indigo-200",
    "Game Dev / Universidade": "bg-purple-50 text-purple-700 border-purple-200",
    "Game Dev / University": "bg-purple-50 text-purple-700 border-purple-200",
  };
  const catClass = categoryColors[project.category] ?? "bg-zinc-50 text-zinc-600 border-zinc-200";

  return (
    <FadeUp delay={index * 0.1}>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="group relative bg-white border border-zinc-100 rounded-3xl overflow-hidden h-full flex flex-col"
        whileHover={{ y: -6, boxShadow: "0 32px 64px -12px rgba(0,0,0,0.12)" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative h-44 overflow-hidden bg-zinc-50 border-b border-zinc-100 shrink-0">
          {project.image ? (
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl font-black text-zinc-200 tracking-tighter">
                {project.title.slice(0, 2).toUpperCase()}
              </span>
            </div>
          )}
          <span className={`absolute top-4 left-4 text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${catClass}`}>
            {project.category}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-xl font-black tracking-tight text-zinc-900 mb-2">{project.title}</h3>
          <p className="text-sm text-zinc-500 font-medium leading-relaxed mb-4 flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-bold text-zinc-600 bg-zinc-50 border border-zinc-100 px-3 py-1 rounded-full">{t}</span>
            ))}
          </div>
          <div className="flex gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-zinc-900 text-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl hover:bg-zinc-700 transition-colors">
                <Icons.external />{project.liveLabel}
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-zinc-200 text-zinc-700 text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl hover:border-zinc-400 transition-colors">
                <Icons.github />GitHub
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-100 text-zinc-400 text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl">
                {lang === "pt" ? "Em breve" : "Coming soon"}
              </span>
            )}
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-zinc-900"
          initial={{ width: "0%" }}
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </FadeUp>
  );
};

// ─── We need lang in ProjectCard — use a wrapper ──────────────────────────────
let lang: Lang = "pt";

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [currentLang, setCurrentLang] = useState<Lang>("pt");
  lang = currentLang;

  const t = USER_DATA[currentLang];
  const projects = PROJECTS[currentLang];
  const navLinks = NAV_LINKS[currentLang];

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Typewriter
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDeleting(false);
    setRoleIndex(0);
  }, [currentLang]);

  useEffect(() => {
    const current = t.roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % t.roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex, t.roles]);

  // Copy email — fixed for HTTP/localhost
  const [copied, setCopied] = useState(false);
  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(USER_DATA.email);
      } else {
        // Fallback for HTTP/localhost
        const textarea = document.createElement("textarea");
        textarea.value = USER_DATA.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9] text-zinc-900 selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      <Header lang={currentLang} setLang={setCurrentLang} />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section id="home" ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden pt-24">
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-200/40 rounded-full blur-[120px] pointer-events-none" />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-5xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-28 h-28 md:w-36 md:h-36 bg-zinc-100 rounded-full mx-auto mb-10 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center"
          >
            {/* Para usar sua foto: <img src="/avatar.png" alt="Fernando" className="w-full h-full object-cover" /> */}
            <span className="text-3xl font-black text-zinc-300">FP</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white border border-zinc-200 rounded-full px-4 py-2 mb-8 shadow-sm">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-zinc-500">{t.available}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] text-zinc-900 mb-4"
          >
            {USER_DATA.name.split(" ")[0]}<br />
            <span className="text-zinc-300">{USER_DATA.name.split(" ")[1]}</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.5 }}
            className="h-10 flex items-center justify-center mb-8">
            <span className="text-xl md:text-2xl font-bold text-zinc-500 font-mono">
              {displayed}<span className="animate-pulse ml-0.5 text-zinc-400">|</span>
            </span>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}
            className="text-zinc-500 max-w-lg mx-auto text-base md:text-lg font-medium leading-relaxed mb-10">
            {t.description}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a href="#projetos" className="inline-flex items-center gap-3 bg-zinc-900 text-white font-black text-sm uppercase tracking-widest px-8 py-4 rounded-2xl hover:bg-zinc-700 transition-all duration-300 shadow-lg shadow-zinc-900/20">
              {t.seeProjects}
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
            </a>
            <a href="#contato" className="inline-flex items-center gap-2 bg-white border-2 border-zinc-200 text-zinc-900 font-black text-sm uppercase tracking-widest px-8 py-4 rounded-2xl hover:border-zinc-400 transition-all duration-300">
              {t.contact}
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-3">
            {SOCIAL_LINKS.map((link) => <SocialButton key={link.name} link={link} />)}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">{t.scroll}</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} className="w-0.5 h-6 bg-zinc-300 rounded-full" />
        </motion.div>
      </section>

      {/* ── SOBRE ─────────────────────────────────────────────────────────── */}
      <section id="sobre" className="py-28 md:py-36 max-w-5xl mx-auto px-6">
        <SectionHeading label={t.whoAmI} title={t.aboutMe} />
        <div className="grid md:grid-cols-5 gap-8">
          <FadeUp className="md:col-span-3" delay={0.1}>
            <div className="bg-white border border-zinc-100 rounded-3xl p-8 md:p-10 shadow-sm h-full">
              <p className="text-xl md:text-2xl font-light leading-relaxed text-zinc-600">{t.about}</p>
            </div>
          </FadeUp>
          <div className="md:col-span-2 flex flex-col gap-6">
            <FadeUp delay={0.2}>
              <div className="bg-zinc-900 text-white rounded-3xl p-8 text-center shadow-lg shadow-zinc-900/15">
                <span className="text-6xl font-black block leading-none mb-1">1+</span>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">{t.experience}</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="bg-white border border-zinc-100 rounded-3xl p-7 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 mb-5">{t.stack}</p>
                <div className="grid grid-cols-2 gap-3">
                  {TECHNOLOGIES.slice(0, 6).map((t2, i) => (
                    <motion.div key={t2.name}
                      initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.05 }}
                      className="flex items-center gap-2.5 bg-zinc-50 border border-zinc-100 rounded-xl px-3 py-2.5">
                      <span className="text-xs font-black text-zinc-400 font-mono w-7 shrink-0">{t2.icon}</span>
                      <span className="text-sm font-bold text-zinc-700">{t2.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── PROJETOS ──────────────────────────────────────────────────────── */}
      <section id="projetos" className="py-28 md:py-36 bg-white border-y border-zinc-100">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading label={t.works} title={t.projects} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TICKER ────────────────────────────────────────────────────────── */}
      <section className="py-16 overflow-hidden border-b border-zinc-100 bg-[#FAFAF9]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap w-max"
        >
          {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
            <div key={i} className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-zinc-100 rounded-2xl shadow-sm">
              <span className="text-xs font-black font-mono text-zinc-400">{tech.icon}</span>
              <span className="text-sm font-bold text-zinc-700">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── CONTATO ───────────────────────────────────────────────────────── */}
      <section id="contato" className="py-28 md:py-36 max-w-5xl mx-auto px-6 text-center">
        <FadeUp>
          <span className="inline-block text-xs font-black uppercase tracking-[0.25em] text-zinc-400 mb-6 border border-zinc-200 px-3 py-1 rounded-full">
            {t.contact}
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 leading-none mb-6">
            {t.workTogether}<br /><span className="text-zinc-300">{t.together}</span>
          </h2>
          <p className="text-zinc-500 max-w-md mx-auto text-base md:text-lg font-medium mb-3">{t.contactDesc}</p>
          <p className="text-sm font-mono font-bold text-zinc-400 mb-10">{USER_DATA.email}</p>

          <motion.button
            onClick={handleCopyEmail}
            whileTap={{ scale: 0.97 }}
            className={`inline-flex items-center gap-3 font-black text-sm uppercase tracking-widest px-10 py-5 rounded-2xl transition-all duration-300 shadow-xl mb-12 ${
              copied ? "bg-emerald-500 text-white shadow-emerald-500/20" : "bg-zinc-900 text-white hover:bg-zinc-700 shadow-zinc-900/20"
            }`}
          >
            {copied ? <Icons.check /> : <Icons.copy />}
            {copied ? t.emailCopied : t.copyEmail}
          </motion.button>

          <div className="flex items-center justify-center gap-3">
            {SOCIAL_LINKS.map((link) => <SocialButton key={link.name} link={link} />)}
          </div>
        </FadeUp>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-zinc-100 py-8 px-6 max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="text-sm font-bold text-zinc-400">© 2026 {USER_DATA.name}. {currentLang === "pt" ? "Todos os direitos reservados." : "All rights reserved."}</span>
        <div className="flex gap-6">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors">{l.name}</a>
          ))}
        </div>
      </footer>
    </main>
  );
}