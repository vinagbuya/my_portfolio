import { useState } from "react";

import {
  ArrowUpRight,
  Code2,
  Database,
  Server,
  Wrench,
  Mail,
  Menu,
  X,
  ExternalLink,
  GraduationCap,
  BriefcaseBusiness,
  Download,
  Monitor,
  Layers,
  ChevronRight,
} from "lucide-react";

const skills = [
  {
    category: "Frontend Development",
    icon: Monitor,
    description: "Building responsive and user-friendly interfaces.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    icon: Server,
    description: "Developing application logic and server-side systems.",
    technologies: ["PHP", "Laravel", "Node.js", "Express", "C#", "ASP.NET Core"],
  },
  {
    category: "Database Management",
    icon: Database,
    description: "Organizing, storing, and managing application data.",
    technologies: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    category: "Tools & Prototyping",
    icon: Wrench,
    description: "Tools for development, testing, and prototyping.",
    technologies: ["Git", "GitHub", "VS Code", "Postman", "Swagger", "Glide"],
  },
];


const projects = [
  {
    title: "AniTech",
    type: "Web Application",
    status: "Thesis Project",
    icon: Database,
    liveUrl: "https://anitech-0nk4.onrender.com/",
    description:
      "A Municipal Agriculture Office Information Management System with integrated mobile-based services for farmers in San Carlos City, Pangasinan.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "PWA"],
    details:
      "AniTech aims to improve the operations of the Municipal Agriculture Office through centralized farmer records, membership management, renewal processing, mortuary assistance, farmer inquiries, and reports. It also provides mobile-based services that allow farmers to access selected services.",
  },
  {
    title: "BuildConnect",
    type: "Prototype",
    status: "System Prototype",
    icon: Layers,
    description:
      "A Construction Service Provider and Job Matching System designed to connect clients with service providers.",
    technologies: ["Glide", "UI/UX Design", "Database Design"],
    details:
      "BuildConnect is a system prototype featuring job posting, service provider applications, customizable job requirements, and role-based access for companies, service providers, and administrators.",
  },{
  title: "Student Attendance Management System",
  type: "Mobile Application",
  status: "Android Studio Project",
  icon: Monitor,
  description:
    "An Android-based application developed to manage student records, courses, teachers, and attendance.",
  technologies: ["Kotlin", "Android Studio", "XML"],
  details:
    "This Android application includes student and teacher management, course records, attendance tracking, attendance history, and result displays. It uses Kotlin for application logic and XML for user interface layouts."
},
  {
  title: "AgriVision",
  type: "Prototype",
  status: "Figma Interactive Prototype",
  icon: Layers,
  description:
    "An interactive leaf scanner prototype designed to demonstrate plant disease detection and augmented reality-inspired treatment guidance.",
  technologies: ["Figma", "UI/UX Design", "Interactive Prototyping"],
  details:
    "AgriVision is a Figma prototype featuring five interactive screens: Home/Camera, Scanning, Detection Results, AR Overlay, and History. It demonstrates a simulated AI plant disease analysis workflow, including disease information, confidence indicators, severity levels, treatment recommendations, and an interactive AR-inspired treatment guide."
},
  {
    title: "Student Management System",
    type: "Web Application",
    status: "CRUD Application",
    icon: Server,
    liveUrl: "https://mma-crudop.onrender.com/",
    description:
      "A web-based application for managing student records through database-integrated CRUD operations.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    details:
      "This project implements Create, Read, Update, and Delete operations for student records. It uses Express.js for application routing and MongoDB for data storage.",
  },
  {
    title: "REST API Laboratory",
    type: "Backend",
    status: "API Development",
    icon: Code2,
    description:
      "A RESTful API application developed using ASP.NET Core with interactive API documentation.",
    technologies: ["C#", "ASP.NET Core", "Swagger"],
    details:
      "This laboratory project explores RESTful API development through CRUD endpoints, HTTP methods, Swagger documentation, endpoint testing, and authentication header implementation.",
  },
];


const filters = ["All", "Web Application", "Backend", "Prototype"];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#09090b] text-white">

      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#home" onClick={closeMenu} className="text-xl font-bold">
            Melvin <span className="text-purple-400">| Developer</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-purple-400"
                >
                  {item}
                </a>
              )
            )}
          </div>

          <a
            href="#contact"
            className="hidden rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium transition hover:bg-purple-500 md:block"
          >
            Let's Talk
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#09090b] px-6 py-5 md:hidden">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                  className="block py-3 text-gray-300 transition hover:text-purple-400"
                >
                  {item}
                </a>
              )
            )}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center px-6 pb-16 pt-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/10 blur-[140px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm text-purple-300">
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            IT STUDENT · ASPIRING DEVELOPER
          </div>

          <p className="mb-4 text-lg text-gray-400">Hello, I'm</p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
            Melvin<span className="text-purple-500">.</span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-purple-400 sm:text-4xl">
            Building Digital Solutions.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            An Information Technology student passionate about software
            development, web technologies, and creating practical digital
            solutions through programming and continuous learning.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg bg-purple-600 px-7 py-3.5 font-medium transition hover:-translate-y-1 hover:bg-purple-500"
            >
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-7 py-3.5 font-medium transition hover:border-purple-500 hover:text-purple-400"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex justify-center gap-7 text-gray-400">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:-translate-y-1 hover:text-purple-400"
            >
              <span className="text-sm font-semibold">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:-translate-y-1 hover:text-purple-400"
            >
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>
            <a
              href="mailto:melvinagbuya13@gmail.com"
              aria-label="Email"
              className="transition hover:-translate-y-1 hover:text-purple-400"
            >
              <Mail size={23} />
            </a>
          </div>

          <div className="mt-20 text-xs uppercase tracking-[0.3em] text-gray-600">
            Scroll to explore
            <div className="mt-4 text-xl">↓</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 border-t border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
              Get to know me
            </p>
            <h2 className="text-4xl font-bold sm:text-5xl">About Me</h2>

            <p className="mt-7 leading-8 text-gray-400">
              I am an Information Technology student interested in developing
              systems and applications that address real-world needs.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              My experience includes working with web development technologies,
              database management, REST APIs, and system prototyping. I enjoy
              learning new tools, solving technical problems, and turning
              concepts into functional applications.
            </p>

            <a
              href="#experience"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-purple-400 transition hover:text-purple-300"
            >
              More about my background <ChevronRight size={18} />
            </a>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-[#111116] p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Code2 size={30} />
            </div>

            <h3 className="text-2xl font-bold">My Development Approach</h3>

            <p className="mt-4 leading-8 text-gray-400">
              I value clean code, organized data, responsive interfaces, and
              practical solutions. I continue to improve my skills through
              academic projects, hands-on development, and independent learning.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/[0.03] p-4">
                <Layers className="mb-3 text-purple-400" size={24} />
                <p className="font-semibold">Full-Stack</p>
                <p className="mt-1 text-xs text-gray-500">Development interests</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-4">
                <Database className="mb-3 text-purple-400" size={24} />
                <p className="font-semibold">Database</p>
                <p className="mt-1 text-xs text-gray-500">Management</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-24 bg-[#0e0e12] px-6 py-28">
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
              Technologies & Tools
            </p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Technical Skills
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Technologies and tools I have explored and used in my development
              projects.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => {
              const Icon = group.icon;

              return (
                <div
                  key={group.category}
                  className="group rounded-2xl border border-white/10 bg-[#111116] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-950/20"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 transition duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">{group.category}</h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {group.technologies.length} technologies
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-6 text-gray-400">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.technologies.map((tech) => (
                      <span
                        key={tech}
                        title={tech}
                        className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-300 transition hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 px-6 py-28">
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
              My Recent Work
            </p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              A selection of my academic projects, application development,
              backend work, and system prototypes.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2.5 text-sm transition ${
                  activeFilter === filter
                    ? "border-purple-500 bg-purple-600 text-white"
                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-purple-500/50 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <article
                key={project.title}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#111116] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-600 group-hover:text-white">
                    <project.icon size={27} />
                  </div>
                  <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300">
                    {project.status}
                  </span>
                </div>

                <p className="mb-3 text-xs uppercase tracking-widest text-purple-400">
                  PROJECT {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="mt-4 flex-1 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-medium text-purple-400 transition hover:text-purple-300"
                >
                  View Project Details <ArrowUpRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="w-full max-w-lg rounded-2xl border border-purple-500/30 bg-[#141419] p-7 shadow-2xl shadow-purple-950/30"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <span className="text-xs uppercase tracking-widest text-purple-400">
                {selectedProject.status}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="text-gray-400 transition hover:text-white"
              >
                <X />
              </button>
            </div>

            <h3 id="project-modal-title" className="mt-5 text-3xl font-bold">
              {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-white hover:bg-violet-700 transition"
                  >
                    View Live Demo
                    <ExternalLink size={18} />
                  </a>
                )}
            </h3>

            <p className="mt-5 leading-8 text-gray-400">
              {selectedProject.details}
            </p>

            <h4 className="mt-7 font-semibold">Technologies Used</h4>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-purple-500/10 px-4 py-2 text-xs text-purple-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="mt-9 w-full rounded-lg bg-purple-600 py-3 font-medium transition hover:bg-purple-500"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 border-t border-white/10 bg-[#0e0e12] px-6 py-28"
      >
        <div className="mx-auto max-w-5xl">

          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
              My Background
            </p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Experience & Education
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-white/10 bg-[#111116] p-7">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <BriefcaseBusiness size={25} />
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                Work Experience
              </p>

              <h3 className="mt-4 text-xl font-bold">
                Student Assistant
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                MIS Office · Pangasinan State University - San Carlos City Campus
              </p>

              <p className="mt-5 leading-7 text-gray-400">
                Assisted with hardware and software support, university portal
                concerns, network connectivity troubleshooting, and technical
                tasks alongside the MIS team.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111116] p-7">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <GraduationCap size={25} />
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                Education
              </p>

              <h3 className="mt-4 text-xl font-bold">
                Bachelor of Science in Information Technology
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Pangasinan State University - San Carlos City Campus
              </p>

              <p className="mt-5 leading-7 text-gray-400">
                Developing knowledge and practical skills in programming,
                software development, databases, web technologies, and
                information systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 px-6 py-28">
        <div className="mx-auto max-w-4xl rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/40 to-[#111116] px-7 py-16 text-center sm:px-14">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Let's Connect.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            I'm always interested in learning, collaborating, and exploring
            opportunities in technology and software development.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-7 py-3.5 font-medium transition hover:-translate-y-1 hover:bg-purple-500"
          >
            <Mail size={18} /> Send Me an Email
          </a>

          <div className="mt-10 flex justify-center gap-7 text-gray-400">
            <a
              href="https://github.com/vinagbuya"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-purple-400"
            >
              <span className="text-sm font-semibold">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/melvin-agbuya-40803a352/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-purple-400"
            >
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <a href="#home" className="text-lg font-bold">
          Melvin <span className="text-purple-400">| Developer</span>
        </a>

        <p className="mt-3 text-sm text-gray-500">
          Built with React, Tailwind CSS, and Vite.
        </p>

        <p className="mt-2 text-xs text-gray-600">
          © {new Date().getFullYear()} Melvin. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
