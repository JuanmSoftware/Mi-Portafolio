interface FooterProps {
    githubURL: string;
    linkedinURL: string;
}

function Footer({ githubURL, linkedinURL }: FooterProps) {
    return (
        <footer className="bg-bg text-muted border-t border-border">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-mono text-xs tracking-wide text-muted">
                    © 2026 juanmsoftware.com
                </p>

                <div className="flex items-center gap-2">
                    {githubURL && (
                        <a
                            href={githubURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub de Juan Martínez (abre en nueva pestaña)"
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center px-3 font-mono text-xs text-muted hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                            GitHub ↗
                        </a>
                    )}
                    {linkedinURL && (
                        <a
                            href={linkedinURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn de Juan Martínez (abre en nueva pestaña)"
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center px-3 font-mono text-xs text-muted hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                            LinkedIn ↗
                        </a>
                    )}
                </div>
            </div>
        </footer>
    );
}

export default Footer;
