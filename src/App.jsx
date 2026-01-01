import { useEffect } from "react";
import "./App.css";
import { useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./componants/Header";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";

function App() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/^\//, "") || "home";
    // map '/' -> 'home', '/services' -> 'services'
    const id = path === "" ? "home" : path;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location]);

  return (
    <div>
      <Header />

      <main>
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Service />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
