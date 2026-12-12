import { MotionConfig } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import heroImage from "./assets/hero.png";

const GITHUB_URL = "https://github.com/JuanmSoftware";
const LINKEDIN_URL = "https://www.linkedin.com/in/juan-camilo-martinez-985a5120b/";

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <Header />
            <main>
                <Hero imagenURL={heroImage} />
                <Projects />
                <About />
                <Contact githubURL={GITHUB_URL} linkedinURL={LINKEDIN_URL} />
            </main>
            <Footer githubURL={GITHUB_URL} linkedinURL={LINKEDIN_URL} />
        </MotionConfig>
    );
}

export default App;
