"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section id="contact" ref={ref} style={{ padding: "clamp(5rem, 10vw, 8rem) 0", background: "var(--surface)" }}>
            <div className="container">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--space-3)" }}>
                        Contact
                    </p>
                    <h2 style={{ fontSize: "var(--text-2xl)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "var(--space-4)" }}>
                        Let&apos;s work together
                    </h2>
                    <p style={{ fontSize: "var(--text-base)", color: "var(--text-muted)", maxWidth: 500, marginBottom: "var(--space-12)", lineHeight: 1.7 }}>
                        I&apos;m open to full-time roles, freelance contracts, and interesting collaborations. Drop me a message and I&apos;ll get back within 24 hours.
                    </p>
                </motion.div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-8)" }}>
                    {/* Info */}
                    <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginBottom: "var(--space-8)" }}>
                            {[
                                { icon: Mail, label: "Email", value: "prathamagg02@gmail.com", href: "mailto:prathamagg02@gmail.com" },
                                { icon: Phone, label: "Phone", value: "+91 98215 38980", href: "tel:+919821538980" },
                                { icon: MapPin, label: "Location", value: "Delhi, India", href: null },
                            ].map(({ icon: Icon, label, value, href }) => (
                                <div key={label} style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-4) var(--space-5)" }}>
                                    <div style={{ width: 40, height: 40, borderRadius: "var(--radius-md)", background: "var(--primary-hl)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                        <Icon size={18} color="var(--primary)" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
                                        {href ? (
                                            <a href={href} style={{ fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--text)", transition: "color 0.2s" }}
                                                onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                                                onMouseLeave={e => (e.currentTarget.style.color = "var(--text)")}
                                            >{value}</a>
                                        ) : (
                                            <span style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>{value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.form initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}
                        onSubmit={e => { e.preventDefault(); alert("Message sent! I'll get back to you soon."); }}
                        style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
                    >
                        {[
                            { id: "name", label: "Name", type: "text", placeholder: "Your full name" },
                            { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                        ].map(field => (
                            <div key={field.id}>
                                <label htmlFor={field.id} style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "var(--space-2)", color: "var(--text-muted)" }}>{field.label}</label>
                                <input id={field.id} type={field.type} placeholder={field.placeholder} required style={{
                                    width: "100%", padding: "var(--space-3) var(--space-4)",
                                    background: "var(--bg)", border: "1px solid var(--border)",
                                    borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)",
                                    color: "var(--text)", outline: "none",
                                    transition: "border-color 0.2s",
                                }}
                                    onFocus={e => (e.currentTarget.style.borderColor = "var(--primary)")}
                                    onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
                                />
                            </div>
                        ))}
                        <div>
                            <label htmlFor="message" style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "var(--space-2)", color: "var(--text-muted)" }}>Message</label>
                            <textarea id="message" rows={5} placeholder="Tell me about your project or role..." required style={{
                                width: "100%", padding: "var(--space-3) var(--space-4)",
                                background: "var(--bg)", border: "1px solid var(--border)",
                                borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)",
                                color: "var(--text)", outline: "none", resize: "vertical",
                                transition: "border-color 0.2s",
                            }}
                                onFocus={e => (e.currentTarget.style.borderColor = "var(--primary)")}
                                onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
                            />
                        </div>
                        <button type="submit" style={{
                            display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--space-2)",
                            background: "var(--primary)", color: "var(--bg)",
                            fontWeight: 700, fontSize: "var(--text-sm)",
                            padding: "var(--space-4) var(--space-6)", borderRadius: "var(--radius-lg)",
                            transition: "all 0.2s ease",
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = "var(--primary-hover)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.transform = "translateY(0)"; }}
                        >
                            <Send size={16} /> Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}