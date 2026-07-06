import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  TestTubeDiagonal,
} from 'lucide-react'
import { useCallback, useEffect } from 'react'
import heroImage from './assets/portfolio-hero.png'
import './App.css'

const resumeUrl = `${import.meta.env.BASE_URL}resume/Ganesh_Naik_Resume.pdf`

const profile = {
  name: 'Ganesh Naik',
  role: 'Software Engineer Trainee',
  company: 'Cisco',
  location: 'Bangalore, India',
  phone: '8217812256',
  email: 'naikganesh192002@gmail.com',
  linkedin: 'https://linkedin.com/in/ganeshnaik5147',
  github: 'https://github.com/ganeshlo',
}

const navItems = ['Profile', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']

const highlights = [
  {
    icon: TestTubeDiagonal,
    title: 'Automation Testing',
    text: 'Python, Selenium WebDriver, functional testing, regression testing, SDLC, and STLC.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    text: 'React.js frontends, Django REST Framework APIs, Spring Boot, and Hibernate-backed services.',
  },
  {
    icon: Database,
    title: 'Data & Systems',
    text: 'PostgreSQL, MySQL, REST API design, debugging, and performance-focused delivery.',
  },
]

const experiences = [
  {
    company: 'Cisco',
    role: 'Software Engineer Trainee',
    date: 'Aug. 2025 - Present',
    location: 'Bangalore, India',
    accent: 'current',
    points: [
      'Developed automation scripts using Python and Selenium WebDriver for functional and regression testing.',
      'Designed and executed test cases, analyzed failures, and tracked defects using JIRA.',
      'Used Git, GitHub Copilot, and debugging techniques to improve software quality.',
    ],
  },
  {
    company: 'Crest Aerospace Technologies',
    role: 'Software Engineer Intern',
    date: 'May 2025 - Aug. 2025',
    location: 'Bangalore, India',
    points: [
      'Developed a stock trading simulator using React.js, Django REST Framework, and PostgreSQL.',
      'Built REST APIs for portfolio tracking and stock management while improving application performance.',
    ],
  },
  {
    company: 'Zephyr Technologies',
    role: 'AI & Machine Learning Intern',
    date: 'Jun. 2024 - Jul. 2024',
    location: 'Remote',
    points: [
      'Worked on machine learning projects using Python, Pandas, NumPy, and Scikit-learn.',
      'Performed data preprocessing, model training, and evaluation on real-world datasets.',
    ],
  },
]

const projects = [
  {
    title: 'Resume Builder Application',
    type: 'Full-stack platform',
    icon: Sparkles,
    description:
      'Dynamic resume generation platform with multiple templates, real-time preview, secure profiles, REST APIs, and PDF export.',
    stack: ['React.js', 'Django REST', 'PostgreSQL', 'PDF Export'],
  },
  {
    title: 'MedSphere Healthcare Management System',
    type: 'Healthcare workflow system',
    icon: ShieldCheck,
    description:
      'Appointment scheduling, doctor management, patient record tracking, and QR-code-based patient identification.',
    stack: ['Full-stack', 'QR Workflow', 'Records', 'Database Design'],
  },
  {
    title: 'Car Service Management System',
    type: 'Service operations app',
    icon: BriefcaseBusiness,
    description:
      'Vehicle service booking, status monitoring, service history, role-based access, and efficient database management.',
    stack: ['RBAC', 'Service Flow', 'Admin Panel', 'SQL'],
  },
]

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Testing & Automation',
    skills: [
      'Selenium WebDriver',
      'Functional Testing',
      'Regression Testing',
      'SDLC',
      'STLC',
    ],
  },
  {
    title: 'Frameworks',
    skills: ['Spring Boot', 'React.js', 'Django REST Framework', 'Hibernate'],
  },
  {
    title: 'Databases & Tools',
    skills: ['MySQL', 'PostgreSQL', 'Git', 'GitHub', 'JIRA', 'Postman', 'VS Code'],
  },
  {
    title: 'Core Concepts',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'Operating Systems'],
  },
]

const certifications = [
  'CCNA (Cisco Certified Network Associate)',
  'Cisco Certified AI Technical Practitioner',
  'Java Full Stack Development (QuntNex)',
  'Artificial Intelligence and Machine Learning (Zephyr Technology)',
]

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function App() {
  const scrollToSection = useCallback((id, updateHash = true) => {
    const target = document.getElementById(id)

    if (!target) {
      return
    }

    const topbar = document.querySelector('.topbar')
    const topbarHeight = topbar?.getBoundingClientRect().height ?? 0
    const targetTop = target.getBoundingClientRect().top + window.scrollY
    const scrollTop = Math.max(targetTop - topbarHeight - 16, 0)

    window.scrollTo({
      top: scrollTop,
      behavior: 'smooth',
    })

    if (updateHash) {
      window.history.pushState(null, '', `#${id}`)
    }
  }, [])

  useEffect(() => {
    if (!window.location.hash) {
      return undefined
    }

    const id = decodeURIComponent(window.location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => scrollToSection(id, false))

    return () => window.cancelAnimationFrame(frame)
  }, [scrollToSection])

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />

      <header className="topbar">
        <a
          className="brand"
          href="#profile"
          aria-label="Ganesh Naik home"
          onClick={(event) => {
            event.preventDefault()
            scrollToSection('profile')
          }}
        >
          <span>GN</span>
          <strong>Ganesh Naik</strong>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(item.toLowerCase())
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>
      <a className="floating-resume" href={resumeUrl} download>
        <Download size={18} aria-hidden="true" />
        <span>Resume</span>
      </a>

      <main>
        <section className="hero-section" id="profile">
          <img
            className="hero-bg"
            src={heroImage}
            alt=""
            aria-hidden="true"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="availability">
              <span />
              {profile.role} at {profile.company}
            </div>
            <h1>{profile.name}</h1>
            <p className="hero-copy">
              Software engineer skilled in Python, Java, Selenium, SQL, and
              full-stack development, focused on reliable automation, clean APIs,
              and high-quality software delivery.
            </p>
            <div className="hero-actions">
              <a
                className="primary-action"
                href="#projects"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection('projects')
                }}
              >
                View Projects
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="secondary-action" href={resumeUrl} download>
                <Download size={18} aria-hidden="true" />
                Resume
              </a>
            </div>
            <div className="hero-contact">
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} aria-hidden="true" />
                {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={17} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GitBranch size={17} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="section about-section">
          <SectionHeader
            eyebrow="Profile"
            title="Quality-minded engineer with full-stack range."
          >
            I work across automation testing, debugging, REST API development,
            database-backed applications, and applied machine learning.
          </SectionHeader>

          <div className="highlight-grid">
            {highlights.map(({ icon: Icon, title, text }) => (
              <article className="highlight-card" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <SectionHeader eyebrow="Experience" title="Practical engineering momentum.">
            From automation at Cisco to full-stack product work and machine
            learning internships, each role sharpened a different part of the
            software delivery loop.
          </SectionHeader>

          <div className="timeline">
            {experiences.map((item) => (
              <article
                className={`timeline-item ${item.accent === 'current' ? 'is-current' : ''}`}
                key={item.company}
              >
                <div className="timeline-pin" />
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span>{item.date}</span>
                    <span>
                      <MapPin size={15} aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <h3>{item.company}</h3>
                  <p className="role">{item.role}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <SectionHeader eyebrow="Projects" title="Built for real workflows.">
            These projects show the mix of interface thinking, API design,
            database modeling, and operational workflows in my portfolio.
          </SectionHeader>

          <div className="project-grid">
            {projects.map(({ icon: Icon, ...project }) => (
              <article className="project-card" key={project.title}>
                <div className="project-topline">
                  <Icon aria-hidden="true" />
                  <span>{project.type}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-list" aria-label={`${project.title} technologies`}>
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeader eyebrow="Skills" title="Tools I use to ship and test.">
            A practical stack covering programming, automation, frameworks,
            databases, delivery tools, and computer science fundamentals.
          </SectionHeader>

          <div className="skill-layout">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section certifications-section">
          <SectionHeader eyebrow="Certifications" title="Professional credentials." />
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <article className="cert-card" key={cert}>
                <div className="cert-icon">
                  <Award size={21} aria-hidden="true" />
                </div>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{cert}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <SectionHeader eyebrow="Education" title="Academic foundation." />
          <article className="education-panel">
            <div className="education-mark">
              <GraduationCap size={32} aria-hidden="true" />
            </div>
            <div>
              <span>Government Engineering College, Karwar</span>
              <h3>Bachelor of Engineering in Computer Science and Engineering</h3>
              <p>
                Built a strong base in software engineering, computer science
                fundamentals, algorithms, data structures, operating systems, and
                practical development.
              </p>
            </div>
            <div className="education-meta">
              <strong>CGPA 7.68/10</strong>
              <span>2020 - 2024</span>
            </div>
          </article>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div>
              <span className="contact-eyebrow">Contact</span>
              <h2>Let’s build clean, reliable software.</h2>
              <p>
                I am open to software engineering, automation testing, and
                full-stack development opportunities.
              </p>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                {profile.email}
              </a>
              <a href={`tel:+91${profile.phone}`}>
                <Phone size={18} aria-hidden="true" />
                +91 {profile.phone}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={18} aria-hidden="true" />
                LinkedIn
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GitBranch size={18} aria-hidden="true" />
                GitHub
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Ganesh Naik</span>
        <span>{profile.location}</span>
      </footer>
    </div>
  )
}

export default App
