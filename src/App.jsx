import { useState } from 'react';
import {
  BrainCircuit,
  Braces,
  CalendarDays,
  Cpu,
  ExternalLink,
  Globe2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  RadioTower,
  School,
  Send,
  ShieldCheck,
  Smartphone,
  Sprout,
  Trophy,
  UsersRound,
  Wrench,
} from 'lucide-react';
import './index.css';
import LaunchTransition from './components/LaunchTransition';

// SVG Icons
const GithubIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
const LinkedinIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const PROFILE_LINKS = {
  github: 'https://github.com/hellovinayak',
  linkedin: 'https://www.linkedin.com/in/vinayak-rathod-b80579285?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  email: 'mailto:rathodvinayak569@gmail.com',
};
const ThinkingBubbleIcon = () => (
  <svg viewBox="0 0 256 210" aria-hidden="true" focusable="false">
    <path d="M125 12C65 12 17 50 17 97c0 28 17 53 45 68l-12 36 42-21c10 2 21 3 33 3 60 0 108-38 108-85S185 12 125 12Z" />
  </svg>
);

const SectionHero = ({ eyebrow, title, intro }) => (
  <div className="page-hero">
    <p className="page-eyebrow">{eyebrow}</p>
    <h2 className="section-title page-title">{title}</h2>
    {intro && <p className="page-intro">{intro}</p>}
  </div>
);

const About = () => {
  const highlights = [
    { label: 'Role', value: 'Computer Science Engineer', Icon: Cpu },
    { label: 'Focus', value: 'Web apps, mobile apps, and AI projects', Icon: Globe2 },
    { label: 'Strength', value: 'Problem solving, DSA, and clean execution', Icon: Wrench },
    { label: 'Mode', value: 'Comfortable in teams and solo missions', Icon: UsersRound },
  ];

  return (
    <div className="section-content portfolio-page about-page" id="about">
      <SectionHero
        eyebrow="ASTRONAUT LOG"
        title="ABOUT ME"
        intro="A quick mission briefing on who I am, what I build, and how I approach the work."
      />

      <div className="about-layout">
        <section className="about-command-card">
          <div className="about-portrait">
            <img src="/assets/astronaut_waving_transparent.png" alt="Vinayak astronaut avatar" />
            <span>Vinayak Rathod</span>
          </div>
          <div className="about-copy">
            <span className="contact-kicker">Computer Science Engineer</span>
            <h3>Building useful digital experiences with strong logic and a clean user focus.</h3>
            <p>
              Dynamic Computer Science Engineer skilled in web and app development, Java, and data structures.
              Strong in problem-solving, software solutions, and adapting to team or solo environments.
            </p>
            <p>
              I am detail-oriented, performance-focused, and passionate about building impactful,
              user-focused digital experiences that feel polished and practical.
            </p>
          </div>
        </section>

        <section className="about-signal-card">
          <h3>Mission Profile</h3>
          <div className="about-highlight-grid">
            {highlights.map(item => {
              const Icon = item.Icon;

              return (
                <div className="about-highlight" key={item.label}>
                  <span className="contact-icon"><Icon size={20} strokeWidth={1.8} /></span>
                  <div>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mini-chip-row">
            {['React', 'NodeJS', 'Flutter', 'Firebase', 'Java', 'Python', 'SQL'].map(skill => (
              <span className="mini-chip" key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const Skills = () => {
  const skillCategories = [
    { title: "Programming Languages", icon: Braces, accent: '#00d2ff', skills: ['Java', 'Python', 'C/C++', 'OOP', 'DSA', 'SQL', 'DBMS'] },
    { title: "Web Development", icon: Globe2, accent: '#8c52ff', skills: ['HTML', 'CSS', 'Javascript', 'NodeJS', 'React'] },
    { title: "App Development", icon: Smartphone, accent: '#35f2a9', skills: ['Flutter', 'Dart', 'Firebase', 'REST APIs'] },
    { title: "Computer Science Core", icon: Cpu, accent: '#ffc857', skills: ['Computer Architecture', 'Computer Networks', 'Operating Systems', 'Cloud Computing'] },
    { title: "Professional Skills", icon: Wrench, accent: '#ff6b9a', skills: ['Excel', 'Apache', 'WordPress'] },
    { title: "Interpersonal Skills", icon: UsersRound, accent: '#7dd3fc', skills: ['Team Leadership', 'Public Speaking', 'Problem Solving'] },
    { title: "Languages", icon: Languages, accent: '#f7b267', skills: ['English', 'Marathi', 'Hindi', 'Japanese'] }
  ];

  return (
    <div className="section-content skills-page portfolio-page" id="skills">
      <SectionHero
        eyebrow="SYSTEM CAPABILITIES"
        title="SKILL MATRIX"
        intro="A focused blend of programming, product building, core CS, and communication skills."
      />

      <div className="skills-board">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;

          return (
            <section className="skill-category" style={{ '--accent': cat.accent }} key={cat.title}>
              <div className="skill-category-head">
                <div className="skill-category-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <span className="skill-category-kicker">Module {String(idx + 1).padStart(2, '0')}</span>
                  <h3>{cat.title}</h3>
                </div>
                <span className="skill-count">{cat.skills.length}</span>
              </div>

              <div className="skills-grid">
                {cat.skills.map(skill => (
                  <div key={skill} className="skill-btn">{skill}</div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

const Education = () => {
  const educationItems = [
    {
      degree: 'B. Tech. in Computer Science and Engineering',
      school: 'Vellore Institute of Technology',
      place: 'Chennai, India',
      period: 'Expected 2027',
      Icon: GraduationCap,
      accent: '#00d2ff',
      details: ['Engineering foundation', 'Computer Science major', 'Product-focused learning'],
    },
    {
      degree: 'HSC Class XII',
      school: 'Shrimati Indira Gandhi College',
      place: 'Chhatrapati Sambhajinagar, India',
      period: '2022',
      Icon: School,
      accent: '#8c52ff',
      details: ['Percentage: 75%', 'Science stream', 'Academic base'],
    },
  ];

  return (
    <div className="section-content portfolio-page education-page" id="education">
      <SectionHero
        eyebrow="ACADEMIC ORBIT"
        title="EDUCATION"
        intro="A steady academic path shaped by computer science, engineering fundamentals, and applied project work."
      />

      <div className="education-timeline">
        {educationItems.map((item, index) => {
          const Icon = item.Icon;

          return (
            <article className="education-card" style={{ '--accent': item.accent }} key={item.degree}>
              <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
              <div className="section-card-icon">
                <Icon size={26} strokeWidth={1.8} />
              </div>
              <div className="section-card-body">
                <div className="section-card-meta">
                  <span><CalendarDays size={15} />{item.period}</span>
                  <span><MapPin size={15} />{item.place}</span>
                </div>
                <h3>{item.degree}</h3>
                <p className="section-card-subtitle">{item.school}</p>
                <div className="mini-chip-row">
                  {item.details.map(detail => <span className="mini-chip" key={detail}>{detail}</span>)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Bhartiya Seema',
      subtitle: 'Border Surveillance & Alert System',
      desc: 'Built an AI-powered, real-time border monitoring web app for the Indian Army. Detects threats and sends instant alerts with time, location, and type. Features secure login, incident reporting, admin dashboard, and a Leaflet.js map with active zones.',
      Icon: ShieldCheck,
      accent: '#00d2ff',
      tags: ['AI Alerts', 'Leaflet.js', 'Admin Dashboard'],
      code: 'OPS-01',
    },
    {
      title: 'XAI for 3D Brain Tumour Segmentation',
      subtitle: 'Explainable AI & Swin UNETR',
      desc: 'Worked with explainable AI for 3D brain tumour segmentation using Swin UNETR to capture local and global contextual features from 3D MRI volumes. Used attention maps and Grad-CAM to visualize influential regions and improve clinical trust.',
      Icon: BrainCircuit,
      accent: '#8c52ff',
      tags: ['Swin UNETR', 'Grad-CAM', '3D MRI'],
      code: 'XAI-02',
    },
    {
      title: 'VITISH (Hack Surge)',
      subtitle: 'SIH Internal Hackathon at VIT Chennai',
      desc: 'Participated with team Hack Surge in the SIH Internal Hackathon at VIT Chennai. Developed Swatantra, a web application crafted to automate the RAC recruitment process while pushing boundaries in software development and problem-solving.',
      Icon: Trophy,
      accent: '#35f2a9',
      tags: ['Hackathon', 'Recruitment Automation', 'Web App'],
      code: 'HACK-03',
    }
  ];

  return (
    <div className="section-content portfolio-page projects-page" id="projects">
      <SectionHero
        eyebrow="MISSION ARCHIVE"
        title="PROJECTS"
        intro="Selected builds focused on security, explainable AI, automation, and real-world problem solving."
      />

      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" style={{ '--accent': project.accent }} key={project.title}>
            <div className="project-card-top">
              <div className="section-card-icon">
                <project.Icon size={26} strokeWidth={1.8} />
              </div>
              <span className="project-code">{project.code}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="section-card-subtitle">{project.subtitle}</p>
            <p className="section-card-desc">{project.desc}</p>
            <div className="mini-chip-row">
              {project.tags.map(tag => <span className="mini-chip" key={tag}>{tag}</span>)}
            </div>
            {index === 0 && (
              <a className="project-link" href="https://bhartiyaseema.vercel.app" target="_blank" rel="noreferrer">
                View Mission <ExternalLink size={15} />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

const Experience = () => {
  const activities = [
    {
      role: 'Operation Lead',
      org: 'Swarajya - Marathi Literary Association',
      period: 'April 2025 - Present',
      desc: 'Oversaw event management and marketing for college-wide cultural initiatives. Led planning, logistics, and promotions for large-scale events, ensuring smooth execution and high engagement.',
      Icon: Megaphone,
      accent: '#00d2ff',
      focus: ['Event Operations', 'Marketing', 'Logistics'],
    },
    {
      role: 'General Secretary',
      org: 'AGRHI VITC',
      period: 'March 2025 - Present',
      desc: 'Managed social media and promotional campaigns to connect farmers with technology. Enhanced club visibility and engagement through targeted content and outreach.',
      Icon: Sprout,
      accent: '#35f2a9',
      focus: ['Outreach', 'Campaigns', 'Leadership'],
    },
  ];

  return (
    <div className="section-content portfolio-page experience-page" id="experience">
      <SectionHero
        eyebrow="LEADERSHIP LOG"
        title="EXTRACURRICULAR"
        intro="Campus leadership work across operations, campaigns, community building, and event execution."
      />

      <div className="experience-grid">
        {activities.map((activity, index) => {
          const Icon = activity.Icon;

          return (
            <article className="experience-card" style={{ '--accent': activity.accent }} key={activity.role}>
              <div className="experience-card-rail">0{index + 1}</div>
              <div className="section-card-icon">
                <Icon size={26} strokeWidth={1.8} />
              </div>
              <div className="section-card-body">
                <span className="section-card-meta solo"><CalendarDays size={15} />{activity.period}</span>
                <h3>{activity.role}</h3>
                <p className="section-card-subtitle">{activity.org}</p>
                <p className="section-card-desc">{activity.desc}</p>
                <div className="mini-chip-row">
                  {activity.focus.map(item => <span className="mini-chip" key={item}>{item}</span>)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

const Contact = () => {
  const contactItems = [
    { label: 'Location', value: 'Chennai, India 600127', href: null, Icon: MapPin },
    { label: 'Phone', value: '+91 9881673183', href: 'tel:+919881673183', Icon: Phone },
    { label: 'Email', value: 'rathodvinayak569@gmail.com', href: 'mailto:rathodvinayak569@gmail.com', Icon: Mail },
  ];

  return (
    <div className="section-content portfolio-page contact-page" id="contact">
      <SectionHero
        eyebrow="OPEN CHANNEL"
        title="CONTACT"
        intro="Available for project conversations, collaboration, and opportunities."
      />

      <div className="contact-layout">
        <section className="contact-command-card">
          <div className="contact-avatar">
            <RadioTower size={34} strokeWidth={1.7} />
          </div>
          <div>
            <span className="contact-kicker">Transmission Ready</span>
            <h3>Vinayak Rathod</h3>
            <p>Computer Science Engineer focused on web, app, and AI-powered digital experiences.</p>
          </div>
        </section>

        <section className="contact-list-card">
          {contactItems.map(item => {
            const Icon = item.Icon;
            const content = (
              <>
                <span className="contact-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <span>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </span>
              </>
            );

            return item.href ? (
              <a className="contact-row" href={item.href} key={item.label}>{content}</a>
            ) : (
              <div className="contact-row" key={item.label}>{content}</div>
            );
          })}
          <div className="contact-actions">
            <a href={PROFILE_LINKS.email}><Send size={16} /> Send Mail</a>
            <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
            <a href={PROFILE_LINKS.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          </div>
        </section>
      </div>

      <div className="contact-farewell">
        <div className="speech-bubble">
          <h3>THANK YOU FOR VISITING!</h3>
          <p>Have a great day in the galaxy!</p>
        </div>
        <img src="/assets/astronaut_waving_transparent.png" alt="Astronaut" style={{ width: '150px', filter: 'drop-shadow(0 0 15px rgba(0,210,255,0.5))', marginTop: '20px' }} />
      </div>
    </div>
  );
};

const GalaxyHub = ({ onPlanetClick, animatingPlanet }) => {
  const planets = [
    { id: 'skills', name: 'SKILLS', src: '/assets/planet_skills.png', className: 'planet-pos-1' },
    { id: 'education', name: 'EDUCATION', src: '/assets/planet_education.png', className: 'planet-pos-2' },
    { id: 'projects', name: 'PROJECTS', src: '/assets/planet_projects.png', className: 'planet-pos-3' },
    { id: 'experience', name: 'EXPERIENCE', src: '/assets/planet_experience.png', className: 'planet-pos-4' },
    { id: 'contact', name: 'CONTACT', src: '/assets/earth.png', className: 'planet-pos-5' },
  ];

  return (
    <div className="hub-container">
      {/* Central Identity */}
      <div className="hub-center">
        <p className="subtitle welcome-subtitle">PORTFOLIO MISSION CONTROL</p>
        <h1 className="title-main welcome-title">WELCOME TO VINAYAK'S GALAXY</h1>
        <p className="welcome-prompt">Choose a planet to explore the journey.</p>
      </div>

      {/* Orbiting Planets */}
      {planets.map(planet => (
        <div 
          key={planet.id} 
          className={`nav-planet ${planet.className} ${animatingPlanet && animatingPlanet !== planet.id ? 'fade-out' : ''}`}
          onClick={() => !animatingPlanet && onPlanetClick(planet.id, planet.name)}
        >
          <img src={planet.src} alt={planet.name} className={animatingPlanet === planet.id ? 'planet-disappear' : ''} />
          <span className="planet-label">{planet.name}</span>
        </div>
      ))}
      
      {/* Social Icons Left */}
      <div className="social-nav">
        <a className="social-icon" href={PROFILE_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GithubIcon /></a>
        <a className="social-icon" href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedinIcon /></a>
        <a className="social-icon" href={PROFILE_LINKS.email} aria-label="Email Vinayak"><Mail size={24} strokeWidth={2} /></a>
      </div>
      
      {/* Floating Astronaut Companion */}
      <div
        className={`astronaut-container about-astronaut ${animatingPlanet && animatingPlanet !== 'about' ? 'fade-out' : ''}`}
        style={{top: '10vh', right: '5vw', animationDelay: '1s'}}
        onClick={() => !animatingPlanet && onPlanetClick('about', 'ABOUT ME')}
      >
        <span className="about-thought">
          <ThinkingBubbleIcon />
          <span>ABOUT ME</span>
        </span>
        <img
          src="/assets/astronaut_waving_transparent.png"
          alt="About Me Astronaut"
          className={animatingPlanet === 'about' ? 'planet-disappear' : ''}
        />
      </div>
    </div>
  );
};

const SectionView = ({ sectionId, onBack }) => {
  const renderContent = () => {
    switch(sectionId) {
      case 'about': return <About />;
      case 'skills': return <Skills />;
      case 'education': return <Education />;
      case 'projects': return <Projects />;
      case 'experience': return <Experience />;
      case 'contact': return <Contact />;
      default: return null;
    }
  };

  return (
    <div className="section-overlay animate-fade-in">
      <button className="back-btn" onClick={onBack}>
        <span style={{marginRight: '8px'}}>🚀</span> RETURN TO GALAXY
      </button>
      <div className="section-scroll-area">
        {renderContent()}
      </div>
    </div>
  );
};

function App() {
  const [currentView, setCurrentView] = useState('hub');
  const [activeSection, setActiveSection] = useState(null);
  const [animatingPlanet, setAnimatingPlanet] = useState(null);
  const [launchData, setLaunchData] = useState(null);

  const handlePlanetClick = (sectionId, sectionName) => {
    setAnimatingPlanet(sectionId);
    setLaunchData({ id: sectionId, name: sectionName });
    setCurrentView('transition');
  };

  const handleLaunchComplete = () => {
    setActiveSection(launchData.id);
    setCurrentView('section');
    setAnimatingPlanet(null);
    setLaunchData(null);
  };

  return (
    <div className="galaxy-container">
      {/* Shooting Stars (always visible) */}
      <div className="shooting-star star-1"></div>
      <div className="shooting-star star-2"></div>
      <div className="shooting-star star-3"></div>
      <div className="shooting-star star-4"></div>

      {currentView === 'hub' ? (
        <GalaxyHub 
          onPlanetClick={handlePlanetClick} 
          animatingPlanet={animatingPlanet} 
        />
      ) : currentView === 'section' ? (
        <SectionView sectionId={activeSection} onBack={() => setCurrentView('hub')} />
      ) : currentView === 'transition' ? (
        <LaunchTransition 
          isVisible={true}
          planetName={launchData?.name || ''}
          onComplete={handleLaunchComplete}
        />
      ) : null}
    </div>
  );
}

export default App;
