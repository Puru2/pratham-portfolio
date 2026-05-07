"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Smartphone, Globe, Zap } from "lucide-react";

const stats = [
    { label: "Apps Built", value: "8+" },
    { label: "Platforms", value: "iOS · Android · Web" },
    { label: "Tech Stack", value: "Flutter · Firebase · Next.js" },
    { label: "Based In", value: "Delhi, India" },
];

const highlights = [
    { icon: Smartphone, title: "Mobile-First", desc: "Native iOS & Android apps using Flutter with smooth 60fps animations." },
    { icon: Globe, title: "Full-Stack Web", desc: "End-to-end web apps with Next.js, React, Prisma, and Supabase." },
    { icon: Zap, title: "Firebase Expert", desc: "Firestore, Auth, Cloud Functions, FCM — scalable cloud backends." },
    { icon: Code2, title: "Clean Code", desc: "BLoC pattern, repository architecture, and type-safe Dart & TypeScript." },
];

export default function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });

    const card = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

    return (
        <section id="about" ref={ref} style={{ padding: "clamp(5rem, 10vw, 8rem) 0" }}>
            <div className="container">
                <motion.div initial="hidden" animate={inView ? "show" : "hidden"}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>

                    <motion.p variants={card} transition={{ duration: 0.5 }} style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--space-3)" }}>
                        About Me
                    </motion.p>
                    <motion.h2 variants={card} transition={{ duration: 0.6 }} style={{ fontSize: "var(--text-2xl)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "var(--space-6)", maxWidth: 560 }}>
                        Building products that people actually use
                    </motion.h2>
                    <motion.p variants={card} transition={{ duration: 0.5 }} style={{ fontSize: "var(--text-base)", color: "var(--text-muted)", maxWidth: 640, lineHeight: 1.75, marginBottom: "var(--space-12)" }}>
                        I&apos;m Pratham Aggarwal, a full-stack developer from Delhi passionate about turning ideas into production-ready apps. I specialise in Flutter for cross-platform mobile development and Next.js for web, backed by Firebase cloud infrastructure. I&apos;m currently building multiple products spanning social storytelling, productivity, employee management, and edtech.
                    </motion.p>

                    {/* Stats strip */}
                    <motion.div variants={card} transition={{ duration: 0.5 }} style={{
                        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: "var(--space-4)", marginBottom: "var(--space-12)",
                    }}>
                        {stats.map(s => (
                            <div key={s.label} style={{
                                background: "var(--surface)", border: "1px solid var(--border)",
                                borderRadius: "var(--radius-xl)", padding: "var(--space-6)",
                            }}>
                                <div style={{ fontSize: "var(--text-lg)", fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--primary)", marginBottom: "var(--space-1)" }}>{s.value}</div>
                                <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{s.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Highlights grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
                        {highlights.map((h, i) => (
                            <motion.div key={h.title}
                                variants={card} transition={{ duration: 0.5, delay: i * 0.07 }}
                                style={{
                                    background: "var(--surface)", border: "1px solid var(--border)",
                                    borderRadius: "var(--radius-xl)", padding: "var(--space-6)",
                                    transition: "all 0.25s ease",
                                }}
                                whileHover={{ y: -4, boxShadow: "var(--shadow-md)" }}
                            >
                                <div style={{
                                    width: 40, height: 40, borderRadius: "var(--radius-md)",
                                    background: "var(--primary-hl)", display: "flex", alignItems: "center", justifyContent: "center",
                                    marginBottom: "var(--space-4)",
                                }}>
                                    <h.icon size={18} color="var(--primary)" />
                                </div>
                                <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, marginBottom: "var(--space-2)" }}>{h.title}</h3>
                                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.65 }}>{h.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}