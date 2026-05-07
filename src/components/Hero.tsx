"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, Mail, Phone } from "lucide-react";

export default function Hero() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;
        let animId: number;
        const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width, y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5, alpha: Math.random() * 0.4 + 0.1,
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(79, 184, 192, ${p.alpha})`;
                ctx.fill();
            });

            // Connect nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(79, 184, 192, ${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
    }, []);

    const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

    return (
        <section id="home" style={{ position: "relative", minHeight: "100dvh", display: "flex", alignItems: "center", overflow: "hidden" }}>
            <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.7 }} />

            {/* Glow blob */}
            <div style={{
                position: "absolute", top: "20%", right: "10%", width: "40vw", height: "40vw",
                maxWidth: 600, maxHeight: 600,
                background: "radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)",
                borderRadius: "50%", pointerEvents: "none",
            }} />

            <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "var(--space-24)", paddingBottom: "var(--space-24)" }}>
                <motion.div
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
                    initial="hidden" animate="show"
                    style={{ maxWidth: 720 }}
                >
                    <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                        <span style={{
                            display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                            fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--primary)",
                            background: "var(--primary-hl)", padding: "var(--space-2) var(--space-4)",
                            borderRadius: "var(--radius-full)", marginBottom: "var(--space-6)",
                            border: "1px solid color-mix(in oklab, var(--primary) 20%, transparent)",
                        }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--primary)", display: "inline-block", animation: "pulse 2s infinite" }} />
                            Available for opportunities
                        </span>
                    </motion.div>

                    <motion.h1 variants={fadeUp} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} style={{
                        fontFamily: "var(--font-display)", fontSize: "var(--text-hero)",
                        fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05,
                        marginBottom: "var(--space-6)",
                    }}>
                        Pratham<br />
                        <span style={{ color: "var(--primary)" }}>Aggarwal</span>
                    </motion.h1>

                    <motion.p variants={fadeUp} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{
                        fontSize: "var(--text-lg)", color: "var(--text-muted)", maxWidth: 560,
                        marginBottom: "var(--space-8)", lineHeight: 1.7,
                    }}>
                        Full-Stack Software Developer crafting high-performance mobile apps for iOS & Android and scalable web experiences with Flutter, Firebase & React.
                    </motion.p>

                    <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{
                        display: "flex", flexWrap: "wrap", gap: "var(--space-3)", marginBottom: "var(--space-10)",
                        fontSize: "var(--text-sm)", color: "var(--text-muted)",
                    }}>
                        {[{ icon: MapPin, text: "Delhi, India" }, { icon: Mail, text: "prathamagg02@gmail.com" }, { icon: Phone, text: "+91 98215 38980" }].map(({ icon: Icon, text }) => (
                            <span key={text} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                                <Icon size={14} color="var(--primary)" /> {text}
                            </span>
                        ))}
                    </motion.div>

                    <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
                        <a href="#projects" style={{
                            display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                            background: "var(--primary)", color: "var(--bg)", fontWeight: 700,
                            fontSize: "var(--text-sm)", padding: "var(--space-3) var(--space-6)",
                            borderRadius: "var(--radius-lg)", boxShadow: "0 0 24px var(--primary-glow)",
                            transition: "all var(--transition)",
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = "var(--primary-hover)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.transform = "translateY(0)"; }}
                        >
                            View My Work
                        </a>
                        <a href="#contact" style={{
                            display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                            border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600,
                            fontSize: "var(--text-sm)", padding: "var(--space-3) var(--space-6)",
                            borderRadius: "var(--radius-lg)", transition: "all var(--transition)",
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--primary)"; e.currentTarget.style.color = "var(--primary)"; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}
                        >
                            Get in Touch
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{
                position: "absolute", bottom: "var(--space-8)", left: "50%", transform: "translateX(-50%)",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)",
                color: "var(--text-faint)", fontSize: "var(--text-xs)",
                animation: "bounce 2s infinite",
            }}>
                <ArrowDown size={18} />
            </motion.a>

            <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
      `}</style>
        </section>
    );
}