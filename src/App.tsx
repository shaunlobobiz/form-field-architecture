import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu as MenuIcon,
  Minus,
  Plus,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "./components/CinematicVideo";
import ContactDialog from "./components/ContactDialog";

gsap.registerPlugin(ScrollTrigger);

// Example endpoints. Replace with the studio's verified contact details before launch.
const STUDIO_EMAIL = "hello@formandfield.studio";
const WHATSAPP_LINK =
  "https://wa.me/?text=Hello%20FORM%20%2F%20FIELD%2C%20I%27d%20like%20to%20talk%20about%20a%20project.";

const menuItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Our process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Architecture & design",
    description:
      "We bring a clear point of view to space, material and light, shaping a strong idea into a buildable design.",
  },
  {
    title: "Residential construction",
    description:
      "Careful coordination and considered craft, grounded in a shared brief and attention to the smallest detail.",
  },
  {
    title: "Commercial construction",
    description:
      "Workplaces and public-facing spaces designed for real use, made with the same care as the first sketch.",
  },
  {
    title: "Structural engineering",
    description:
      "Loads, materials and tolerances resolved early, so the essential structure is as elegant as it is sound.",
  },
  {
    title: "Project development",
    description:
      "Feasibility, procurement and delivery aligned from the earliest conversation through to handover.",
  },
  {
    title: "Interior design",
    description:
      "A quieter, complementary layer of material, lighting and built-in detail to complete the whole.",
  },
];

const projectStudies = [
  {
    number: "01",
    name: "Lake House",
    category: "PRIVATE RESIDENCE",
    location: "Lakeside landscape / concept study",
    description:
      "A timber home shaped around long views, calm thresholds and a closer relationship with the water.",
    video:
      "https://videos.pexels.com/video-files/6008088/6008088-uhd_4096_2160_24fps.mp4",
    poster:
      "https://images.pexels.com/videos/6008088/pexels-photo-6008088.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
    credit: "Anastasia Shuraeva",
    creditUrl: "https://www.pexels.com/video/a-wooden-house-overseeing-the-lake-6008088/",
  },
  {
    number: "02",
    name: "Horizon House",
    category: "RESIDENTIAL DESIGN",
    location: "Garden setting / concept study",
    description:
      "A measured composition of stone, shade and glass that brings the landscape into everyday life.",
    video:
      "https://videos.pexels.com/video-files/38675652/16428547_3840_2160_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/38675652/architecture-blue-sky-contemporary-architecture-elegant-home-38675652.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/video/modern-luxury-villa-with-spacious-front-yard-38675652/",
  },
  {
    number: "03",
    name: "The Civic Frame",
    category: "STRUCTURAL STUDY",
    location: "Urban site / concept study",
    description:
      "An exploration of structure as architecture: honest materials, clear spans and purposeful assembly.",
    video:
      "https://videos.pexels.com/video-files/14134195/14134195-hd_1920_1080_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/14134195/pexels-photo-14134195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
    mobileVideo:
      "https://videos.pexels.com/video-files/14134195/14134195-sd_960_540_25fps.mp4",
    credit: "utopia 36",
    creditUrl: "https://www.pexels.com/video/building-crane-14134195/",
  },
];

const processStages = [
  {
    number: "01",
    title: "Concept",
    description: "We listen, question and establish the right ambition for the site.",
  },
  {
    number: "02",
    title: "Design",
    description: "Space, material and light take shape in a shared direction.",
  },
  {
    number: "03",
    title: "Engineering",
    description: "The details are resolved with buildability and performance in mind.",
  },
  {
    number: "04",
    title: "Construction",
    description: "A coordinated team turns a clear set of decisions into place.",
  },
  {
    number: "05",
    title: "Delivery",
    description: "We close the loop with a considered handover and a lasting result.",
  },
];

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <div className="section-label" data-reveal>
      <span>{number}</span>
      <span className="section-label__rule" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function ProjectShowcase({ onStartProject }: { onStartProject: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projectStudies[activeIndex];

  const changeProject = (direction: number) => {
    setActiveIndex((current) => {
      return (current + direction + projectStudies.length) % projectStudies.length;
    });
  };

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-section__inner">
        <SectionLabel number="03" children="Selected studies" />
        <div className="work-heading">
          <h2 className="section-heading" id="work-title" data-reveal>
            Architecture,
            <br />
            in its element.
          </h2>
          <p className="work-heading__note" data-reveal>
            Each project begins with a place, a purpose and the possibility of
            doing something better.
          </p>
        </div>

        <div className="project-stage" aria-live="polite">
          <div
            className="project-scene"
            key={activeProject.number}
            id="project-scene-panel"
            role="tabpanel"
            aria-label={`${activeProject.name} concept study`}
          >
            <CinematicVideo
              className="project-scene__film"
              src={activeProject.video}
              mobileSrc={activeProject.mobileVideo}
              poster={activeProject.poster}
              active
            />
            <div className="project-scene__shade" aria-hidden="true" />
            <div className="project-scene__topline">
              <span>FORM / FIELD</span>
              <span>{activeProject.number} / 03</span>
            </div>
            <div className="project-scene__content">
              <div className="project-scene__copy">
                <p className="project-scene__eyebrow">{activeProject.category}</p>
                <h3>{activeProject.name}</h3>
                <p className="project-scene__description">
                  {activeProject.description}
                </p>
              </div>
              <div className="project-scene__details">
                <span>LOCATION / CONTEXT</span>
                <p>{activeProject.location}</p>
                <button
                  className="project-scene__link"
                  type="button"
                  onClick={onStartProject}
                >
                  Discuss a similar brief <ArrowUpRight size={17} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="project-controls">
          <div className="project-controls__list" role="tablist" aria-label="Project studies">
            {projectStudies.map((project, index) => (
              <button
                className={`project-tab ${index === activeIndex ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="project-scene-panel"
                key={project.number}
                onClick={() => setActiveIndex(index)}
              >
                <span>{project.number}</span>
                <span>{project.name}</span>
              </button>
            ))}
          </div>
          <div className="project-controls__arrows">
            <span className="project-controls__count">
              0{activeIndex + 1} <span>/</span> 0{projectStudies.length}
            </span>
            <button
              className="icon-button icon-button--dark"
              type="button"
              aria-label="Previous project study"
              onClick={() => changeProject(-1)}
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              className="icon-button icon-button--dark"
              type="button"
              aria-label="Next project study"
              onClick={() => changeProject(1)}
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <p className="project-disclaimer">
          Project names and descriptions are concept studies. Film is licensed
          stock footage and is illustrative, not documentation of completed work.
        </p>
      </div>
    </section>
  );
}

function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(0);

  const openContact = () => {
    setMenuOpen(false);
    setContactOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 34);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !contactOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setContactOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const selector = contactOpen ? ".contact-dialog" : ".menu-overlay";
        const container = document.querySelector(selector);
        const focusable = container?.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"])',
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, contactOpen]);

  useEffect(() => {
    if (menuOpen) {
      window.requestAnimationFrame(() => firstMenuLinkRef.current?.focus());
    }
  }, [menuOpen]);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const updateProgress = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      return () => {
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
      };
    }

    const context = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 30,
        autoAlpha: 0,
        duration: 1.15,
        stagger: 0.12,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.to(".hero-film", {
        scale: 1.08,
        yPercent: 9,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 87%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((element) => {
        gsap.to(element, {
          yPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            scrub: true,
          },
        });
      }
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div className="site-shell" ref={appRef}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={progressRef} />
      </div>

      <header
        className={`site-header ${headerScrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-is-open" : ""}`}
      >
        <a
          className="wordmark"
          href="#home"
          aria-label="FORM / FIELD home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark__glyph" aria-hidden="true">
            <span />
            <span />
            <i />
          </span>
          <span className="wordmark__text">
            FORM / FIELD
            <small>ARCHITECTURE + BUILD</small>
          </span>
        </a>
        <div className="site-header__actions">
          <button className="header-cta" type="button" onClick={openContact}>
            Start a project <ArrowUpRight size={16} strokeWidth={1.6} />
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <MenuIcon size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <div
        className={`menu-overlay ${menuOpen ? "is-open" : ""}`}
        id="site-menu"
        aria-hidden={!menuOpen}
      >
        <div className="menu-overlay__inner">
          <div className="menu-overlay__intro">
            <span>EXPLORE FORM / FIELD</span>
            <span>DESIGN WITH INTENT. BUILD WITH CARE.</span>
          </div>
          <nav className="menu-nav" aria-label="Main navigation">
            {menuItems.map((item, index) => (
              <a
                className="menu-nav__link"
                href={item.href}
                key={item.label}
                tabIndex={menuOpen ? 0 : -1}
                ref={index === 0 ? firstMenuLinkRef : undefined}
                onClick={() => setMenuOpen(false)}
                style={{ "--link-index": index } as CSSProperties}
              >
                <span className="menu-nav__number">0{index + 1}</span>
                <span>{item.label}</span>
                <ArrowUpRight size={19} strokeWidth={1.3} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="menu-overlay__aside">
            <p>One connected team, from first line to final handover.</p>
            <button
              className="text-link text-link--light"
              type="button"
              onClick={openContact}
              tabIndex={menuOpen ? 0 : -1}
            >
              Begin a conversation <ArrowUpRight size={17} strokeWidth={1.6} />
            </button>
            <a href={`mailto:${STUDIO_EMAIL}`} tabIndex={menuOpen ? 0 : -1}>
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>
      </div>

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <CinematicVideo
            className="hero-film"
            src="https://videos.pexels.com/video-files/39105103/16638089_3840_2160_30fps.mp4"
            poster="https://images.pexels.com/videos/39105103/aerial-view-architecture-cinematic-lighting-interior-design-39105103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
            eager
            active
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow hero-copy__eyebrow">ARCHITECTURE / ENGINEERING / CONSTRUCTION</p>
            <h1 className="hero-title" id="hero-title">
              <span>FORM <i>/</i></span>
              <span>FIELD</span>
            </h1>
            <div className="hero-copy__bottom">
              <p>Architecture. Engineering. Construction. Built to last.</p>
              <div className="hero-actions">
                <a className="button button--light" href="#work">
                  Explore selected work <ArrowDownRight size={17} strokeWidth={1.6} />
                </a>
                <button className="text-link text-link--light" type="button" onClick={openContact}>
                  Start a project <ArrowUpRight size={17} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
          <a className="hero-scroll" href="#about" aria-label="Scroll to the introduction">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-scroll__line" aria-hidden="true" />
            <ArrowDown size={14} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </section>

        <section className="intro-scene" id="about" aria-labelledby="intro-title">
          <CinematicVideo
            className="intro-scene__film"
            src="https://videos.pexels.com/video-files/14134271/14134271-hd_1920_1080_25fps.mp4"
            mobileSrc="https://videos.pexels.com/video-files/14134271/14134271-sd_960_540_25fps.mp4"
            poster="https://images.pexels.com/videos/14134271/pexels-photo-14134271.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
            active
          />
          <div className="intro-scene__shade" aria-hidden="true" />
          <div className="intro-scene__content">
            <SectionLabel number="02" children="Our point of view" />
            <h2 className="intro-title" id="intro-title" data-reveal>
              VISION INTO
              <br />
              <span>STRUCTURE.</span>
            </h2>
            <div className="intro-scene__bottom" data-reveal>
              <p>
                From the first line to the final detail, design and construction
                move together. One clear intent, carried all the way through.
              </p>
              <a className="text-link text-link--light" href="#services">
                How we work <ArrowDownRight size={17} strokeWidth={1.6} />
              </a>
            </div>
          </div>
          <p className="scene-credit">FILM / UTOPIA 36, VIA PEXELS</p>
        </section>

        <ProjectShowcase onStartProject={openContact} />

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="services-section__inner">
            <div className="services-intro">
              <SectionLabel number="04" children="What we do" />
              <h2 className="section-heading" id="services-title" data-reveal>
                One line from
                <br />
                idea to handover.
              </h2>
              <p data-reveal>
                Architecture, engineering and construction, considered as one
                connected discipline.
              </p>
            </div>
            <div className="service-list" aria-label="Capabilities">
              {services.map((service, index) => {
                const isOpen = activeService === index;
                return (
                  <div className={`service-item ${isOpen ? "is-open" : ""}`} key={service.title}>
                    <button
                      className="service-item__trigger"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-description-${index}`}
                      onClick={() => setActiveService(isOpen ? null : index)}
                    >
                      <span className="service-item__number">0{index + 1}</span>
                      <span className="service-item__title">{service.title}</span>
                      <span className="service-item__icon" aria-hidden="true">
                        {isOpen ? <Minus size={18} strokeWidth={1.4} /> : <Plus size={18} strokeWidth={1.4} />}
                      </span>
                    </button>
                    <div
                      className="service-item__description"
                      id={`service-description-${index}`}
                      hidden={!isOpen}
                    >
                      <p>{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="services-orbit" aria-hidden="true">
            <span>DESIGN</span>
            <i />
            <span>MAKE</span>
            <i />
            <span>ENDURE</span>
          </div>
        </section>

        <section className="process-section" id="process" aria-labelledby="process-title">
          <div className="process-section__inner">
            <div className="process-header">
              <div>
                <SectionLabel number="05" children="Our process" />
                <h2 className="section-heading" id="process-title" data-reveal>
                  Clarity at
                  <br />
                  every stage.
                </h2>
              </div>
              <p data-reveal>
                Good work is a sequence of considered decisions. We keep the
                whole journey visible, from brief to handover.
              </p>
            </div>
            <div className="process-track">
              {processStages.map((stage) => (
                <article className="process-step" key={stage.number} data-reveal>
                  <span className="process-step__number">{stage.number}</span>
                  <span className="process-step__marker" aria-hidden="true" />
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </article>
              ))}
            </div>
            <div className="process-note">
              <span>ONE TEAM / FROM BEGINNING TO END</span>
              <span className="process-note__line" aria-hidden="true" />
              <span>NO LOST INTENT IN THE HAND-OFF</span>
            </div>
          </div>
        </section>

        <section className="assurance-scene" aria-labelledby="assurance-title">
          <CinematicVideo
            className="assurance-scene__film"
            src="https://videos.pexels.com/video-files/14143535/14143535-hd_1920_1080_25fps.mp4"
            mobileSrc="https://videos.pexels.com/video-files/14143535/14143535-sd_960_540_25fps.mp4"
            poster="https://images.pexels.com/videos/14143535/pexels-photo-14143535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
            active
          />
          <div className="assurance-scene__shade" aria-hidden="true" />
          <div className="assurance-scene__inner">
            <SectionLabel number="06" children="Why form / field" />
            <h2 className="assurance-title" id="assurance-title" data-reveal>
              GOOD WORK IS BUILT
              <br />
              IN THE DECISIONS.
            </h2>
            <div className="assurance-bottom" data-reveal>
              <p>
                The standard is set long before the finish. In the clarity of
                the drawings, the discipline on site and the care taken at each
                handover.
              </p>
              <div className="assurance-principles">
                <span>Buildability, considered early.</span>
                <span>Quality, never assumed.</span>
                <span>Clear responsibility, all the way through.</span>
              </div>
            </div>
          </div>
          <p className="scene-credit">FILM / UTOPIA 36, VIA PEXELS</p>
        </section>

        <section className="interior-section" aria-labelledby="interior-title">
          <div className="interior-section__copy">
            <SectionLabel number="07" children="A considered layer" />
            <p className="interior-overline" data-reveal>INTERIOR DESIGN / COMPLEMENTARY SERVICE</p>
            <h2 className="section-heading" id="interior-title" data-reveal>
              The final layer,
              <br />
              considered.
            </h2>
            <p className="interior-description" data-reveal>
              Material, light and built-in detail bring the larger architectural
              idea into daily life. Quiet by design, never an afterthought.
            </p>
            <button className="text-link text-link--dark" type="button" onClick={openContact}>
              Explore interior design <ArrowUpRight size={17} strokeWidth={1.6} />
            </button>
          </div>
          <div className="interior-section__visual" data-depth>
            <CinematicVideo
              className="interior-section__film"
              src="https://videos.pexels.com/video-files/38413576/16311811_2160_3840_30fps.mp4"
              poster="https://images.pexels.com/videos/38413576/architectural-detail-luxury-home-minimalist-design-modern-interior-38413576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630"
              active
            />
            <span className="interior-section__caption">MATERIAL / LIGHT / PROPORTION</span>
          </div>
        </section>

        <section className="contact-scene" id="contact" aria-labelledby="contact-title">
          <CinematicVideo
            className="contact-scene__film"
            src="https://videos.pexels.com/video-files/14134288/14134288-hd_1920_1080_25fps.mp4"
            mobileSrc="https://videos.pexels.com/video-files/14134288/14134288-sd_960_540_25fps.mp4"
            poster="https://images.pexels.com/videos/14134288/pexels-photo-14134288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
            active
          />
          <div className="contact-scene__shade" aria-hidden="true" />
          <div className="contact-scene__content">
            <SectionLabel number="08" children="The next chapter" />
            <h2 className="contact-title" id="contact-title" data-reveal>
              LET'S BUILD
              <br />
              SOMETHING
              <br />
              <span>EXTRAORDINARY.</span>
            </h2>
            <p className="contact-scene__intro" data-reveal>
              Have a site, a question or the first outline of an idea? We would
              like to hear about it.
            </p>
            <div className="contact-scene__actions" data-reveal>
              <button className="button button--light" type="button" onClick={openContact}>
                Start a project <ArrowUpRight size={17} strokeWidth={1.6} />
              </button>
              <a className="text-link text-link--light" href={`mailto:${STUDIO_EMAIL}`}>
                {STUDIO_EMAIL} <ArrowUpRight size={17} strokeWidth={1.6} />
              </a>
              <a className="text-link text-link--light" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                WhatsApp <ArrowUpRight size={17} strokeWidth={1.6} />
              </a>
            </div>
          </div>
          <p className="scene-credit">FILM / UTOPIA 36, VIA PEXELS</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__top">
          <a className="footer-wordmark" href="#home" aria-label="FORM / FIELD, back to top">
            FORM <span>/</span> FIELD
          </a>
          <p>Architecture + construction, considered as one.</p>
          <a className="footer-top-link" href="#home">
            Back to top <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} FORM / FIELD. ALL RIGHTS RESERVED.</p>
          <p className="site-footer__credits">
            FILM VIA PEXELS: {" "}
            <a href="https://www.pexels.com/@alef-morais-336305364" target="_blank" rel="noreferrer">
              ALEF MORAIS
            </a>
            {" / "}
            <a href="https://www.pexels.com/@utopia36" target="_blank" rel="noreferrer">
              UTOPIA 36
            </a>
            {" / "}
            <a href="https://www.pexels.com/@anastasia-shuraeva" target="_blank" rel="noreferrer">
              ANASTASIA SHURAEVA
            </a>
          </p>
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
        </div>
      </footer>

      <ContactDialog
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={STUDIO_EMAIL}
        whatsappHref={WHATSAPP_LINK}
      />
    </div>
  );
}

export default App;