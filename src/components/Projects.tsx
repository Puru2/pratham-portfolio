"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Smartphone, Globe, ChevronRight } from "lucide-react";

const projects = [
    {
        title: "How's the Date",
        category: "Mobile · Social",
        type: "mobile",
        status: "Active",
        description: "A social storytelling app where users share and relive memorable dates. Built with Flutter (iOS/Android) and a Next.js web companion, powered by Firebase real-time backend.",
        tech: ["Flutter", "Firebase", "Firestore", "Next.js", "FCM"],
        color: "#4fb8c0",
    },
    {
        title: "My Office Guardian",
        category: "Mobile · Enterprise",
        type: "mobile",
        status: "Active",
        description: "Employee monitoring platform with attendance tracking, leave management, and focus analytics. Multi-role app for owners, managers, and attendants.",
        tech: ["Flutter", "Firebase", "Cloud Functions", "Dart"],
        color: "#6daa45",
    },
    {
        title: "ScreenSage",
        category: "Mobile · Productivity",
        type: "mobile",
        status: "Active",
        description: "A productivity app with a focus timer, app blocking, and detailed usage analytics. Helps users build mindful digital habits on iOS and Android.",
        tech: ["Flutter", "iOS Family Controls", "RevenueCat", "Firebase"],
        color: "#bb65ff",
    },
    {
        title: "Logit",
        category: "Mobile · Fitness",
        type: "mobile",
        status: "Active",
        description: "Event management and fitness tracking app with challenges, journey logging, and social accountability features.",
        tech: ["Flutter", "Firebase", "Firestore", "Dart"],
        color: "#fdab43",
    },
    {
        title: "ExamBro",
        category: "Web · EdTech",
        type: "web",
        status: "Active",
        description: "Learning management system for Class 11 & 12 students with video content, quizzes, progress tracking, and a clean study dashboard.",
        tech: ["Next.js", "React", "Prisma", "Supabase", "TypeScript"],
        color: "#5591c7",
    },
    {
        title: "PPMS",
        category: "Web · Business",
        type: "web",
        status: "Active",
        description: "Petrol Pump Management System — a full-stack business app with owner, manager, and attendant roles, inventory management, and financial reporting.",
        tech: ["Next.js", "Prisma", "PostgreSQL", "TypeScript", "Vercel"],
        color: "#dd6974",
    },
    {
        title: "Unit Converter Hub",
        category: "Web · Utility",
        type: "web",
        status: "Live",
        description: "A universal converter website covering unit conversions across 20+ categories and financial calculators, built for speed and SEO.",
        tech: ["Next.js", "React", "TypeScript", "Vercel"],
        color: "#e8af34",
    },
];

const filters = ["All", "Mobile", "Web"];

export default function Projects() {
    const [filter, setFilter] = useState("All");
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.1 });

    const filtered = projects.filter(p =>
        filter === "All" ? true : p.type === filter.toLowerCase()
    );

    return (
        <section id="projects" ref={ref} style={{ padding: "clamp(5rem, 10vw, 8rem) 0", background: "var(--surface)" }}>
            <div className="container">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--space-3)" }}>
                        Portfolio
                    </p>
                    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "var(--space-6)", marginBottom: "var(--space-10)" }}>
                        <h2 style={{ fontSize: "var(--text-2xl)", fontWeight: 800, letterSpacing: "-0.02em", maxWidth: 480 }}>
                            Things I&apos;ve built
                        </h2>
                        <div style={{ display: "flex", gap: "var(--space-2)" }}>
                            {filters.map(f => (
                                <button key={f} onClick={() => setFilter(f)} style={{
                                    padding: "var(--space-2) var(--space-4)", borderRadius: "var(--radius-full)",
                                    fontSize: "var(--text-sm)", fontWeight: 600,
                                    background: filter === f ? "var(--primary)" : "var(--surface-offset)",
                                    color: filter === f ? "var(--bg)" : "var(--text-muted)",
                                    border: "1px solid", borderColor: filter === f ? "var(--primary)" : "var(--border)",
                                    transition: "all 0.2s ease",
                                }}>{f}</button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div layout style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))",
                    gap: "var(--space-6)",
                }}>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((p, i) => (
                            <motion.article
                                key={p.title}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                                whileHover={{ y: -6 }}
                                style={{
                                    background: "var(--bg)", border: "1px solid var(--border)",
                                    borderRadius: "var(--radius-2xl)", padding: "var(--space-6)",
                                    cursor: "default", position: "relative", overflow: "hidden",
                                    transition: "box-shadow 0.25s ease",
                                }}
                                onMouseEnter={e => (e.currentTarget.style.boxShadow = "var(--shadow-lg)")}
                                onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
                            >
                                {/* Color accent bar */}
                                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color, borderRadius: "var(--radius-2xl) var(--radius-2xl) 0 0" }} />

                                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "var(--space-4)", marginTop: "var(--space-2)" }}>
                                    <div>
                                        <span style={{
                                            fontSize: "var(--text-xs)", fontWeight: 600, color: p.color,
                                            background: `${p.color}18`, padding: "2px 10px",
                                            borderRadius: "var(--radius-full)", marginBottom: "var(--space-2)", display: "inline-block"
                                        }}>{p.category}</span>
                                        <h3 style={{ fontSize: "var(--text-lg)", fontWeight: 800, letterSpacing: "-0.01em", marginTop: "var(--space-2)" }}>{p.title}</h3>
                                    </div>
                                    {p.type === "mobile" ? <Smartphone size={18} color="var(--text-faint)" /> : <Globe size={18} color="var(--text-faint)" />}
                                </div>

                                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "var(--space-5)" }}>{p.description}</p>

                                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-5)" }}>
                                    {p.tech.map(t => (
                                        <span key={t} style={{
                                            fontSize: "var(--text-xs)", fontWeight: 500, color: "var(--text-muted)",
                                            background: "var(--surface-offset)", padding: "var(--space-1) var(--space-3)",
                                            borderRadius: "var(--radius-full)", border: "1px solid var(--border)",
                                        }}>{t}</span>
                                    ))}
                                </div>

                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                    <span style={{
                                        fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)",
                                        display: "flex", alignItems: "center", gap: "4px",
                                    }}>
                                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--primary)", display: "inline-block" }} />
                                        {p.status}
                                    </span>
                                    <button style={{
                                        display: "flex", alignItems: "center", gap: "4px",
                                        fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--text-faint)",
                                        transition: "color 0.2s",
                                    }}
                                        onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                                        onMouseLeave={e => (e.currentTarget.style.color = "var(--text-faint)")}
                                    >
                                        Details <ChevronRight size={12} />
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}