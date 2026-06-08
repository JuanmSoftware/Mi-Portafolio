interface HeroProps {
 title: string;
 description: string;
 imagenURL: string;
 sunPiratesURL?: string;
}

function Hero ({ title, description, imagenURL, sunPiratesURL }: HeroProps) {
    return ( 
        <section className="relative min-h-screen bg-[#05051d] flex items-center overflow-hidden">

            {/* Background Sun Pirates Emblem */}
            {sunPiratesURL && (
                <div className="absolute -top-16 -left-16 md:-top-28 md:-left-28 w-80 h-80 md:w-96 md:h-96 opacity-25 pointer-events-none select-none z-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="w-full h-full animate-spin-slow">
                        <img 
                            src={sunPiratesURL} 
                            alt="Sun Pirates Sun Logo" 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(239,68,68,0.4)] mix-blend-screen"
                        />
                    </div>
                </div>
            )}

        {/* Contenedor centrado */}
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center w-full z-10 gap-12">

        {/* Columna izquierda */}
        <div className="flex-1">
            <h1 className="text-7xl md:text-8xl font-light text-white mb-8 tracking-tight">
                {title.split("").map((char, index) => (
                    <span 
                        key={index} 
                        className="animate-letter" 
                        style={{ animationDelay: `${index * 0.06}s` }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </h1>
            <p className="text-slate-300 text-lg max-w-lg leading-relaxed font-light animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                {description}
            </p>
        </div>

        {/* Columna derecha */}
        <div className="flex-1 flex justify-center animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
            <div className="animate-float">
                <img 
                src={imagenURL}
                alt="Developer Illustration"
                className="w-[320px] sm:w-[420px] md:w-[500px] drop-shadow-2xl filter hue-rotate-[75deg] saturate-[1.6]"
                />
            </div>
        </div>
        
        </div>

        {/* Curva Inferior */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg 
                viewBox="0 0 1440 80" 
                preserveAspectRatio="none" 
                xmlns="http://www.w3.org/2000/svg" 
                className="relative block w-full h-[80px]"
            >
            <path 
            d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z"
            fill="white"
            />
            </svg>
        </div>


    </section>
     );
}

export default Hero;