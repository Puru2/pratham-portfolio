"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillGroups = [
    {
        title: "Mobile",
        skills: [
            { name: "Flutter / Dart", level: 95 },
            { name: "iOS (Swift/Xcode)", level: 72 },
            { name: "Android (Kotlin)", level: 68 },
            { name: "RevenueCat IAP", level: 80 },
        ],
    },
    {
        title: "Backend & Cloud",
        skills: [
            { name: "Firebase (Firestore, Auth, FCM)", level: 92 },
            { name: "Cloud Functions", level: 85 },
            { name: "Supabase", level: 75 },
            { name: "Prisma ORM", level: 80 },
        ],
    },
    {
        title: "Web",
        skills: [
            { name: "Next.js / React", level: 88 },
            { name: "TypeScript", level: 85 },
            { name: "PostgreSQL", level: 72 },
            { name: "Vercel Deployment", level: 90 },
        ],
    },
];

const tools = ["Git & GitHub", "VSCode", "Xcode", "Android Studio", "Figma", "Postman", "Firebase Console", "Vercel"];

export default function Skills() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.1 });

    return (
        <section id="skills" ref={ref} style={{ padding: "clamp(5rem, 10vw, 8rem) 0" }}>
            <div className="container">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--space-3)" }}>
                        Expertise
                    </p>
                    <h2 style={{ fontSize: "var(--text-2xl)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "var(--space-12)", maxWidth: 480 }}>
                        Skills & Technologies
                    </h2>
                </motion.div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-8)", marginBottom: "var(--space-12)" }}>
                    {skillGroups.map((group, gi) => (
                        <motion.div key={group.title}
                            initial={{ opacity: 0, y: 24 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: gi * 0.12 }}
                            style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-2xl)", padding: "var(--space-6)" }}
                        >
                            <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, marginBottom: "var(--space-6)", color: "var(--primary)" }}>{group.title}</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
                                {group.skills.map((s, i) => (
                                    <div key={s.name}>
                                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)", fontSize: "var(--text-sm)" }}>
                                            <span style={{ fontWeight: 500 }}>{s.name}</span>
                                            <span style={{ color: "var(--text-faint)", fontWeight: 600 }}>{s.level}%</span>
                                        </div>
                                        <div style={{ height: 6, background: "var(--surface-offset)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={inView ? { width: `${s.level}%` } : {}}
                                                transition={{ duration: 0.8, delay: gi * 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                                style={{ height: "100%", background: "var(--primary)", borderRadius: "var(--radius-full)" }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, marginBottom: "var(--space-4)", color: "var(--text-muted)" }}>Tools I Use Daily</h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                        {tools.map(t => (
                            <motion.span key={t}
                                whileHover={{ scale: 1.05 }}
                                style={{
                                    fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--text-muted)",
                                    background: "var(--surface)", border: "1px solid var(--border)",
                                    padding: "var(--space-2) var(--space-4)", borderRadius: "var(--radius-full)",
                                    cursor: "default", transition: "all 0.2s",
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.borderColor = "var(--primary)"; }}
                                onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
                            >{t}</motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}