import React, { useLayoutEffect, useRef } from "react";
import "./App.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import amazing generated assets
import rocketImg from "./assets/rocket.png";
import astronautImg from "./assets/astronaut.png";
import marsImg from "./assets/mars.png";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Common scroll progress bar
      gsap.to(".progress-bar", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.1,
        },
      });

      // Section Fade ins
      const sections = gsap.utils.toArray(".section:not(.hero)");
      sections.forEach((section) => {
        gsap.from(section.querySelectorAll("h2, p"), {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Hero Animation (on load)
      const tlHero = gsap.timeline();
      tlHero.from(".hero h1", { y: 60, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.2 })
            .from(".hero p", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.8")
            .from(".hero-glow", { scale: 0, opacity: 0, duration: 2, ease: "sine.out" }, "-=1.5");

      // Rocket Launch Animation
      gsap.to(".rocket-image", {
        y: () => -window.innerHeight * 1.5,
        scale: 0.8,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".launch",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
      // Add slight engine flicker to rocket
      gsap.to(".rocket-image", {
        filter: "drop-shadow(0 0 30px rgba(0, 150, 255, 0.8)) brightness(1.2)",
        repeat: -1,
        yoyo: true,
        duration: 0.1,
      });

      // Astronaut continuous floating
      gsap.to(".astronaut-image", {
        y: -40,
        rotation: 3,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Astronaut scroll scrubbed across space
      gsap.to(".astronaut-image", {
        x: '30vw',
        rotation: 20,
        ease: "none",
        scrollTrigger: {
          trigger: ".space",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Animated glowing orb in background
      gsap.to(".bg-glow-orb", {
        x: '20vw',
        y: '30vh',
        scale: 1.5,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Mars Landing Scale up (using real image)
      gsap.fromTo(".mars-image", 
        { scale: 0.3, opacity: 0, y: 100 },
        {
          scale: 1.2,
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".landing",
            start: "top bottom",
            end: "center center",
            scrub: 1.5,
          },
        }
      );

      // Explore Cards Stagger
      gsap.from(".card", {
        y: 80,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".explore",
          start: "top 60%",
        },
      });

      // Starfield extremely deep parallax
      gsap.to(".starfield", {
        y: "-15vh",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      
      // Secondary stars moving faster
      gsap.to(".starfield-fast", {
        y: "-40vh",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="app-container">
      <div className="bg-glow-orb orb-1"></div>
      <div className="bg-glow-orb orb-2"></div>
      <div className="starfield" />
      <div className="starfield-fast" />
      <div className="progress-bar" />

      {/* HERO */}
      <section className="section hero">
        <div className="hero-content">
          <div className="hero-glow"></div>
          <h1 className="glitch" data-text="Mission Mars">Mission Mars</h1>
          <p className="subtitle">An interactive journey beyond the stars.</p>
        </div>
        <div className="scroll-indicator">
          <span>Scroll down</span>
          <div className="arrow">↓</div>
        </div>
      </section>

      {/* LAUNCH */}
      <section className="section launch">
        <div className="text-content">
          <h2>Ignition Sequence</h2>
          <p>Leaving Earth behind. Engaging primary thrusters to escape Earth's gravity well.</p>
        </div>
        <img src={rocketImg} alt="Futuristic Rocket" className="rocket-image" />
      </section>

      {/* SPACE */}
      <section className="section space">
        <div className="text-content">
          <h2>The Deep Void</h2>
          <p>Drifting through the silent, majestic expanse of zero gravity. Nothing but stars for millions of miles.</p>
        </div>
        <img src={astronautImg} alt="Floating Astronaut" className="astronaut-image" />
      </section>

      {/* LANDING */}
      <section className="section landing">
        <div className="text-content">
          <h2>Orbital Entry</h2>
          <p>Approaching the rusty surface of the Red Planet. Prepare for atmospheric deceleration.</p>
        </div>
        <div className="mars-container">
          <img src={marsImg} alt="Mars Planet" className="mars-image" />
          <div className="mars-glow"></div>
        </div>
      </section>

      {/* EXPLORE */}
      <section className="section explore">
        <div className="text-content">
          <h2>Discover the Unknown</h2>
          <p>Uncover the mysteries that might hold the keys to humanity's next chapter.</p>
        </div>
        <div className="cards">
          <div className="card">
            <div className="card-bg-glow card-glow-1"></div>
            <div className="card-icon">💧</div>
            <h3>Subsurface Ice</h3>
            <p>Vast underground glaciers that could sustain colonies and provide fuel.</p>
          </div>
          <div className="card">
            <div className="card-bg-glow card-glow-2"></div>
            <div className="card-icon">🦠</div>
            <h3>Biological Traces</h3>
            <p>Microscopic clues embedded in sedimentary rock hinting at ancient life.</p>
          </div>
          <div className="card">
            <div className="card-bg-glow card-glow-3"></div>
            <div className="card-icon">🛰️</div>
            <h3>Vanguard AI</h3>
            <p>Our autonomous rovers tirelessly mapping the treacherous terrain.</p>
          </div>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="section conclusion">
        <div className="conclusion-content">
          <h1>A New Paradigm</h1>
          <p>Mars isn't just a destination.</p>
          <p className="highlight">It's our inevitable future.</p>
          <div className="footer-line">Simulation Complete</div>
        </div>
      </section>
    </div>
  );
}

export default App;