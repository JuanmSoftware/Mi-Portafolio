import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface ContactProps {
    githubURL: string;
    linkedinURL: string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const EMAIL_USER = "juanmartinex2003";
const EMAIL_DOMAIN = "gmail";
const EMAIL_TLD = "com";

function Contact({ githubURL, linkedinURL }: ContactProps) {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<number | null>(null);

    const assembledEmail = `${EMAIL_USER}@${EMAIL_DOMAIN}.${EMAIL_TLD}`;

    useEffect(() => {
        return () => {
            if (timeoutRef.current !== null) {
                window.clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleCopyEmail = async () => {
        try {
            if (!navigator.clipboard?.writeText) return;
            await navigator.clipboard.writeText(assembledEmail);
            setCopied(true);
            if (timeoutRef.current !== null) {
                window.clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = window.setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            // Fallback silencioso: el enlace mailto permanece disponible
        }
    };

    return (
        <section id="contacto" className="py-24 md:py-32 bg-bg text-fg">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Encabezado editorial */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    className="border-b border-border pb-8 mb-12 md:mb-16"
                >
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted mb-3">
                        <span className="text-accent">03</span> / Contacto
                    </p>
                    <h2 className="text-[clamp(3rem,10vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-fg">
                        Hablemos.
                    </h2>
                </motion.div>

                {/* Bloque de email + acciones */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
                    className="flex flex-col gap-8"
                >
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
                            Correo directo
                        </p>
                        <a
                            href={`mailto:${assembledEmail}`}
                            aria-label="Enviar correo a Juan Martínez"
                            className="editorial-link group inline-flex items-baseline gap-3 text-[clamp(1.25rem,3.6vw,3rem)] font-bold tracking-tight text-fg hover:text-accent transition-colors break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                            <span>
                                <span>{EMAIL_USER}</span>
                                <span>@</span>
                                <span>{EMAIL_DOMAIN}</span>
                                <span>.</span>
                                <span>{EMAIL_TLD}</span>
                            </span>
                            <span
                                aria-hidden="true"
                                className="inline-block shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                            >
                                ↗
                            </span>
                        </a>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
                        className="flex flex-wrap items-center gap-4 pt-2"
                    >
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                copied
                                    ? "border-accent bg-accent text-[#0B0B0C] font-semibold"
                                    : "border-border bg-surface text-fg hover:border-accent hover:text-accent hover:scale-[1.02]"
                            }`}
                        >
                            <span>{copied ? "Copiado" : "Copiar email"}</span>
                        </button>

                        <span aria-live="polite" className="sr-only">
                            {copied ? "Email copiado al portapapeles" : ""}
                        </span>

                        {githubURL && (
                            <a
                                href={githubURL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Perfil de GitHub de Juan Martínez (abre en nueva pestaña)"
                                className="group inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-border text-fg text-sm font-medium hover:border-accent hover:text-accent transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                <span>GitHub</span>
                                <span
                                    aria-hidden="true"
                                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                >
                                    ↗
                                </span>
                            </a>
                        )}

                        {linkedinURL && (
                            <a
                                href={linkedinURL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Perfil de LinkedIn de Juan Martínez (abre en nueva pestaña)"
                                className="group inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-border text-fg text-sm font-medium hover:border-accent hover:text-accent transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                <span>LinkedIn</span>
                                <span
                                    aria-hidden="true"
                                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                >
                                    ↗
                                </span>
                            </a>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default Contact;
