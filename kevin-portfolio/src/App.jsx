import { useEffect } from "react";
import BackgroundGlow from "./components/BackgroundGlow.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Resume from "./components/Resume.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    const root = document.documentElement;
    let timer;
    const onScroll = () => {
      root.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => root.classList.remove("is-scrolling"), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      root.classList.remove("is-scrolling");
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-emerald-500 selection:text-slate-50 dark:bg-slate-950 dark:text-slate-100 dark:selection:text-slate-950">
      <BackgroundGlow />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Resume />
        </main>
        <Footer />
      </div>
    </div>
  );
}
