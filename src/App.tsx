import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import heroImage from "./assets/hero.png";
import sunPiratesImage from "./assets/sun_pirates.png";
import javareadyImage from "./assets/javaready.png";
import tempumImage from "./assets/tempumvercel.png";
import agentemotorImage from "./assets/agentemotorpicture.png";

function App() {
    return (
        <div>
            <Hero
                title="Bienvenido"
                description="Mi nombre es Juan Martínez, ingeniero de software Full Stack. He trabajado en el desarrollo de diversos proyectos de software, desde APIs robustas en Java Spring Boot hasta interfaces modernas con React, priorizando siempre la arquitectura limpia y las buenas prácticas de desarrollo, e integrando prácticas DevOps con AWS para ofrecer soluciones digitales seguras, eficientes y totalmente automatizadas."
                imagenURL={heroImage}
                sunPiratesURL={sunPiratesImage}
            />

            <div className="bg-white">
                <Technologies
                    technologies={[
                        { name: "React", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                        { name: "TypeScript", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                        { name: "JavaScript", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                        { name: "HTML5", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                        { name: "CSS", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                        { name: "Tailwind", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
                        { name: "Node.js", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                        { name: "Java", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
                        { name: "Spring Boot", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
                        { name: "SQL", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                        { name: "AWS", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
                        { name: "Git", iconURL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                    ]}
                />
                <Projects
                    projects={[
                        {
                            title: "JavaReady — AWS AMI",
                            description: "Ambiente Java Production-Ready en AWS. AMI preconfigurada en Amazon Linux 2023 con Tomcat 10, Java 17 y MySQL, optimizada para desplegar aplicaciones de manera segura y automática en EC2.",
                            imageURL: javareadyImage,
                            technologies: ["AWS EC2", "Java 17", "Tomcat 10", "Linux", "MySQL", "CloudWatch"],
                            projectURL: "https://www.linkedin.com/posts/juan-camilo-martinez-985a5120b_aws-java-devops-ugcPost-7456100931533942784-rfvE/",
                            githubURL: ""
                        },
                        {
                            title: "Tempum — Sistema de Reservas",
                            description: "Aplicación web completa para la gestión y programación de citas orientada a personas y negocios que ofrecen cualquier tipo de servicio. Cuenta con un calendario interactivo, panel de control de estadísticas de reserva (confirmadas y pendientes), listado de citas y autenticación de usuarios con seguridad JWT.",
                            imageURL: tempumImage,
                            technologies: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "Spring Security", "MySQL", "JWT"],
                            projectURL: "https://tempum.vercel.app/",
                            githubURL: "https://github.com/JuanmSoftware/tempum"
                        },
                        {
                            title: "Agente Motor — Gestión de Pólizas",
                            description: "Aplicación web integral para la gestión y seguimiento de pólizas de seguros de vehículos. Diseñada para intermediarios de seguros, permite administrar el registro, renovación y control de pólizas vigentes a través de un panel de control interactivo.",
                            imageURL: agentemotorImage,
                            technologies: ["React", "JavaScript", "Vite", "Spring Boot", "JPA Hibernate", "SQLite"],
                            projectURL: "https://agentemotor.vercel.app/",
                            githubURL: "https://github.com/JuanmSoftware/agentemotor"
                        },
                    ]}
                />
            </div>
            <Footer 
                githubURL="https://github.com/JuanmSoftware" 
                linkedinURL="https://www.linkedin.com/in/juan-camilo-martinez-985a5120b/"
            />
        </div>
    );
}





export default App;