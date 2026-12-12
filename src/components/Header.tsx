import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV_ITEMS = [
    { id: "proyectos", number: "01", label: "Proyectos" },
    { id: "sobre-mi", number: "02", label: "Sobre mí" },
    { id: "contacto", number: "03", label: "Contacto" },
] as const;

function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");
    const [menuOpen, setMenuOpen] = useState(false);

    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const mobileNavRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 24);
            if (window.scrollY < 200) {
                setActiveSection("");
            }
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
            (el): el is HTMLElement => el !== null
        );

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                }
            },
            { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
                return;
            }

            if (event.key === "Tab" && mobileNavRef.current) {
                const focusables = mobileNavRef.current.querySelectorAll<HTMLElement>(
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
    }, [menuOpen]);

    const closeMenu = () => {
        setMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
    };

    return (
        <>
            <header
                className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
                    scrolled
                        ? "bg-bg/85 backdrop-blur-md border-b border-border"
                        : "bg-transparent border-b border-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
                    <a
                        href="#top"
                        className="inline-flex items-center gap-2.5 min-h-[44px] font-mono text-xs md:text-sm tracking-tight text-fg hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                        <span className="text-accent">[</span>
                        <span>JM</span>
                        <span className="text-accent">]</span>
                        <span className="hidden sm:inline text-muted ml-1">Juan Martínez</span>
                    </a>

                    <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`editorial-link inline-flex items-baseline gap-2 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                                        isActive ? "text-fg" : "text-muted hover:text-fg"
                                    }`}
                                >
                                    <span
                                        className={`font-mono text-xs ${
                                            isActive ? "text-accent" : "text-subtle"
                                        }`}
                                    >
                                        {item.number}
                                    </span>
                                    <span>{item.label}</span>
                                </a>
                            );
                        })}
                    </nav>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav"
                        aria-label="Abrir menú de navegación"
                        className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-fg border border-border rounded-full px-4 hover:border-accent hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        <span>Menú</span>
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        ref={mobileNavRef}
                        id="mobile-nav"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menú de navegación"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-50 bg-bg text-fg flex flex-col justify-between p-6 md:hidden"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-xs text-muted uppercase tracking-widest">
                                Navegación
                            </span>
                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={closeMenu}
                                aria-label="Cerrar menú de navegación"
                                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center font-mono text-xs uppercase tracking-widest text-fg border border-border rounded-full px-4 hover:border-accent hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                Cerrar
                            </button>
                        </div>

                        <nav aria-label="Menú móvil" className="flex flex-col gap-4 my-auto">
                            {NAV_ITEMS.map((item) => {
                                const isActive = activeSection === item.id;
                                return (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="min-h-[56px] flex items-baseline gap-4 border-b border-border pb-4 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                                    >
                                        <span
                                            className={`font-mono text-sm ${
                                                isActive ? "text-accent" : "text-muted group-hover:text-accent"
                                            }`}
                                        >
                                            {item.number}
                                        </span>
                                        <span className="text-4xl font-bold tracking-tight text-fg group-hover:text-accent transition-colors">
                                            {item.label}
                                        </span>
                                    </a>
                                );
                            })}
                        </nav>

                        <div className="font-mono text-xs text-muted flex items-center justify-between border-t border-border pt-4">
                            <span>Juan Martínez</span>
                            <span>Full-Stack</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Header;
