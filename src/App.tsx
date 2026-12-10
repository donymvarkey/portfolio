import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronUp,
  Copy,
  Download,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FluidSheet } from "./components/FluidSheet";
import {
  certifications,
  education,
  experiences,
  highlightsAtAGlance,
  navSections,
  personalProjects,
  profile,
  skillGroups,
  technicalWriting,
  type PersonalProject,
  type PersonalProjectCategory,
} from "./data/portfolio";

type FilterOption = "All" | PersonalProjectCategory;
const filterOptions: FilterOption[] = ["All", "Full Stack", "Web Apps", "Desktop & CLI"];

const springCrisp = { type: "spring" as const, bounce: 0, duration: 0.34 };

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem("portfolio-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  const [activeSection, setActiveSection] = useState<string>("overview");
  const navLockUntilRef = useRef<number>(0);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<PersonalProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [liveStatus, setLiveStatus] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navSections.map((s) => s.id);

    const updateActiveSection = () => {
      if (performance.now() < navLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const triggerY = 160;
      let current: string = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const releaseNavLock = () => {
      navLockUntilRef.current = 0;
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    window.addEventListener("wheel", releaseNavLock, { passive: true });
    window.addEventListener("touchstart", releaseNavLock, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("wheel", releaseNavLock);
      window.removeEventListener("touchstart", releaseNavLock);
    };
  }, []);

  const handleNavSelect = (id: string) => {
    setActiveSection(id);
    navLockUntilRef.current = performance.now() + 700;
  };

  const filteredProjects =
    selectedFilter === "All"
      ? personalProjects
      : personalProjects.filter((p) => p.category === selectedFilter);

  const handleCopy = async (value: string, field: "email" | "phone", label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setLiveStatus(`${label} copied to clipboard.`);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      setLiveStatus(`Unable to copy ${label.toLowerCase()}.`);
    }
  };

  const scrollToTop = () => {
    handleNavSelect("overview");
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      {/* Floating translucent chrome header */}
      <header className="sticky top-0 z-40">
        <div className="chrome-edge-mask pointer-events-none absolute inset-x-0 top-0 h-24" />
        <div className="relative mx-auto max-w-6xl px-4 pt-3 sm:px-6 lg:px-8">
          <div className="chrome-bar flex items-center justify-between gap-3 rounded-full px-3 py-2 sm:px-4">
            <a
              href="#overview"
              onClick={() => handleNavSelect("overview")}
              className="tactile-press flex min-w-0 items-center gap-2.5 rounded-full px-2 py-1"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--cta-bg)] text-xs font-semibold text-[var(--cta-text)]"
                aria-hidden="true"
              >
                DV
              </span>
              <span className="truncate text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                {profile.name}
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {navSections.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleNavSelect(item.id)}
                    className={`tactile-press relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={springCrisp}
                        className="absolute inset-0 z-0 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-control-hover)]"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} appearance`}
                className="tactile-press tactile-control inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-control)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-3.5 py-1.5 text-sm font-medium text-[var(--cta-text)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Mobile compact section switcher */}
          <nav
            aria-label="Sections"
            className="mt-2 flex gap-1.5 overflow-x-auto pb-1 md:hidden"
          >
            {navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavSelect(item.id)}
                  className={`tactile-press shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${isActive
                      ? "border-[var(--border-strong)] bg-[var(--chrome-bg)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)]"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="overflow-x-clip outline-none">
        {/* Hero / Overview */}
        <section
          id="overview"
          className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springCrisp}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>
                  {profile.currentRole} at {profile.currentCompany}
                </span>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-medium text-[var(--text-tertiary)]">
                  {profile.role} · {profile.disciplines.join(" · ")}
                </p>
                <h1 className="type-display max-w-3xl text-[var(--text-primary)]">
                  {profile.headline}
                </h1>
                <p className="type-body max-w-2xl text-[var(--text-secondary)]">
                  {profile.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#experience"
                  onClick={() => handleNavSelect("experience")}
                  className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--cta-text)]"
                >
                  <span>Explore Experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="tactile-press tactile-control inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>

                <a
                  href={profile.resumePath}
                  download
                  className="tactile-press tactile-control inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-control)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>

              <div className="grid gap-3 pt-4 sm:grid-cols-3">
                {highlightsAtAGlance.map((item) => (
                  <div
                    key={item.label}
                    className="surface-card rounded-2xl p-4"
                  >
                    <p className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[var(--text-secondary)]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Grounded At-a-Glance Profile Card (no stacked blur) */}
            <motion.aside
              aria-label="Profile details"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springCrisp, delay: prefersReducedMotion ? 0 : 0.06 }}
              className="surface-card rounded-[1.75rem] p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div>
                  <p className="type-kicker">Based in</p>
                  <p className="mt-1.5 flex items-center gap-2 text-base font-medium text-[var(--text-primary)]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <span>{profile.location}</span>
                  </p>
                </div>
                <span className="rounded-full bg-[var(--accent-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-text)]">
                  {profile.experienceSpan}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-tertiary)] uppercase">
                  Core Specialties
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "React Native",
                    "React.js",
                    "Node.js",
                    "TypeScript",
                    "PostgreSQL",
                    "AWS",
                  ].map((item) => (
                    <span
                      key={item}
                      className="surface-elevated rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-tertiary)] uppercase">
                  Direct Channels
                </p>

                <div className="surface-elevated flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="tactile-press flex min-w-0 items-center gap-3 text-sm font-medium text-[var(--text-primary)] hover:underline"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, "email", "Email address")}
                    aria-label="Copy email address"
                    className="tactile-press tactile-control inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        </section>

        {/* Experience Timeline */}
        <section
          id="experience"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="type-kicker">Experience</p>
            <h2 className="type-section-title mt-2 text-[var(--text-primary)]">
              Engineering across mobile, web, and distributed backends.
            </h2>
            <p className="type-body mt-3 text-[var(--text-secondary)]">
              Five engineering roles spanning public transit, sports booking, corporate food
              platforms, social networking, and logistics ERP.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            {experiences.map((exp) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={springCrisp}
                className="surface-card rounded-[1.5rem] p-6 sm:p-7"
              >
                <div className="grid gap-6 md:grid-cols-[13rem_1fr]">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono text-xs font-medium text-[var(--text-tertiary)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {exp.period}
                      </span>
                      {exp.current ? (
                        <span className="rounded-full bg-[var(--accent-bg)] px-2.5 py-0.5 text-[0.7rem] font-semibold text-[var(--accent-text)]">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {exp.company}
                    </p>
                    <p className="text-xs text-[var(--text-tertiary)]">{exp.location}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="type-body mt-2 text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>

                    {exp.highlights.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}

                    {exp.projects ? (
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {exp.projects.map((proj) => (
                          <div
                            key={proj.name}
                            className="surface-elevated flex flex-col justify-between rounded-2xl p-4"
                          >
                            <div>
                              <div>
                                <h4 className="text-base font-semibold text-[var(--text-primary)]">
                                  {proj.name}
                                </h4>
                                <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                                  {proj.context}
                                </p>
                              </div>

                              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                                {proj.points.map((pt) => (
                                  <li key={pt}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-control)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Personal Projects */}
        <section
          id="projects"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="type-kicker">Personal Projects</p>
              <h2 className="type-section-title mt-2 text-[var(--text-primary)]">
                Independent builds, tools, and open source.
              </h2>
              <p className="type-body mt-3 text-[var(--text-secondary)]">
                Side projects from GitHub — select any card to inspect architecture, stack, and links.
              </p>
            </div>

            {/* Segmented filter with interruptible spring indicator */}
            <div
              role="group"
              aria-label="Filter personal projects by category"
              className="surface-card inline-flex flex-wrap gap-1 self-start rounded-full p-1"
            >
              {filterOptions.map((option) => {
                const isSelected = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFilter(option)}
                    className={`tactile-press relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${isSelected
                        ? "text-[var(--cta-text)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={springCrisp}
                        className="absolute inset-0 z-0 rounded-full bg-[var(--cta-bg)]"
                      />
                    ) : null}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <motion.button
                key={project.id}
                type="button"
                layout={!prefersReducedMotion}
                transition={springCrisp}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                onClick={() => setSelectedProject(project)}
                className="surface-card interactive-card tactile-press group flex h-full flex-col justify-between rounded-[1.5rem] p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                      {project.category}
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-tertiary)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-xs font-medium text-[var(--text-tertiary)]">
                    {project.stack.slice(0, 3).join(" · ")}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-text)]">
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Skills, Education & Certifications */}
        <section
          id="skills"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="type-kicker">Technical Skills & Background</p>
            <h2 className="type-section-title mt-2 text-[var(--text-primary)]">
              Full-stack capability from UI craft to cloud infrastructure.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="surface-card rounded-[1.5rem] p-5"
              >
                <h3 className="text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="surface-elevated rounded-full px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <article className="surface-card rounded-[1.5rem] p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.05em]">
                  Education
                </h3>
              </div>
              <p className="mt-4 text-base font-semibold text-[var(--text-primary)]">
                {education.degree}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {education.institution}, {education.location}
              </p>
              <p className="mt-2 text-xs font-medium text-[var(--text-tertiary)]">
                {education.period}
              </p>
            </article>

            <article className="surface-card rounded-[1.5rem] p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
                <Award className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.05em]">
                  Certifications
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {cert.issuer} · {cert.year}
                    </p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="surface-card rounded-[1.5rem] p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
                <FileText className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.05em]">
                  Technical Writing Topics
                </h3>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-[var(--text-secondary)]">
                {technicalWriting.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Contact & Resume */}
        <section
          id="contact"
          className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"
        >
          <div className="surface-card rounded-[2rem] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="type-kicker">Get in Touch</p>
                <h2 className="type-section-title mt-2 text-[var(--text-primary)]">
                  Looking for an engineer who bridges UI craft and backend stability?
                </h2>
                <p className="type-body mt-3 max-w-xl text-[var(--text-secondary)]">
                  Reach out directly for senior mobile, full-stack, or product engineering
                  opportunities, or download a copy of my resume.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--cta-text)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Dony</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="tactile-press tactile-control inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Open Resume Sheet</span>
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--text-tertiary)]">LinkedIn</p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      /in/donymvarkey
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--text-tertiary)]">GitHub</p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      @donymvarkey
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.website}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--text-tertiary)]">Website</p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      {profile.websiteLabel}
                    </p>
                  </div>
                  <Globe className="h-4 w-4 text-[var(--text-tertiary)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.resumePath}
                  download
                  className="tactile-press tactile-control surface-elevated flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--text-tertiary)]">Resume PDF</p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      Download CV
                    </p>
                  </div>
                  <Download className="h-4 w-4 text-[var(--text-tertiary)]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--text-tertiary)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            {profile.name} · {profile.location}
          </p>
          <p>Built with React, TypeScript &amp; Motion springs</p>
        </div>
      </footer>

      {/* Scroll-to-top floating button */}
      <AnimatePresence>
        {showScrollTop ? (
          <motion.button
            type="button"
            aria-label="Scroll to top"
            onClick={scrollToTop}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            transition={springCrisp}
            className="scroll-top-button tactile-press"
          >
            <ChevronUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      {/* Project Detail Interactive Sheet */}
      <FluidSheet
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        eyebrow={
          selectedProject
            ? `${selectedProject.category} · ${selectedProject.status}`
            : undefined
        }
        title={selectedProject?.name ?? ""}
      >
        {selectedProject ? (
          <div className="space-y-5 pt-2">
            <p className="text-sm font-medium text-[var(--text-tertiary)]">
              {selectedProject.subtitle}
            </p>
            <p className="type-body text-[var(--text-secondary)]">
              {selectedProject.summary}
            </p>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--text-tertiary)] uppercase">
                Highlights
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--text-tertiary)] uppercase">
                Technologies
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="surface-elevated rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-press inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-4 py-2 text-sm font-semibold text-[var(--cta-text)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-press tactile-control inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)]"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{selectedProject.liveLabel ?? "Open Live"}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </FluidSheet>

      {/* Resume Preview Interactive Sheet */}
      <FluidSheet
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        eyebrow="Curriculum Vitae"
        title={`${profile.name} — Resume`}
        maxWidthClass="sm:max-w-4xl"
      >
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--text-secondary)]">
              Preview the PDF inline or open it in a dedicated browser tab.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer"
                className="tactile-press tactile-control inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Tab</span>
              </a>
              <a
                href={profile.resumePath}
                download
                className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--cta-text)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
            <iframe
              title="Dony M Varkey resume PDF"
              src={`${profile.resumePath}#toolbar=0&navpanes=0&scrollbar=1`}
              className="h-[60dvh] w-full"
            />
          </div>
        </div>
      </FluidSheet>
    </MotionConfig>
  );
}
