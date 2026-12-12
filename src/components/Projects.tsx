import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS, type ProjectItem } from "../data/projects";

interface ProjectsProps {
    projects?: ProjectItem[];
}

interface SelectedLightboxImage {
    url: string;
    title: string;
    alt: string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function Projects({ projects = PROJECTS }: ProjectsProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedImage, setSelectedImage] = useState<SelectedLightboxImage | null>(null);

    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const lastTriggerRef = useRef<HTMLElement | null>(null);

    const activeProject = projects[activeIndex] ?? projects[0];

    const openLightbox = (project: ProjectItem, triggerEl: HTMLElement) => {
        lastTriggerRef.current = triggerEl;
        setSelectedImage({
            url: project.imageURL,
            title: project.title,
            alt: project.imageAlt,
        });
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        requestAnimationFrame(() => {
            lastTriggerRef.current?.focus();
        });
    };

    useEffect(() => {
        if (!selectedImage) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeLightbox();
                return;
            }

            if (event.key === "Tab" && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedImage]);

    return (
        <section
            id="proyectos"
            className="py-24 md:py-32 bg-bg text-fg border-b border-border"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Encabezado editorial */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8 mb-12 md:mb-16"
                >
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted mb-3">
                            <span className="text-accent">01</span> / Proyectos
                        </p>
                        <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-fg">
                            Trabajo seleccionado
                        </h2>
                    </div>
                    <p className="font-mono text-xs text-muted max-w-sm leading-relaxed">
                        Aplicaciones Full-Stack e infraestructura en la nube construidas de extremo a
                        extremo.
                    </p>
                </motion.div>

                {/* Escritorio (lg+): Lista vertical + panel de vista previa */}
                <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Columna izquierda: lista interactiva */}
                    <div
                        className="lg:col-span-5 divide-y divide-border border-y border-border"
                        role="list"
                        aria-label="Lista de proyectos"
                    >
                        {projects.map((project, index) => {
                            const isActive = index === activeIndex;
                            return (
                                <div key={project.id} role="listitem">
                                    <button
                                        type="button"
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onFocus={() => setActiveIndex(index)}
                                        onClick={() => setActiveIndex(index)}
                                        aria-pressed={isActive}
                                        className={`w-full text-left py-7 px-2 transition-opacity duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                            isActive ? "opacity-100" : "opacity-35 hover:opacity-75"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-4 mb-2">
                                            <span
                                                className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                                                    isActive ? "text-accent" : "text-muted"
                                                }`}
                                            >
                                                {project.number}
                                            </span>
                                            <span className="font-mono text-xs text-muted">
                                                {project.tag}
                                            </span>
                                            {project.year && (
                                                <span className="font-mono text-xs text-muted">
                                                    ({project.year})
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-baseline justify-between gap-4">
                                            <h3 className="text-2xl xl:text-3xl font-bold tracking-tight text-fg">
                                                {project.title}
                                            </h3>
                                            <span
                                                aria-hidden="true"
                                                className={`font-mono text-sm transition-transform duration-300 ${
                                                    isActive
                                                        ? "text-accent translate-x-0"
                                                        : "text-subtle -translate-x-1"
                                                }`}
                                            >
                                                →
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* Columna derecha: panel sticky sin altura fija rígida */}
                    <div className="lg:col-span-7 lg:sticky lg:top-28">
                        <AnimatePresence mode="wait">
                            <motion.article
                                key={activeProject.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                                className="rounded-2xl border border-border bg-surface p-6"
                            >
                                <div className="mb-6">
                                    <button
                                        type="button"
                                        onClick={(e) => openLightbox(activeProject, e.currentTarget)}
                                        aria-label={`Ampliar captura de ${activeProject.title}`}
                                        className="group relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-border bg-bg cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                                    >
                                        <img
                                            src={activeProject.imageURL}
                                            alt={activeProject.imageAlt}
                                            width={1280}
                                            height={800}
                                            loading={activeIndex === 0 ? "eager" : "lazy"}
                                            className="object-cover object-top w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                        />
                                        <span className="pointer-events-none absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-bg/90 border border-border font-mono text-[11px] text-fg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                                            Ampliar ↗
                                        </span>
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                                    <div>
                                        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5">
                                            Problema
                                        </p>
                                        <p className="text-sm text-fg/90 leading-relaxed">
                                            {activeProject.problem}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5">
                                            Qué construí
                                        </p>
                                        <p className="text-sm text-fg/90 leading-relaxed">
                                            {activeProject.built}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {activeProject.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="font-mono text-xs px-2.5 py-1 rounded-md border border-border bg-bg text-muted hover:border-accent hover:text-accent transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
                                    {activeProject.projectURL && (
                                        <a
                                            href={activeProject.projectURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Ver ${activeProject.title} en ${activeProject.projectLabel} (abre en nueva pestaña)`}
                                            className="group inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent text-[#0B0B0C] text-sm font-semibold transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                        >
                                            <span>{activeProject.projectLabel}</span>
                                            <span
                                                aria-hidden="true"
                                                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            >
                                                ↗
                                            </span>
                                        </a>
                                    )}
                                    {activeProject.githubURL && (
                                        <a
                                            href={activeProject.githubURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Ver código de ${activeProject.title} en GitHub (abre en nueva pestaña)`}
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
                                </div>
                            </motion.article>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Móvil y Tablet (< lg): Tarjetas apiladas sin depender de hover */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
                    {projects.map((project, index) => {
                        const isLastOdd =
                            projects.length % 2 === 1 && index === projects.length - 1;
                        return (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.08,
                                ease: EASE_EDITORIAL,
                            }}
                            className={`rounded-2xl border border-border bg-surface p-5 flex flex-col ${
                                isLastOdd ? "md:col-span-2" : ""
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="font-mono text-xs text-accent">
                                    {project.number}
                                </span>
                                <span className="font-mono text-xs text-muted">{project.tag}</span>
                                {project.year && (
                                    <span className="font-mono text-xs text-muted">
                                        ({project.year})
                                    </span>
                                )}
                            </div>

                            <h3 className="text-xl font-bold tracking-tight text-fg mb-4">
                                {project.title}
                            </h3>

                            <button
                                type="button"
                                onClick={(e) => openLightbox(project, e.currentTarget)}
                                aria-label={`Ampliar captura de ${project.title}`}
                                className="group relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-border bg-bg mb-5 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                <img
                                    src={project.imageURL}
                                    alt={project.imageAlt}
                                    width={1280}
                                    height={800}
                                    loading={index === 0 ? "eager" : "lazy"}
                                    className="object-cover object-top w-full h-full"
                                />
                            </button>

                            <div className="space-y-3 mb-5 flex-1">
                                <div>
                                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1">
                                        Problema
                                    </p>
                                    <p className="text-sm text-fg/90 leading-relaxed">
                                        {project.problem}
                                    </p>
                                </div>
                                <div>
                                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1">
                                        Qué construí
                                    </p>
                                    <p className="text-sm text-fg/90 leading-relaxed">
                                        {project.built}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-border bg-bg text-muted"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4 mt-auto">
                                {project.projectURL && (
                                    <a
                                        href={project.projectURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Ver ${project.title} en ${project.projectLabel} (abre en nueva pestaña)`}
                                        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-accent text-[#0B0B0C] text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                    >
                                        <span>{project.projectLabel}</span>
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                {project.githubURL && (
                                    <a
                                        href={project.githubURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Ver código de ${project.title} en GitHub (abre en nueva pestaña)`}
                                        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-border text-fg text-sm font-medium hover:border-accent hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                    >
                                        <span>GitHub</span>
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                        );
                    })}
                </div>
            </div>

            {/* Lightbox accesible */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
                        onClick={closeLightbox}
                    >
                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="lightbox-title"
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                            className="relative max-w-5xl w-full bg-surface border border-border rounded-2xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between px-5 py-3.5 bg-bg border-b border-border">
                                <span
                                    id="lightbox-title"
                                    className="font-mono text-xs sm:text-sm text-fg truncate pr-4"
                                >
                                    {selectedImage.title}
                                </span>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={closeLightbox}
                                    aria-label="Cerrar previsualización"
                                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2}
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div className="p-3 sm:p-5 bg-bg/60 flex items-center justify-center">
                                <img
                                    src={selectedImage.url}
                                    alt={selectedImage.alt}
                                    width={1280}
                                    height={800}
                                    className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-lg"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

export default Projects;
