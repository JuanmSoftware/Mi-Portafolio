import { motion } from "motion/react";

interface HeroProps {
    imagenURL: string;
}

const HEADLINE_LINES = ["Juan", "Martínez"];
const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function Hero({ imagenURL }: HeroProps) {
    return (
        <section
            id="top"
            className="relative min-h-screen bg-bg bg-grain text-fg flex flex-col justify-between pt-28 pb-8 md:pt-36 md:pb-12 border-b border-border overflow-hidden"
        >
            <div className="max-w-7xl mx-auto w-full px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end my-auto">
                {/* Columna principal: Titular + subtítulo mono + frase */}
                <div className="lg:col-span-8">
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: EASE_EDITORIAL }}
                        className="font-mono text-xs sm:text-sm text-muted tracking-wide mb-6 flex items-center gap-3"
                    >
                        <span
                            className="inline-block w-2 h-2 rounded-full bg-accent shrink-0"
                            aria-hidden="true"
                        />
                        <span>Desarrollador Full-Stack — React · TypeScript · Java · Spring Boot</span>
                    </motion.p>

                    <h1 className="text-[clamp(3.5rem,12vw,11rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-fg">
                        {HEADLINE_LINES.map((line, index) => (
                            <span key={line} className="block overflow-hidden pb-1">
                                <motion.span
                                    className="block"
                                    initial={{ y: "100%" }}
                                    animate={{ y: "0%" }}
                                    transition={{
                                        duration: 0.75,
                                        delay: index * 0.08,
                                        ease: EASE_EDITORIAL,
                                    }}
                                >
                                    {line}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.32, ease: EASE_EDITORIAL }}
                        className="mt-8 max-w-xl text-base md:text-lg text-muted leading-relaxed"
                    >
                        Construyo aplicaciones web y APIs robustas en Java Spring Boot y React,
                        priorizando la arquitectura limpia, la seguridad y el despliegue automatizado
                        en AWS.
                    </motion.p>
                </div>

                {/* Columna secundaria: sello tipográfico giratorio + ilustración */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35, ease: EASE_EDITORIAL }}
                    className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-6"
                >
                    {/* Sello tipográfico circular neutral */}
                    <div
                        className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center"
                        aria-hidden="true"
                    >
                        <svg
                            viewBox="0 0 120 120"
                            className="w-full h-full animate-spin-slow text-muted"
                        >
                            <defs>
                                <path
                                    id="hero-circle-text"
                                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                                />
                            </defs>
                            <text className="fill-current font-mono text-[9.2px] uppercase tracking-[0.18em]">
                                <textPath href="#hero-circle-text">
                                    Full-Stack · Java · React · AWS ·
                                </textPath>
                            </text>
                        </svg>
                        <span className="absolute w-2.5 h-2.5 rounded-full bg-accent" />
                    </div>

                    {/* Ilustración secundaria */}
                    <div className="relative rounded-2xl border border-border bg-surface p-4 w-44 sm:w-52 lg:w-64">
                        <img
                            src={imagenURL}
                            alt="Ilustración de desarrollador trabajando"
                            width={500}
                            height={500}
                            className="w-full h-auto object-contain opacity-90"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Indicador inferior de scroll */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE_EDITORIAL }}
                className="max-w-7xl mx-auto w-full px-6 md:px-10 pt-8 flex items-center justify-between text-xs font-mono text-muted"
            >
                <span>[ 00 / PORTAFOLIO ]</span>
                <a
                    href="#proyectos"
                    className="inline-flex items-center gap-2 min-h-[44px] text-fg hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                    <span>Explorar proyectos</span>
                    <span aria-hidden="true" className="text-accent">
                        ↓
                    </span>
                </a>
            </motion.div>
        </section>
    );
}

export default Hero;
