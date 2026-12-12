import { motion } from "motion/react";

interface StackItem {
    name: string;
    iconURL?: string;
    keepInvertedOnHover?: boolean;
}

interface StackCategory {
    id: string;
    number: string;
    title: string;
    items: StackItem[];
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const STACK_CATEGORIES: StackCategory[] = [
    {
        id: "frontend",
        number: "01",
        title: "Front-end",
        items: [
            {
                name: "React",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
            },
            {
                name: "TypeScript",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
            },
            {
                name: "JavaScript",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
            },
            {
                name: "HTML5",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
            },
            {
                name: "CSS",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
            },
            {
                name: "Tailwind CSS",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/tailwindcss/tailwindcss-original.svg",
            },
            {
                name: "Vite",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/vitejs/vitejs-original.svg",
            },
        ],
    },
    {
        id: "backend",
        number: "02",
        title: "Back-end",
        items: [
            {
                name: "Java",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
            },
            {
                name: "Spring Boot",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
            },
            {
                name: "Spring Security",
            },
            {
                name: "JPA/Hibernate",
            },
            {
                name: "Node.js",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
            },
        ],
    },
    {
        id: "data",
        number: "03",
        title: "Datos",
        items: [
            {
                name: "SQL",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
            },
            {
                name: "PL/SQL",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
            },
            {
                name: "MySQL",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
            },
            {
                name: "SQLite",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
            },
        ],
    },
    {
        id: "cloud-tools",
        number: "04",
        title: "Cloud y herramientas",
        items: [
            {
                name: "AWS",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
                keepInvertedOnHover: true,
            },
            {
                name: "Linux",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
            },
            {
                name: "Git",
                iconURL:
                    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
            },
        ],
    },
];

function About() {
    return (
        <section
            id="sobre-mi"
            className="py-24 md:py-32 bg-bg text-fg border-b border-border"
        >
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
                        <span className="text-accent">02</span> / Sobre mí
                    </p>
                    <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-fg">
                        Perfil y stack
                    </h2>
                </motion.div>

                {/* Rejilla de 12 columnas en escritorio */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
                    {/* Columna izquierda: bio editorial */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                        className="lg:col-span-5"
                    >
                        <p className="text-[clamp(1.25rem,2.3vw,1.9rem)] font-medium leading-[1.38] tracking-[-0.02em] text-fg max-w-[58ch]">
                            Mi nombre es Juan Martínez, ingeniero de software Full Stack. Desarrollo
                            desde APIs robustas en Java con Spring Boot hasta interfaces modernas
                            con React, y trabajo con infraestructura en la nube sobre AWS,
                            priorizando la arquitectura limpia, las buenas prácticas y la seguridad.
                        </p>
                    </motion.div>

                    {/* Columna derecha: stack agrupado */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {STACK_CATEGORIES.map((category, groupIndex) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.55,
                                    delay: groupIndex * 0.08,
                                    ease: EASE_EDITORIAL,
                                }}
                                className="rounded-2xl border border-border bg-surface p-6"
                            >
                                <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
                                    <h3 className="text-base font-bold tracking-tight text-fg">
                                        {category.title}
                                    </h3>
                                    <span className="font-mono text-xs text-accent">
                                        {category.number}
                                    </span>
                                </div>

                                <ul className="flex flex-wrap gap-2.5">
                                    {category.items.map((item, itemIndex) => (
                                        <motion.li
                                            key={item.name}
                                            initial={{ opacity: 0, y: 8 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.15 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: groupIndex * 0.08 + itemIndex * 0.04,
                                                ease: EASE_EDITORIAL,
                                            }}
                                            className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-bg text-muted hover:border-accent hover:text-fg hover:-translate-y-0.5 transition-all duration-200 focus-within:border-accent"
                                        >
                                            {item.iconURL && (
                                                <img
                                                    src={item.iconURL}
                                                    alt=""
                                                    aria-hidden="true"
                                                    width={16}
                                                    height={16}
                                                    loading="lazy"
                                                    className={`w-4 h-4 object-contain shrink-0 filter brightness-0 invert opacity-75 transition-all duration-200 ${
                                                        item.keepInvertedOnHover
                                                            ? "group-hover:brightness-100 group-hover:invert group-hover:hue-rotate-180 group-hover:opacity-100"
                                                            : "group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100"
                                                    }`}
                                                />
                                            )}
                                            <span className="font-mono text-xs leading-none">
                                                {item.name}
                                            </span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
