interface Technology {
    name: string;
    iconURL: string;
}

interface TechnologiesProps {
    technologies: Technology[];

}

function Technologies({ technologies }: TechnologiesProps) {
    return (
        <section className="py-20 px-8 bg-white">
            <div className="max-w-5xl mx-auto text-center">

                <p className="text-gray-400 uppercase tracking-widest text-sm mb-3">Stack</p>
                <h2 className="text-4xl font-thin text-gray-900 mb-16">Tecnologías que uso</h2>

                <div className="flex flex-wrap justify-center gap-6">
                    {technologies.map((tech) => (
                        <div key={tech.name} className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow w-28">
                            <img src={tech.iconURL} alt={tech.name} className="w-10 h-10" />
                            <span className="text-sm text-gray-600 font-medium">{tech.name}</span>
                            
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Technologies;