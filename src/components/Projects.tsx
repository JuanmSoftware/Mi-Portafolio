import { useState } from "react";

interface Project {
    title: string;
    description: string;
    imageURL: string;
    technologies: string[];
    projectURL: string;
    githubURL: string;
}

interface ProjectsProps {
    projects: Project[];
}

function Projects({ projects }: ProjectsProps) {
    const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

    return (
        <section className="py-20 px-8 bg-white">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-thin text-gray-900 mb-3">Mis Proyectos</h2>
                    <p className="text-gray-400">Proyectos en los que he trabajado</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div 
                            key={project.title} 
                            className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col border border-gray-100/50"
                        >
                            {/* Contenedor de la imagen con efecto de Zoom y Fade */}
                            <div 
                                className="relative w-full h-48 overflow-hidden group cursor-zoom-in"
                                onClick={() => setSelectedImage({ url: project.imageURL, title: project.title })}
                            >
                                <img 
                                    src={project.imageURL} 
                                    alt={project.title} 
                                    className="object-cover object-top w-full h-full transition-transform duration-500 ease-out group-hover:scale-105" 
                                />
                                {/* Difuminado (gradiente) en la parte inferior de la imagen */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none" />
                                
                                {/* Overlay de hover con lupa */}
                                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="p-3 bg-white/90 text-gray-800 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
                                        </svg>
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="font-semibold text-gray-900 mb-2 text-lg">{project.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="px-2.5 py-1 bg-[#0a0a2e] text-white text-xs rounded-full font-medium tracking-wide">{tech}</span>
                                    ))}
                                </div>

                                <div className="flex gap-4 border-t border-gray-100 pt-4 mt-auto">
                                    {project.projectURL && (
                                        <a href={project.projectURL} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#0077b5] text-sm font-semibold transition-colors">
                                            {project.projectURL.includes("linkedin.com") ? "LinkedIn" : "Web"}
                                        </a>
                                    )}
                                    {project.githubURL && (
                                        <a href={project.githubURL} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black text-sm font-semibold transition-colors">
                                            GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox / Previsualizador de Imagen */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <div 
                        className="relative max-w-4xl w-full bg-[#12121e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-zoom-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Barra de cabecera tipo ventana */}
                        <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/5">
                            <span className="text-white/80 text-sm font-medium">{selectedImage.title}</span>
                            <button 
                                onClick={() => setSelectedImage(null)}
                                className="text-white/60 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
                                aria-label="Cerrar previsualización"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {/* Contenedor de la imagen con sombra profunda */}
                        <div className="p-3 bg-black/20 flex items-center justify-center">
                            <img 
                                src={selectedImage.url} 
                                alt={selectedImage.title} 
                                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Projects;