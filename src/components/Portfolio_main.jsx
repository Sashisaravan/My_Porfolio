import { useEffect, useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Avatar,
  Stack,
  Paper,
  IconButton, Drawer
} from "@mui/material";
import { PortfolioStyles } from "../styles/theme";
import ProfileImage from "../assets/sashi_latest.png";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import XIcon from "@mui/icons-material/X";
import { FiCode, FiMenu, FiX } from "react-icons/fi";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AboutSection from "../components/About";
import SkillsSection from "../components/SkillSection";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";
import FooterSection from "../components/Footer";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiRedux,
} from "react-icons/si";

export default function PortfolioMain() {
  const classes = PortfolioStyles();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeMenu, setActiveMenu] = useState("home");

  const isScrolling = useRef(false);

  const handleNavigation = (id) => {
    setActiveMenu(id);
    isScrolling.current = true;

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMobileMenu(false);

    // Allow scroll listener again after animation
    setTimeout(() => {
      isScrolling.current = false;
    }, 700);
  };

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "skills",
      "projects",
      "experience",
      "contact",
      "footer",
    ];

    const handleScroll = () => {
      if (isScrolling.current) return;

      const scrollPosition = window.scrollY + 150;

      let current = "home";

      for (const id of sections) {
        const section = document.getElementById(id);

        if (section && scrollPosition >= section.offsetTop) {
          current = id;
        }
      }

      setActiveMenu((prev) => (prev !== current ? current : prev));
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMobileMenu(false);
  };

  const menuItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Contact", id: "contact" },
  ];


  return (
    <div className={classes.root}>
      <div className={classes.starsContainer}>
        {Array.from({ length: 350 }).map((_, i) => (
          <span
            key={i}
            className={classes.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDuration: `${20 + Math.random() * 50}s`,
              animationDelay: `-${Math.random() * 60}s`,
              opacity: 0.2 + Math.random() * 0.8,
            }}
          />
        ))}
      </div>
      <nav className={classes.appBar}>
        <div className={classes.toolbar}>
          <div className={classes.logo}>
            <span className={classes.bracket}>{"<"}</span>

            <span className={classes.headname}>Sashi</span>

            <span className={classes.bracket}>{"/>"}</span>
          </div>

          <div className={classes.navLinks}>
            <span
              className={activeMenu === "home" ? classes.activeNav : ""}
              onClick={() => handleNavigation("home")}
            >
              Home
            </span>

            <span
              className={activeMenu === "about" ? classes.activeNav : ""}
              onClick={() => handleNavigation("about")}
            >
              About
            </span>

            <span
              className={activeMenu === "skills" ? classes.activeNav : ""}
              onClick={() => handleNavigation("skills")}
            >
              Skills
            </span>

            <span
              className={activeMenu === "projects" ? classes.activeNav : ""}
              onClick={() => handleNavigation("projects")}
            >
              Projects
            </span>

            <span
              className={activeMenu === "experience" ? classes.activeNav : ""}
              onClick={() => handleNavigation("experience")}
            >
              Experience
            </span>

            <span
              className={activeMenu === "contact" ? classes.activeNav : ""}
              onClick={() => handleNavigation("contact")}
            >
              Contact
            </span>
          </div>
          <div
            className={classes.menuButton}
            onClick={() => setMobileMenu(true)}
          >
            <FiMenu size={30} color="#ffff" className="d-flex justify-content-end ms-auto" />
          </div>
        </div>
        <>
          {mobileMenu && (
            <div
              className={classes.overlay}
              onClick={() => setMobileMenu(false)}
            />
          )}
          <div
            className={`${classes.mobileDrawer} ${mobileMenu ? classes.drawerOpen : ""
              }`}
          >
            <div className={classes.drawerHeader}>
              <button
                className={classes.closeBtn}
                onClick={() => setMobileMenu(false)}
              >
                <FiX size={18} />
              </button>
            </div>

            <div className={classes.mobileNav}>
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className={`${classes.mobileItem} ${activeMenu === item.id ? classes.activeItem : ""
                    }`}
                  onClick={() => handleNavigation(item.id)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </>
      </nav>

      <section id="home" className={classes.container}>
        <div className={classes.heroGrid}>
          <div className={classes.leftSection}>
            <div className={classes.chip}>
              Let's Build Together
            </div>

            <h1 className={classes.heading}>
              Hey there ! I'm
            </h1>

            <h1 className={classes.name}>
              Sashi Saravan
            </h1>

            <p className={classes.description}>
              Product Engineer with 2.5+ years of experience building modern web applications using React, Node.js, and SQL Server. Skilled in creating responsive user interfaces, integrating APIs, and delivering performant, scalable solutions.
            </p>

            <div className={`${classes.topbandbutton}`}>
              <a
                href="https://drive.google.com/file/d/1TKuO___d_4nIaHAj9CtmvlTrRJtA3tmH/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.resumeButton}
              >
                Download Resume
              </a>

              <a href="#contact" className={classes.linkedinButton}>
                Let's Connect
              </a>
            </div>
            <div className={classes.socialIcons}>
              <a
                href="https://github.com/Sashisaravan"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.iconButton}
              >
                <GitHubIcon />
              </a>

              <a
                href="https://www.linkedin.com/in/sashisaravansv/"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.iconButton}
              >
                <LinkedInIcon />
              </a>

              <a
                href="mailto:sashisaravan2000@gmail.com"
                className={classes.iconButton}
              >
                <EmailIcon />
              </a>
            </div>
          </div>
          <div className={classes.rightSection}>
            <div className={classes.profileWrapper}>
              <div className={classes.profileCircle}>
                <img
                  src={ProfileImage}
                  alt="Sashi Saravan"
                  className={classes.profileImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <section id="skills">
        <SkillsSection />
      </section>
      <section id="projects">
        <ProjectsSection />
      </section>
      <section id="experience">
        <ExperienceSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <section id="footer">
        <FooterSection />
      </section>
    </div>
  );
}