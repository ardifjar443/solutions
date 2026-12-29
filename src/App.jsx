import { useState } from "react";
import { MotionConfig, motion, useScroll } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Layers3,
  ChartNoAxesCombined,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  Globe2,
  Terminal,
  Database,
  Workflow,
  MonitorSmartphone,
} from "lucide-react";
import SectionLabel from "./components/SectionLabel";
import PortraitStage from "./components/PortraitStage";

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const onScroll = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
};

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

const services = [
  {
    number: "01",
    icon: MonitorSmartphone,
    title: "Web Solutions",
    description:
      "Responsive websites and digital experiences designed to make your business easier to discover, understand, and trust.",
    tags: ["Company profile", "Landing page", "Web application"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Software Solutions",
    description:
      "Purpose-built systems that simplify operations, organize information, and support the way your team works.",
    tags: ["Custom system", "Dashboard", "API integration"],
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Data & Analytics",
    description:
      "Turn scattered data into clear insights through data processing, visualization, and analytical solutions.",
    tags: ["Data analysis", "Visualization", "Reporting"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "Apply AI and workflow automation to reduce repetitive work and make digital processes more efficient.",
    tags: ["AI integration", "Automation", "Intelligent tools"],
  },
];

const projects = [
  {
    id: "01",
    name: "MediCore SIMRS",
    type: "Healthcare information system",
    description:
      "A hospital information system concept focused on outpatient workflows, role-based access, and structured clinical operations.",
    stack: "Laravel · React · MySQL",
    className: "project-visual project-health",
    mark: "MC",
    status: "Selected concept",
  },
  {
    id: "02",
    name: "Text-to-SQL Research",
    type: "AI · Data research",
    description:
      "A natural-language interface research project that translates questions into SQL queries over socioeconomic data.",
    stack: "Python · MySQL · Gemini Embeddings",
    className: "project-visual project-data",
    mark: "SQL",
    status: "Research project",
  },
  {
    id: "03",
    name: "PocketPlan",
    type: "Personal productivity",
    description:
      "A digital planning project built to help organize everyday activities and personal workflows.",
    stack: "Web development",
    className: "project-visual project-pocket",
    mark: "P.",
    status: "Web project",
  },
  {
    id: "04",
    name: "Radio Paramuda & RamaFM",
    type: "Streaming platform",
    description:
      "A radio streaming web experience with an administration dashboard for managing and monitoring station content.",
    stack: "Laravel · React · Tailwind CSS",
    className: "project-visual project-radio",
    mark: "FM",
    status: "Internship project",
  },
];

const capabilities = [
  [
    "01",
    "Understand",
    "We start by understanding the problem, the people involved, and the outcome that matters.",
  ],
  [
    "02",
    "Design",
    "We shape a practical solution with a clear structure, useful features, and thoughtful experience.",
  ],
  [
    "03",
    "Build",
    "We develop, test, and refine the solution with a focus on reliability and usability.",
  ],
  [
    "04",
    "Improve",
    "We help prepare the solution for launch and future improvements as needs grow.",
  ],
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Services", "#services"],
    ["Work", "#work"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#top" aria-label="ARD Solutions home">
          <span className="brand-mark">ARD</span>
          <span className="brand-divider" />
          <span className="brand-name">SOLUTIONS</span>
        </a>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="top">
      <motion.div
        className="hero-copy"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div className="eyebrow" variants={fadeUp}>
          <span className="status-dot" /> INDEPENDENT DIGITAL SOLUTIONS STUDIO
        </motion.div>
        <motion.h1 variants={fadeUp}>
          Turning ideas
          <br />
          into <span>digital</span>
          <br />
          solutions<span className="blue-dot">.</span>
        </motion.h1>
        <motion.p className="hero-description" variants={fadeUp}>
          Technology that moves businesses forward. We build practical digital
          solutions through web development, software engineering, data
          analytics, and AI-powered automation.
        </motion.p>
        <motion.div className="hero-actions" variants={fadeUp}>
          <a href="#contact" className="button-primary">
            Start a project <ArrowUpRight size={17} />
          </a>
          <a href="#work" className="text-link">
            Explore our work <ArrowDownRight size={17} />
          </a>
        </motion.div>
        <motion.div className="hero-meta" variants={fadeUp}>
          <span>BASED IN INDONESIA</span>
          <span className="meta-line" />
          <span>AVAILABLE FOR SELECT PROJECTS</span>
        </motion.div>
      </motion.div>
      <motion.div
        className="hero-portrait-wrap"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease }}
      >
        <PortraitStage
          className="portrait-frame"
          alt="Ardi Fajar, founder of ARD Solutions"
        >
          <div className="portrait-index">ARD / FOUNDER</div>
        </PortraitStage>
        <motion.div
          className="portrait-note"
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="note-cross">✳</span>
          <div>
            <strong>Ardi Fajar</strong>
            <small>Founder & Technology Developer</small>
          </div>
        </motion.div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="portrait-coordinate">
          06°54' S<br />
          107°36' E
        </div>
      </motion.div>
      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-bottom-line" />
        <span>01 — 05</span>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section-shell section-block" id="services">
      <SectionLabel number="01">WHAT WE DO</SectionLabel>
      <div className="section-heading-row">
        <h2>
          Technology with
          <br />
          <span>purpose.</span>
        </h2>
        <p className="section-intro">
          From the first idea to a working solution, we connect technology with
          real business needs.
        </p>
      </div>
      <motion.div className="services-grid" variants={stagger} {...onScroll}>
        {services.map(({ number, icon: Icon, title, description, tags }) => (
          <motion.article
            className="service-card"
            key={number}
            variants={fadeUp}
          >
            <div className="service-top">
              <span>{number} / SERVICE</span>
              <Icon size={22} strokeWidth={1.5} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="tag-list">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a
              href="#contact"
              className="card-arrow"
              aria-label={`Discuss ${title}`}
            >
              <ArrowUpRight size={19} />
            </a>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function Work() {
  return (
    <section className="work-section section-block" id="work">
      <div className="section-shell">
        <SectionLabel number="02">SELECTED WORK</SectionLabel>
        <div className="section-heading-row">
          <h2>
            Ideas made
            <br />
            <span>tangible.</span>
          </h2>
          <p className="section-intro">
            A selection of projects and explorations across software, data, and
            digital experiences.
          </p>
        </div>
        <motion.div className="projects-grid" variants={stagger} {...onScroll}>
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.id}
              variants={fadeUp}
              whileHover={{ y: -8 }}
            >
              <div className={project.className}>
                <span className="project-status">{project.status}</span>
                <span className="project-mark">{project.mark}</span>
                <span className="visual-caption">ARD / SELECTED WORK</span>
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <ArrowUpRight size={18} />
                </div>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack}</div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <p className="work-footnote">
          <span>NOTE</span> Selected projects include prototypes, research, and
          development work. Detailed case studies can be added as each project
          is prepared for public presentation.
        </p>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section-shell section-block approach-section">
      <SectionLabel number="03">HOW WE WORK</SectionLabel>
      <div className="section-heading-row">
        <h2>
          Clear thinking.
          <br />
          <span>Careful execution.</span>
        </h2>
        <p className="section-intro">
          Good technology should solve a real problem, not create another layer
          of complexity.
        </p>
      </div>
      <motion.div className="process-list" variants={stagger} {...onScroll}>
        {capabilities.map(([number, title, description]) => (
          <motion.div className="process-item" key={number} variants={fadeUp}>
            <span className="process-number">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight className="process-icon" size={19} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-block" id="about">
      <div className="section-shell about-layout">
        <motion.div className="about-image-wrap" variants={fadeUp} {...onScroll}>
          <PortraitStage className="about-image" alt="Ardi Fajar" />
          <div className="about-image-caption">
            <span>THE PERSON BEHIND THE WORK</span>
            <span>ARD / 2026</span>
          </div>
        </motion.div>
        <motion.div className="about-copy" variants={fadeUp} {...onScroll}>
          <SectionLabel number="04">ABOUT THE FOUNDER</SectionLabel>
          <h2>
            Technology is
            <br />
            better when it
            <br />
            <span>makes sense.</span>
          </h2>
          <p className="about-lead">
            I’m Ardi Fajar, a technology developer with a multidisciplinary
            background in software development, data, AI, and network
            engineering.
          </p>
          <p className="about-body">
            I founded ARD Solutions to help businesses and organizations turn
            ideas and operational challenges into useful digital products. My
            approach combines technical execution with an understanding of the
            problem behind every project.
          </p>
          <div className="founder-signature">
            <strong>Ardi Fajar</strong>
            <span>Founder & Technology Developer</span>
          </div>
          <div className="skill-list">
            <span>
              <Code2 size={14} /> Full-stack development
            </span>
            <span>
              <Database size={14} /> Data & analytics
            </span>
            <span>
              <Sparkles size={14} /> AI & automation
            </span>
            <span>
              <Globe2 size={14} /> Network engineering
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-block" id="contact">
      <div className="section-shell">
        <SectionLabel number="05">LET’S CONNECT</SectionLabel>
        <motion.div className="contact-main" variants={fadeUp} {...onScroll}>
          <div>
            <div className="eyebrow contact-eyebrow">
              <span className="status-dot" /> HAVE A PROJECT IN MIND?
            </div>
            <h2>
              Let’s make
              <br />
              something <span>work.</span>
            </h2>
          </div>
          <div className="contact-aside">
            <p>
              Have an idea, a process to improve, or a challenge that needs a
              digital solution? Tell us what you’re working on.
            </p>
            <a className="button-primary" href="mailto:ardifjar443@gmail.com">
              Discuss a project <ArrowUpRight size={17} />
            </a>
            <span className="contact-email-note">
              Replace this email address with your active business email before
              publishing.
            </span>
          </div>
        </motion.div>
        <div className="contact-strip">
          <span>
            <Mail size={15} /> ardifjar443@gmail.com
          </span>
          <span>
            <Globe2 size={15} /> Indonesia · Working worldwide
          </span>
          <span>
            <Terminal size={15} /> Practical by design
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">ARD</span>
          <span className="brand-divider" />
          <span className="brand-name">SOLUTIONS</span>
        </a>
        <span>Turning Ideas Into Digital Solutions.</span>
        <span>© {new Date().getFullYear()} ARD Solutions</span>
        <a href="#top" className="back-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
