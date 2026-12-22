import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Mail, MapPin, Phone, Terminal, Braces, FileCode2, Palette } from "lucide-react";
import { Navigation } from "../components/Navigation";
import { ProfileArtwork, ProjectArtwork } from "../components/Artwork";
import { Reveal } from "../components/Reveal";
import { CurrentYear } from "../components/CurrentYear";
import { navigation, portfolio } from "../data/portfolio";
import { findProfileImage } from "../data/profile-image";

const skillIcons = [Terminal, Braces, FileCode2, Palette];

function Linkedin({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4"/></svg>;
}

function SectionHeading({ number, title, label }: { number: string; title: string; label: string }) {
  return <div className="section-heading">
    <div className="eyebrow"><span className="label-line"/>{number} / {label}</div>
    <h2>{title}</h2>
  </div>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation/>
    <main id="main">
      <section id="home" className="hero dark-surface">
        <div className="hero-grid shell">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><span className="label-line"/> HELLO, I’M</div>
            <h1>{portfolio.name}</h1>
            <p className="hero-role">{portfolio.role}</p>
            <p className="hero-intro">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore My Work <ArrowDown size={17}/></a>
              <a className="button secondary" href="#contact">Contact Me <ArrowUpRight size={17}/></a>
            </div>
            <a className="social-link" href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></a>
          </div>
          <div className="hero-visual"><ProfileArtwork image={portfolio.profileImage ?? findProfileImage()}/></div>
        </div>
        <div className="hero-bottom shell"><span>PORTFOLIO / SANGEETHA K.</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div>
      </section>

      <section id="about" className="section ivory">
        <div className="shell"><Reveal><SectionHeading number="01" label="Introduction" title="About Me"/>
          <div className="about-grid">
            <p className="about-copy">{portfolio.about}</p>
            <dl className="detail-card">
              {[["Name", portfolio.name], ["Role", portfolio.role], ["Education", "B.E. CSE"], ["Current Year", portfolio.education.year], ["Location", "Madurai, Tamil Nadu"]].map(([key,value]) =>
                <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </Reveal></div>
      </section>

      <section id="skills" className="section soft-white">
        <div className="shell"><Reveal><SectionHeading number="02" label="Toolkit" title="My Technical Skills"/>
          <div className="skills-grid">
            {portfolio.skills.map((skill, i) => {
              const Icon = skillIcons[i];
              return <article className="skill-card" key={skill.name}>
                <div className="skill-icon"><Icon size={27} strokeWidth={1.7}/></div>
                <h3>{skill.name}</h3><p>{skill.category}</p>
              </article>;
            })}
          </div>
        </Reveal></div>
      </section>

      <section id="projects" className="section dark-surface projects-section">
        <div className="shell"><Reveal><SectionHeading number="03" label="Selected work" title="My Projects"/>
          <div className="projects-grid">
            {portfolio.projects.map((project, i) => <article className="project-card" key={project.name}>
              <ProjectArtwork kind={project.artwork}/>
              <div className="project-body">
                <div className="project-meta"><span className={`status ${i === 0 ? "complete" : "development"}`}><span/>{project.status}</span><span className="project-number">0{i+1}</span></div>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                {project.technologies.length > 0 && <ul className="tags" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>}
                {project.features.length > 0 && <ul className="features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
              </div>
            </article>)}
          </div>
        </Reveal></div>
      </section>

      <section id="education" className="section ivory">
        <div className="shell"><Reveal><SectionHeading number="04" label="Academic background" title="My Education"/>
          <article className="education-card">
            <div className="education-icon"><GraduationCap size={30} strokeWidth={1.6}/></div>
            <div><p className="education-year">{portfolio.education.year}</p>
              <h3>{portfolio.education.degree}</h3>
              <p className="department">{portfolio.education.department}</p>
              <p className="institution"><BookOpen size={17}/>{portfolio.education.institution}</p>
              <p className="location"><MapPin size={17}/>{portfolio.education.location}</p>
            </div>
          </article>
        </Reveal></div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="shell"><Reveal><SectionHeading number="05" label="Contact" title="Let’s Connect"/>
          <p className="contact-intro">Have an opportunity or want to connect? Feel free to reach out.</p>
          <div className="contact-grid">
            <a href={`mailto:${portfolio.email}`}><Mail size={20}/><span><small>Email</small>{portfolio.email}</span><ArrowUpRight size={16}/></a>
            <a href={`tel:${portfolio.phone}`}><Phone size={20}/><span><small>Phone</small>{portfolio.phone}</span><ArrowUpRight size={16}/></a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/><span><small>Social</small>LinkedIn</span><ArrowUpRight size={16}/></a>
          </div>
          <p className="contact-location"><MapPin size={17}/>{portfolio.location}</p>
        </Reveal></div>
      </section>
    </main>
    <footer className="footer dark-surface"><div className="shell">
      <div className="footer-top"><div><strong>{portfolio.name}</strong><p>{portfolio.role}</p></div>
        <nav aria-label="Footer navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
        <div className="footer-social"><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={`mailto:${portfolio.email}`}>Email <ArrowRight size={14}/></a></div>
      </div>
      <p className="copyright">© <CurrentYear initialYear={new Date().getFullYear()}/> {portfolio.name} All rights reserved.</p>
    </div></footer>
  </>;
}
