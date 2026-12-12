import javareadyImage from "../assets/javaready.png";

export interface ProjectItem {
    id: string;
    number: string;
    title: string;
    tag: string;
    year?: string;
    problem: string;
    built: string;
    imageURL: string;
    imageAlt: string;
    stack: string[];
    projectURL: string;
    projectLabel: string;
    githubURL?: string;
}

export const PROJECTS: ProjectItem[] = [
    {
        id: "javaready",
        number: "01",
        title: "JavaReady — AWS AMI",
        tag: "[ Infraestructura · AWS ]",
        problem:
            "Desplegar una aplicación Java en EC2 implica instalar y configurar el servidor, el runtime y la base de datos a mano.",
        built:
            "Una AMI preconfigurada en Amazon Linux 2023 con Java 17, Tomcat 10 y MySQL, lista para desplegar aplicaciones Java en AWS EC2.",
        imageURL: javareadyImage,
        imageAlt:
            "Ilustración de la nube de AWS junto al logo de Java sobre un fondo tecnológico oscuro",
        stack: ["AWS EC2", "Java 17", "Tomcat 10", "Linux", "MySQL", "CloudWatch"],
        projectURL:
            "https://www.linkedin.com/posts/juan-camilo-martinez-985a5120b_aws-java-devops-ugcPost-7456100931533942784-rfvE/",
        projectLabel: "LinkedIn",
    },
    {
        id: "tempum",
        number: "02",
        title: "Tempum — Sistema de Reservas",
        tag: "[ Full-Stack ]",
        problem:
            "Personas y negocios que ofrecen cualquier tipo de servicio necesitan gestionar y programar sus citas de forma centralizada.",
        built:
            "Una aplicación web completa con calendario interactivo, panel de control de estadísticas de reserva (confirmadas y pendientes), listado de citas y autenticación de usuarios con seguridad JWT.",
        imageURL: "/images/tempum-preview.png",
        imageAlt: "Panel de Tempum con calendario de citas y estadísticas de reservas",
        stack: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Spring Boot",
            "Spring Security",
            "MySQL",
            "JWT",
        ],
        projectURL: "https://tempum.vercel.app/",
        projectLabel: "Web",
        githubURL: "https://github.com/JuanmSoftware/tempum",
    },
    {
        id: "agente-motor",
        number: "03",
        title: "Agente Motor — Gestión de Pólizas",
        tag: "[ Full-Stack ]",
        problem:
            "Los intermediarios de seguros de vehículos necesitan administrar el registro, la renovación y el control de sus pólizas vigentes.",
        built:
            "Una aplicación web integral con un panel de control interactivo para gestionar el registro, la renovación y el seguimiento de pólizas de seguros de vehículos.",
        imageURL: "/images/agente-motor-preview.png",
        imageAlt:
            "Panel de Agente Motor con el listado de pólizas de seguros de vehículos",
        stack: [
            "React",
            "JavaScript",
            "Vite",
            "Spring Boot",
            "JPA Hibernate",
            "SQLite",
        ],
        projectURL: "https://agentemotor.vercel.app/",
        projectLabel: "Web",
        githubURL: "https://github.com/JuanmSoftware/agentemotor",
    },
];
