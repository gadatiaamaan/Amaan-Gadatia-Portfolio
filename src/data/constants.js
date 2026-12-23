// All of the site's content. Image paths are relative to public/images.
// Keep this file free of imports: the job match function in netlify/functions reads it too.

// Years in software engineering roles, counting overlapping months once and leaving out
// the internship, which is why the page says "3+". A test checks this against the dates in `experiences`.
export const experienceYears = 3;

// Bio information for the personal portfolio website
export const Bio = {
  name: "Amaan Gadatia",
  credential: "MS",
  status: "Actively looking for my next software role",
  location: "Plano, TX",
  workAuthorization: "US citizen",
  openTo: "Open to remote across the US, or on-site and hybrid in DFW, Chicago, and Indianapolis",
  roles: [
    "Software Engineer",
    "Java Developer",
    "Full-Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
  ],
  description:
    `I have ${experienceYears}+ years of experience in software engineering, and built high-volume payment systems at USAA while earning a Master's in AI from Georgia Tech with a 4.0. Now I'm looking for a team that needs dependable backend and full-stack engineering, and someone who can put AI to work in real products.`,
  resume:
    "https://drive.google.com/file/d/1J778LqTU3oIBkRvtxl5fRYvtpd7Fiwjv/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/amaangadatia/",
  github: "https://github.com/gadatiaamaan",
};

// Credentials shown beside the introduction
export const credentials = [
  { id: "georgia-tech", img: "logos/gt.webp", title: "MS in Computer Science, AI", detail: "Georgia Tech, 4.0 GPA, 2026" },
  { id: "oxford", img: "logos/oxford.webp", title: "Artificial Intelligence Programme", detail: "Oxford Saïd Business School, 2026" },
];

// Headline numbers shown under the introduction
export const metrics = [
  { value: `${experienceYears}+ years`, label: "building production software with Java, React, and SQL" },
  { value: "$58B+", label: "in annual insurance payments run through systems I supported at USAA" },
  { value: "3–5K", label: "transactions per second through event-driven services I built" },
  { value: "~70%", label: "lower system latency after observability and alerting work" },
  { value: "4.0 GPA", label: "in my Georgia Tech AI master's, earned while working full‑time, plus an Oxford AI certificate" },
];

/*
 * Skills section data
 *
 * Tools have a logo: `icon` is a file in public/icons.
 * Set `mono: true` on black logos so they turn white in the dark theme.
 * Tools without a logo that reads well at this size use `glyph` (see components/Skills/glyphs.js).
 *
 * Within each group, skills are sorted by how many roles and projects use them.
 * That count comes from the `skills`, `tags` and `alsoUses` lists further down.
 */
export const skills = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: "java.svg" },
      { name: "Python", icon: "python.svg" },
      { name: "JavaScript", icon: "javascript.svg" },
      { name: "TypeScript", icon: "typescript.svg" },
      { name: "SQL", glyph: "database" },
      { name: "C++", icon: "cplusplus.svg" },
      { name: "Groovy", icon: "groovy.webp" },
      { name: "C", icon: "c.svg" },
      { name: "HTML", icon: "html5.svg" },
      { name: "CSS", icon: "css3.svg" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: "spring.svg" },
      { name: "Apache Kafka", icon: "apachekafka.svg", mono: true },
      { name: "Spring Security", icon: "springsecurity.svg" },
      { name: "Spring Data JPA / Hibernate", icon: "hibernate.svg" },
      { name: "Spring AI", icon: "spring.svg" },
      { name: "Node.js", icon: "nodejs.svg" },
      { name: "Express.js", icon: "express.svg", mono: true },
      { name: "JSON Web Token (JWT)", icon: "jsonwebtokens.svg", mono: true },
      { name: "Maven", icon: "maven.svg" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: "react.svg" },
      { name: "Next.js", icon: "nextjs.svg", mono: true },
      { name: "Redux", icon: "redux.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss.svg" },
      { name: "Vite", icon: "vitejs.svg" },
      { name: "shadcn/ui", icon: "shadcnui.svg", mono: true },
      { name: "Styled Components", icon: "styledcomponents.svg" },
      { name: "Bootstrap", icon: "bootstrap.svg" },
      { name: "jQuery", icon: "jquery.svg" },
      { name: "Axios", icon: "axios.svg" },
      { name: "Figma", icon: "figma.svg" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "aws.svg" },
      { name: "Docker", icon: "docker.svg" },
      { name: "GitHub Actions", icon: "githubactions.svg" },
      { name: "Git", icon: "git.svg" },
      { name: "GitHub", icon: "github.svg", mono: true },
      { name: "Splunk", glyph: "monitoring" },
      { name: "Netlify", icon: "netlify.svg" },
      { name: "Vercel", icon: "vercel.svg", mono: true },
      { name: "Render", icon: "render.svg", mono: true },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql.svg" },
      { name: "MySQL", icon: "mysql.svg" },
      { name: "SQL Server", icon: "microsoftsqlserver.svg" },
      { name: "MongoDB", icon: "mongodb.svg" },
      { name: "SQLite", icon: "sqlite.svg" },
      { name: "Flyway", icon: "flyway.svg" },
    ],
  },
  {
    title: "AI & Data",
    skills: [
      { name: "OpenAI API", icon: "openai.svg", mono: true },
      { name: "Google Gemini", icon: "googlegemini.svg" },
      { name: "Claude", icon: "claude.svg" },
      { name: "ChatGPT", icon: "openai.svg", mono: true },
      { name: "GitHub Copilot", icon: "githubcopilot.svg", mono: true },
      { name: "NumPy", icon: "numpy.svg" },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "JUnit", icon: "junit.svg" },
      { name: "Testcontainers", glyph: "container" },
      { name: "MockMvc", icon: "spring.svg" },
      { name: "Postman", icon: "postman.svg" },
      { name: "Espresso", glyph: "device" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "IntelliJ IDEA", icon: "intellij.svg" },
      { name: "Visual Studio Code", icon: "vscode.svg" },
      { name: "Android Studio", icon: "androidstudio.svg" },
      { name: "Azure Data Studio", glyph: "query" },
      { name: "Jira", icon: "jira.svg" },
      { name: "Vim", icon: "vim.svg" },
      { name: "Linux/Unix", icon: "linux.webp" },
      { name: "macOS", icon: "apple.svg", mono: true },
      { name: "Windows", icon: "windows11.svg" },
      { name: "Android", icon: "android.svg" },
    ],
  },
];

// Concepts and practices have no logos, so they are listed as text
export const concepts = [
  {
    title: "Architecture",
    skills: [
      { name: "RESTful APIs" },
      { name: "Microservices" },
      { name: "Distributed Systems" },
      { name: "Object-Oriented Programming" },
      { name: "Data Structures" },
      { name: "Data Modeling" },
      { name: "NoSQL" },
    ],
  },
  {
    title: "Artificial intelligence",
    skills: [
      { name: "Large Language Models" },
      { name: "Generative AI" },
      { name: "Prompt Engineering" },
      { name: "Deep Learning" },
      { name: "AI-Assisted Development" },
      { name: "Enterprise AI Strategy" },
    ],
  },
  {
    title: "Delivery",
    skills: [
      { name: "CI/CD" },
      { name: "Integration Testing" },
      { name: "Unit Testing" },
      { name: "End-to-End Testing" },
      { name: "Agile / Scrum" },
      { name: "Technical Documentation" },
    ],
  },
];

/*
 * Experiences section data
 * The first three highlights are always visible; the rest open with a button.
 * `type` and `setting` are shown under the dates.
 * `shortName` is used where other sections link to a role or school.
 * `alsoUses` links a role or project to a skill without showing an extra tag.
 */
export const experiences = [
  {
    id: "usaa",
    img: "logos/usaa.webp",
    role: "Software Engineer",
    company: "USAA",
    date: "May 2024 - Dec 2026",
    type: "Full-time",
    setting: "On-site in Plano, TX",
    highlights: [
      "Engineered and maintained core payment platforms in the Source-to-Pay & Treasury organization, supporting systems that process $58B+ in annual Life and P&C insurance disbursements.",
      "Designed and built event-driven microservices and web interfaces with Java, Spring Boot, Kafka, SQL, and React, handling 3–5K transactions per second with high availability and fault tolerance.",
      "Cut system latency by ~70% through stronger observability, standardized health monitoring, and proactive alerting, while resolving production incidents and reconciliation failures.",
      "Architected RESTful APIs and Kafka integrations connecting SAP, FIS, and third-party payment providers to improve throughput, interoperability, and data consistency.",
      "Contributed to split disbursements, legacy migrations, SAP payment engine enhancements, and payment modernization across ACH, credit card payments, refunds, and reconciliation.",
      "Supported consistent weekly deployments with unit, integration, and end-to-end testing, CI/CD pipelines, code reviews, and automated rollback strategies.",
      "Worked in an Agile environment with architects, product owners, treasury, and procurement, using AI-assisted development tools to speed up delivery.",
    ],
    skills: [
      "Java", "Spring Boot", "Apache Kafka", "SQL", "React", "Groovy",
      "RESTful APIs", "Microservices", "Distributed Systems", "AWS", "Docker",
      "CI/CD", "SAP Integration", "FIS Integration", "Payment Processing",
      "Agile", "Git",
    ],
    alsoUses: ["Unit Testing", "Integration Testing", "End-to-End Testing", "AI-Assisted Development"],
  },
  {
    id: "abraham",
    img: "logos/abraham.webp",
    role: "Software Engineer & Client Specialist",
    company: "Abraham Technologies LLC",
    shortName: "Abraham Technologies",
    date: "Dec 2023 - Dec 2025",
    type: "Seasonal",
    setting: "Remote",
    highlights: [
      "Early, core member of a lean startup, working across software engineering, client relations, and business development.",
      "Worked directly with clients and senior engineers to turn project requirements into clean, reliable solutions built with React, JavaScript, Java, and SQL.",
      "Contributed to front-end and back-end development, integrated APIs and web services, and upheld rigorous testing and debugging standards.",
      "Served as the bridge between technical and client-facing teams, ensuring smooth project handoffs.",
      "Helped recruit new clients and expand the company's footprint.",
    ],
    skills: [
      "React.js", "JavaScript", "HTML", "CSS", "Java", "SQL", "Git", "API",
      "Web Services", "Client Relations", "Software Testing", "Debugging",
      "Quality Assurance", "Business Development",
    ],
  },
  {
    id: "infosys",
    img: "logos/infosys.webp",
    role: "Software Engineer Intern",
    company: "Infosys Limited",
    shortName: "Infosys",
    date: "Jun 2023 - Aug 2023",
    type: "Internship",
    setting: "On-site in Indianapolis, IN",
    highlights: [
      "Led a group of interns building the NoCode Platform, a full-stack web application, and contributed to both the front end and back end.",
      "Designed and implemented a drag-and-drop page builder, dynamic form builder, and style builder with React, Redux, and Bootstrap.",
      "Built a secure database access layer with Java Spring Boot and MySQL, including JWT-based authentication.",
      "Contributed to API design and managed team code with Git and GitHub.",
      "Ran user training and documented installation, configuration, and maintenance, delivering on time and within budget.",
    ],
    skills: [
      "Java", "Spring Boot", "React", "Redux", "JavaScript", "MySQL", "JWT",
      "Bootstrap", "Node.js", "HTML", "CSS", "API", "Git", "GitHub", "Figma",
    ],
    alsoUses: ["Technical Documentation"],
  },
  {
    id: "iu",
    img: "logos/iu.webp",
    role: "Information Technology Support Specialist",
    company: "Indiana University - University Information Technology Services",
    shortName: "Indiana University",
    date: "Sept 2022 - May 2023",
    type: "Part-time",
    setting: "Hybrid in Indianapolis, IN",
    highlights: [
      "Delivered tier 1 technical support to students, faculty, and staff by phone, email, chat, and walk-in.",
      "Resolved issues across desktop, mobile, central systems, and campus networking.",
      "Improved technical documentation in the IU Knowledge Base for internal and public use, and logged client interactions for future reference.",
    ],
    skills: [
      "Technical Support", "Troubleshooting", "Documentation",
      "Customer Service", "Problem Solving", "Client Relations",
      "Operating Systems", "Computer Networking",
    ],
  },
  {
    id: "lilly",
    img: "logos/lilly.svg",
    role: "Contracting Department Co-Op Intern",
    company: "Eli Lilly and Company",
    shortName: "Eli Lilly",
    date: "Jul 2019 - Jun 2020",
    type: "Co-op",
    setting: "On-site in Indianapolis, IN",
    highlights: [
      "Built and managed the Contracting Department web page.",
      "Kept clientele, vendor, and contract information current in the department's tracking database.",
      "Worked with vendors, contractors, and professional services personnel to process orders.",
      "Coordinated department meetings and produced documents, spreadsheets, and presentations for internal teams.",
    ],
    skills: [
      "Web Page Management", "SharePoint", "Database Management",
      "Microsoft Office", "Data Entry", "Vendor Relations",
      "Contract Management", "Document Management", "Meeting Coordination",
    ],
  },
];

/*
 * Strengths section data
 * Each strength needs a fact from a role, project, or school, and `evidence` lists their ids.
 * The job match uses these too.
 */
export const strengths = [
  {
    title: "Solving problems",
    items: [
      {
        name: "Problem solving",
        proof: "Resolved production incidents and payment reconciliation failures, and helped cut system latency by about 70%.",
        evidence: ["usaa"],
      },
      {
        name: "Critical thinking",
        proof: "Weigh the trade-offs before choosing a design, and write down why. The overview of my login app explains why it uses sessions and not tokens.",
        evidence: ["login-auth"],
      },
      {
        name: "Creativity",
        proof: "Designed a drag-and-drop builder that lets people create web pages without writing code.",
        evidence: ["infosys"],
      },
      {
        name: "Attention to detail",
        proof: "Tested a bank ledger by cutting it off at every byte, to prove that it recovers from a crash at any point.",
        evidence: ["bank-atm"],
      },
      {
        name: "Systems thinking",
        proof: "Connected payment services with SAP, FIS, and outside payment providers, keeping data consistent across all of them.",
        evidence: ["usaa"],
      },
    ],
  },
  {
    title: "Always growing",
    items: [
      {
        name: "Willingness to learn",
        proof: "Earned a master's in AI with a 4.0 and an Oxford AI certificate while working full-time.",
        evidence: ["georgia-tech", "oxford"],
      },
      {
        name: "Adaptability",
        proof: "Moved from contract administration to IT support, a startup, and large-scale payment systems, learning a new field each time.",
        evidence: ["lilly", "iu", "abraham", "usaa"],
      },
      {
        name: "Curiosity",
        proof: "Built classic data structures from scratch, including the kind of tree behind many databases.",
        evidence: ["b-tree", "search-tree"],
      },
      {
        name: "Openness to feedback",
        proof: "Work with code reviews as part of weekly releases, and go back to rebuild my own early projects when I know a better way.",
        evidence: ["usaa", "matrix-calculator"],
      },
      {
        name: "Composure under pressure",
        proof: "Resolved production incidents in systems that handle thousands of transactions per second.",
        evidence: ["usaa"],
      },
    ],
  },
  {
    title: "Working with people",
    items: [
      {
        name: "Communication",
        proof: "Connected technical and client-facing teams at a startup, and gave technical support to students, faculty, and staff.",
        evidence: ["abraham", "iu"],
      },
      {
        name: "Written communication",
        proof: "Improved support articles in the IU Knowledge Base, and wrote the installation and maintenance guides for an internship project.",
        evidence: ["iu", "infosys"],
      },
      {
        name: "Teamwork",
        proof: "Build payment systems alongside architects, product owners, treasury, and procurement.",
        evidence: ["usaa"],
      },
      {
        name: "Leadership",
        proof: "Led a group of interns building a full-stack platform, and have led a youth community organization as president since 2023.",
        evidence: ["infosys", "noor"],
      },
      {
        name: "Mentoring",
        proof: "Built mentorship programs for a youth organization, and trained people to use the platform my intern team made.",
        evidence: ["noor", "infosys"],
      },
    ],
  },
  {
    title: "Getting it done",
    items: [
      {
        name: "Ownership",
        proof: "Took MyCareerTrack from an idea to a released product, including its tests, documentation, and deployment.",
        evidence: ["mycareertrack"],
      },
      {
        name: "Dependability",
        proof: "Support weekly releases, with testing and rollback plans, for systems that pay out more than $58 billion a year.",
        evidence: ["usaa"],
      },
      {
        name: "Time management",
        proof: "Delivered an internship project on time and within budget, and kept straight A's alongside a full-time job.",
        evidence: ["infosys", "georgia-tech"],
      },
      {
        name: "Initiative",
        proof: "Went beyond engineering at a startup to help recruit new clients and grow the business.",
        evidence: ["abraham"],
      },
      {
        name: "Customer focus",
        proof: "Turned client needs into working software at a startup, and made a training platform accessible to students with visual impairments.",
        evidence: ["abraham", "visionaid"],
      },
    ],
  },
];

// Education section data
export const education = [
  {
    id: "georgia-tech",
    img: "logos/gt.webp",
    school: "Georgia Institute of Technology",
    shortName: "Georgia Tech",
    degree: "Master of Science, Computer Science (Artificial Intelligence Specialization)",
    date: "Aug 2024 - May 2026",
    grade: "4.0 GPA",
    desc: "Earned straight A's across all coursework while working full-time as a Software Engineer at USAA.",
    topics: [
      "Artificial Intelligence", "Natural Language Processing",
      "Knowledge-Based AI", "Cognitive Science", "AI Ethics", "Cybersecurity",
      "Data Analytics", "Software Development Processes",
    ],
  },
  {
    id: "oxford",
    img: "logos/oxford.webp",
    school: "University of Oxford, Saïd Business School",
    shortName: "Oxford",
    degree: "Oxford Artificial Intelligence Programme (Executive Certificate)",
    date: "Sep 2026 - Nov 2026",
    grade: "Certificate earned Dec 2026",
    credentialUrl: "https://oxford.credential.getsmarter.com/048655d8-56ef-4c39-9b83-befe0853a813",
    desc: "Studied the strategic deployment, ethical implications, and business applications of AI, and how to drive adoption at the enterprise level.",
    topics: [
      "Supervised, Unsupervised & Reinforcement Learning", "Neural Networks", "Deep Learning",
      "Generative AI", "Large Language Models", "Natural Language Processing", "Computer Vision", "AI Strategy",
    ],
  },
  {
    id: "purdue",
    img: "logos/purdue.webp",
    school: "Purdue University, Purdue School of Science - PUI",
    shortName: "Purdue University",
    degree: "Bachelor of Science, Computer Science (Minor in Mathematics)",
    date: "Aug 2020 - Dec 2023",
    grade: "3.61 GPA",
    desc: "Made the Dean's List all seven semesters, specializing in software and web development.",
    topics: [
      "Data Structures", "Database Systems", "Operating Systems",
      "Computer Architecture", "Software Design", "Data Mining",
      "Security in Computing", "Theory of Computation",
    ],
  },
  {
    id: "pike",
    img: "logos/pike.webp",
    school: "Pike High School",
    degree: "Academic Honors Diploma",
    date: "Aug 2016 - May 2020",
    grade: "4.168 weighted GPA",
    desc: "Ranked 24th in my class and made the Honor Roll all eight semesters. Placed 2nd in the state in team web design, qualifying for nationals, and 7th in SQL with Business Professionals of America.",
    topics: [
      "National Honor Society", "Business Professionals of America",
      "Pike Ambassadors", "Key Club",
    ],
  },
];

// Community section data
export const community = [
  {
    id: "noor",
    role: "President",
    organization: "Noor Youth Halaqa",
    date: "Mar 2023 - Present",
    desc: "Lead a community organization for Muslim youth. Built mentorship programs, run events and service projects, and formed partnerships with local schools and organizations.",
  },
  {
    id: "gleaners",
    role: "Volunteer",
    organization: "Gleaners Food Bank of Indiana",
    date: "Jul 2019 - Jun 2020",
    desc: "Sorted and distributed groceries to families in need in the Indianapolis area.",
  },
];

/*
 * Projects section data
 * `summary` is the short text on the page; `description` is shown in the dialog.
 * `featured` gets a large card, `highlighted` gets a card with an image (keep these to a multiple of three,
 * so the row of cards is full), and the rest are listed under "More projects", newest first. `unlisted` projects
 * are left out of the section, but still open from the skills and the job match.
 * Set `illustration: true` when the image is a drawing and not a real screenshot.
 */
export const projects = [
  {
    id: "mycareertrack",
    featured: true,
    title: "MyCareerTrack: AI-Powered Job Search Platform",
    date: "2026",
    summary:
      "An open-source platform that keeps every application, interview, and follow-up in one place, scores each job against your profile, and tailors a resume without ever inventing experience.",
    description:
      "Built and launched an open-source, full-stack job search platform that keeps every application, deadline, interview, and follow-up in one place, with a dashboard showing what needs attention today. Paste a job posting or an interview email and the form fills itself in; each job gets a profile-match score with skill gaps, plus a tailored resume and cover letter. Integrated OpenAI and Google Gemini behind a provider-agnostic interface powering 6 AI features, with server-side guardrails that build every resume from real profile records so the AI can reword and prioritize but never invent experience. Built with a Java 21 Spring Boot REST API, PostgreSQL with Flyway migrations, and a React 19 + TypeScript frontend, shipped as a single Docker image with optional password sign-in, rate limiting, and SSRF protection. Backed by 100+ integration tests with JUnit and Testcontainers, CI on GitHub Actions, one-command Docker setup, and one-click deployment to Render.",
    image: "projects/mycareertrack.webp",
    gallery: [
      { image: "projects/mycareertrack-match.webp", caption: "Profile match with strengths and gaps" },
      { image: "projects/mycareertrack-resume.webp", caption: "A resume tailored from real profile entries" },
      { image: "projects/mycareertrack-autofill.webp", caption: "An interview filled in from an email" },
    ],
    tags: [
      "Java", "Spring Boot", "React.js", "TypeScript", "PostgreSQL", "LLMs",
      "OpenAI", "Spring Security", "Docker", "GitHub Actions",
    ],
    alsoUses: [
      "Flyway", "Google Gemini", "JUnit", "Testcontainers", "Render",
      "RESTful APIs", "Integration Testing", "CI/CD", "Generative AI",
    ],
    category: "Full-Stack",
    github: "https://github.com/gadatiaamaan/MyCareerTrack",
    webapp: "https://mycareertrack.netlify.app",
  },
  {
    id: "thermaroute",
    featured: true,
    title: "ThermaRoute: Cold-Chain Monitoring for Air Cargo",
    date: "2026",
    summary:
      "An open-source system that watches medicine shipped by air, forecasts which shipments will be ruined by heat, cold, or flight delays, and finds the fix in time.",
    description:
      "Insulin, vaccines, and many other medicines must stay within a temperature range from factory to pharmacy, and a delayed flight can leave them on a hot ramp or in a freezing hold. ThermaRoute watches every shipment's tracker as readings arrive, forecasts each one's chance of being ruined from flight delays and the weather, and recommends a cool-room hold or another flight when it is high. Built with Java 21, Spring Boot, Kafka Streams, and TimescaleDB, with a React and TypeScript dashboard. It replays three real days of 2024, with every flight between 17 US airports and their real delays and weather, using delay models built from a million flights. Across those days, acting on its forecasts cut ruined shipments from 16 to 1, saving $7.9M of medicine. It keeps a tamper-evident audit trail, escalates alerts that nobody acknowledges, and writes deviation reports with a template or Gemini, checking every number against the facts. Crash tests that killed a server or Kafka partway through a day lost nothing and stored nothing twice. Backed by 94 server tests, two of them whole days against real Kafka and TimescaleDB, with Prometheus and Grafana for monitoring.",
    image: "projects/thermaroute.webp",
    gallery: [
      { image: "projects/thermaroute-shipment.webp", caption: "A shipment held in a cool room before its flight" },
      { image: "projects/thermaroute-compare.webp", caption: "Three days with and without ThermaRoute acting" },
    ],
    tags: [
      "Java", "Spring Boot", "Apache Kafka", "Kafka Streams", "TimescaleDB", "React.js",
      "TypeScript", "Docker", "Distributed Systems", "Data Engineering",
    ],
    alsoUses: [
      "PostgreSQL", "Python", "DuckDB", "Monte Carlo Simulation", "Google Gemini", "Flyway",
      "JUnit", "Testcontainers", "Prometheus", "Grafana", "RESTful APIs", "GitHub Actions", "CI/CD",
      "Integration Testing", "Maven", "Vite", "SQL",
    ],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/ThermaRoute",
    webapp: "https://thermaroute.netlify.app",
  },
  {
    id: "steadyhook",
    highlighted: true,
    title: "SteadyHook: Reliable Webhook Delivery",
    date: "2026",
    summary:
      "An open-source service that delivers messages between apps and keeps trying until they arrive, even when an app or one of its own servers goes down.",
    description:
      "Apps tell each other about events with small messages called webhooks, and those are often lost when the receiving app is down. SteadyHook saves each one first, then keeps trying until it arrives. Built with Java 21, Spring Boot, Kafka, and PostgreSQL, with a live React dashboard. A broken app is paused without slowing down the others, and every message is signed. In crash tests that killed a server or Kafka partway through 20,000 deliveries, every message still arrived. On one laptop it delivers about 800 to 1,000 messages per second. Backed by 63 server tests, 16 of them against real PostgreSQL and Kafka, with Prometheus and Grafana for monitoring.",
    image: "projects/steadyhook.webp",
    gallery: [
      { image: "projects/steadyhook-endpoints.webp", caption: "One app is paused while the other keeps receiving" },
    ],
    tags: [
      "Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "React.js", "TypeScript",
      "Docker", "Distributed Systems", "Prometheus", "Grafana",
    ],
    alsoUses: [
      "Flyway", "JUnit", "Testcontainers", "RESTful APIs", "GitHub Actions", "CI/CD",
      "Unit Testing", "Integration Testing", "Maven", "Vite", "SQL",
    ],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/SteadyHook",
    webapp: "https://steadyhook.netlify.app",
  },
  {
    id: "visionaid",
    highlighted: true,
    title: "VisionAid STATS",
    date: "2025",
    summary:
      "An open-source app that runs training programs for visually impaired students. I led its accessibility work and analytics dashboard.",
    description:
      "Contributed to a multi-semester, open-source web application built for VisionAid Academy to manage training programs for visually impaired students. Led development on accessibility improvements (ARIA roles, keyboard navigation, screen reader compatibility), a dynamic analytics dashboard with enrollment trend graphs, bulk student registration, role-based access control for four user types, and a configurable dropdown system. Built with Next.js, React, and MySQL, and deployed via Vercel with Google OAuth authentication.",
    image: "projects/visionaid.webp",
    illustration: true,
    tags: [
      "Next.js", "React.js", "MySQL", "Accessibility", "JavaScript",
      "Google OAuth", "Vercel", "PWA", "ARIA", "Role-Based Access Control",
      "Computing for Good",
    ],
    category: "Full-Stack",
    github: "",
    webapp: "https://visionaid-stats-ng.vercel.app",
  },
  {
    id: "job-offers",
    highlighted: true,
    title: "Job Offer Comparison App",
    date: "2025",
    summary:
      "An Android app that ranks job offers with a weighted score and compares them side by side.",
    description:
      "Developed a single-user Android application that helps users compare multiple job offers in a structured and quantitative way. Users enter current and offered job details, adjust weighted comparison settings, and generate ranked lists with side-by-side comparisons. Built with Java and Android Studio, the app features local SQLite persistence, input validation, a weighted scoring formula, and end-to-end Espresso UI tests with CI via GitHub Actions.",
    image: "projects/job-offers.webp",
    illustration: true,
    tags: [
      "Java", "Android Studio", "SQLite", "Espresso", "JUnit 4", "JaCoCo",
      "GitHub Actions", "Android 14", "Object-Oriented Design", "Agile",
    ],
    alsoUses: ["End-to-End Testing", "CI/CD"],
    category: "Mobile",
    github: "",
    webapp: "",
  },
  {
    id: "low-code",
    title: "Low-Code No-Code Platform",
    date: "2023",
    summary:
      "A drag-and-drop page builder that lets businesses create web pages without code, built at Infosys.",
    description:
      "Led a collaborative effort at Infosys to develop a Low-Code No-Code Platform that simplifies web page creation for businesses. The stack included React for the front end, Java Spring Boot for the back end, and MySQL for data, with JWT authentication. Businesses could create web pages without the complexities of coding.",
    image: "projects/low-code.webp",
    illustration: true,
    tags: [
      "React.js", "Java", "Spring Boot", "MySQL", "Spring Security", "JWT", "API",
    ],
    category: "Full-Stack",
    github: "",
    webapp: "",
  },
  {
    id: "bank-atm",
    title: "Bank ATM",
    date: "2023",
    summary: "A Java ATM built on a ledger, with exact amounts, protected PINs, and transfers that survive a crash.",
    description:
      "A terminal ATM in Java 21 where customers deposit, withdraw, and send money, and an admin manages accounts and interest. Every change is saved to an append-only ledger before it takes effect, and a transfer is a single record, so it can't stop halfway. Amounts are whole cents, PINs are stored only as salted hashes, and three wrong tries lock an account. The 51 tests include cutting the ledger off at every byte to prove that it recovers from a crash.",
    tags: ["Java", "Event Sourcing", "Crash Recovery", "Object-Oriented Programming (OOP)"],
    alsoUses: ["Maven", "JUnit", "Unit Testing", "Hashing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Bank-ATM",
    webapp: "",
  },
  {
    id: "chat",
    title: "Real-Time Chat Application",
    date: "2023",
    summary:
      "A multithreaded chat server and desktop app with rooms and saved messages, built directly on sockets.",
    description:
      "A chat server and desktop app written with only Python's standard library. People join rooms by name, see who is there, and find the latest messages waiting when they return. The server gives each connection its own send queue, so one slow client can't hold up the room, and it delivers messages in the same order to everyone. Messages are saved in SQLite. Tests run against a real server and cover simultaneous senders, lost connections, and invalid input.",
    tags: ["Python", "Socket Programming", "Threading", "SQLite", "Tkinter", "Networking"],
    alsoUses: ["Unit Testing", "Integration Testing"],
    category: "Full-Stack",
    github: "https://github.com/gadatiaamaan/Real-Time-Chat-Application",
    webapp: "",
  },
  {
    id: "arc-agi",
    title: "ARC-AGI Benchmark Agent",
    date: "2026",
    summary:
      "An AI agent that works out the rule behind a visual puzzle from a few examples, then applies it to a new one.",
    description:
      "Designed and built an autonomous AI agent capable of solving abstract visual reasoning problems from the ARC-AGI benchmark, a rigorous test of artificial general intelligence that evaluates pattern recognition, spatial reasoning, and rule generalization. The agent achieved a 95.8% accuracy rate (92/96) across all problem sets by analyzing input-output grid patterns, inferring the underlying transformation rules, and generalizing them to unseen test cases. Built a scalable library of grid transformations and a scoring pipeline that evaluates and composes multi-step reasoning sequences dynamically, so the agent can tackle challenges that no single operation could solve.",
    image: "projects/arc-agi.webp",
    illustration: true,
    tags: [
      "Python", "NumPy", "AI Agent", "Knowledge-Based AI", "Heuristic Search",
      "Pattern Recognition", "Algorithm Design", "Grid Transformations",
    ],
    category: "AI / ML",
    github: "",
    webapp: "",
  },
  {
    id: "login-auth",
    title: "Login Authentication App",
    date: "2024",
    summary:
      "A full-stack sign-in system where people can see every device using their account and sign out of any of them.",
    description:
      "Accounts and sign-in built with React, Express, and MongoDB. Passwords are stored only as salted scrypt hashes, and the browser holds a random session token that scripts can't read. Changing a password ends every other session in the same database step. Guesses are counted before they are checked, so sending many at once doesn't get past the limit. Tested with 27 API tests against a real MongoDB and 5 browser tests in Chrome.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Web Security", "Tailwind CSS"],
    alsoUses: ["Vite", "JavaScript", "RESTful APIs", "NoSQL", "GitHub Actions", "CI/CD", "Integration Testing", "End-to-End Testing"],
    category: "Full-Stack",
    github: "https://github.com/gadatiaamaan/Login-Authentication-Application",
    webapp: "",
  },
  {
    id: "spell-checker",
    title: "Spell Checker",
    date: "2022",
    summary: "Finds spelling mistakes in text and files, and ranks the most likely corrections.",
    description:
      "A C++17 spell checker with a 240,000-word dictionary and a hash table written from scratch. It checks words, sentences, and whole files, and finds corrections using Damerau-Levenshtein edit distance, ranked by how common each word is. It understands word endings and possessives, and skips web addresses, code, and acronyms. On a list of 95 common misspellings, the right word was the first suggestion for 85 and in the top five for all of them.",
    tags: ["C++", "Data Structures", "Hashing", "Algorithms", "Edit Distance", "File I/O"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Dictionary-Spelling-Checker",
    webapp: "",
  },
  {
    id: "portfolio",
    unlisted: true,
    title: "Personal Portfolio Website",
    date: "2024",
    summary:
      "This site. A React app with an AI job match, where every skill links to the work that used it.",
    description:
      "The site you're looking at: a responsive, accessible React application with dark and light themes. The skills section is generated from the same data as the experience and projects sections, so each skill links to the roles and projects that used it. The job match uses Claude through a Netlify Function, and code checks that every claim points to a real entry on this site. Styled with Styled Components, versioned with Git, and hosted on Netlify.",
    image: "projects/portfolio.webp",
    tags: [
      "React.js", "Styled Components", "JavaScript", "HTML", "CSS", "Netlify",
      "Responsive Design", "Git", "GitHub",
    ],
    category: "Front-End",
    github: "https://github.com/gadatiaamaan/Amaan-Gadatia-Portfolio",
    webapp: "https://amaangadatiaportfolio.netlify.app",
  },
  {
    id: "b-tree",
    title: "B-Tree",
    date: "2022",
    summary: "The data structure behind many databases, in C++, with range searches that skip most of the tree.",
    description:
      "A B-tree written from scratch as a reusable C++17 template, with a program that draws it as it changes. It supports adding, removing, finding, and range searches, and the number of children in each node is configurable. With a million keys, nodes of up to 256 children need only 3 levels. Tests verify every rule of the structure and compare it with the standard library's std::set after each of 12,000 random changes, for five node sizes.",
    tags: ["C++", "Data Structures", "Algorithms", "Database Indexing"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/B-Tree",
    webapp: "",
  },
  {
    id: "search-tree",
    title: "Self-Balancing Binary Search Tree",
    date: "2022",
    summary:
      "An AVL tree in C++ that stays fast in any order and finds the k-th smallest value in O(log n).",
    description:
      "A self-balancing binary search tree written from scratch as a reusable C++17 template, with a program that draws the tree as it changes. Adding, removing, and finding a value all take O(log n) steps. Each node also stores the size of its subtree, so the k-th smallest value is found by following a single path. Tests compare it with the standard library's std::set after each of 20,000 random changes.",
    tags: ["C++", "Data Structures", "Algorithms", "AVL Tree", "Recursion"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Binary-Search-Tree",
    webapp: "",
  },
  {
    id: "expression-evaluator",
    title: "Expression-Based Evaluator",
    date: "2023",
    summary:
      "A C++ calculator that parses full expressions with the shunting-yard algorithm and explains any mistakes.",
    description:
      "A C++17 calculator that reads an expression such as (2 + 3) * 4, converts it to postfix with the shunting-yard algorithm, and evaluates it on a stack. The array and stack are written from scratch. Each step is a Command object created through an Abstract Factory, which lets the tests swap in a different set of commands. It catches overflow and division by zero, points out mistakes by position, and is tested with 10,000 random expressions.",
    tags: [
      "C++", "Data Structures", "Shunting-Yard Algorithm", "Command Pattern",
      "Abstract Factory Pattern", "Object-Oriented Design",
    ],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Expression-Based-Evaluator",
    webapp: "",
  },
  {
    id: "heap-merge",
    title: "Heap Merge",
    date: "2022",
    summary: "A C++ priority queue that merges with another in a handful of steps, even with millions of values.",
    description:
      "A skew heap written from scratch as a reusable C++17 template, with a program that draws two heaps and merges them. Adding, removing, and merging each take O(log n) steps on average. In one test, merging two heaps of a million numbers took 21 comparisons, where a standard array-based heap needed 3.7 million. It avoids recursion, so very deep trees can't overflow the stack, and is tested through 50,000 random changes and merges.",
    tags: ["C++", "Data Structures", "Algorithms", "Priority Queue"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Heap-Merge",
    webapp: "",
  },
  {
    id: "heap-of-students",
    unlisted: true,
    title: "Heap of Students",
    date: "2022",
    summary: "A C++ program that checks a file of student records and turns it into clear reports.",
    description:
      "Reads student records from a comma-separated file, validates every field, and writes four reports, including an alphabetical list and a summary of GPAs. A bad line is skipped with a message that gives its line number, field, and value. The highest GPAs are found with a bounded priority queue instead of sorting everyone. Written in C++17 with automatic memory management, and tested down to the exact text of each report.",
    tags: ["C++", "Data Validation", "File Processing", "Priority Queue"],
    alsoUses: ["Data Structures", "Algorithms", "Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Heap-of-Students",
    webapp: "",
  },
  {
    id: "matrix-calculator",
    title: "Matrix Calculator",
    date: "2022",
    summary: "Matrix math in modern C++, including determinants and inverses, with a full test suite.",
    description:
      "A command-line calculator built around a reusable C++17 Matrix class. It adds, subtracts, multiplies, scales, and transposes matrices, and finds determinants and inverses using Gaussian elimination with partial pivoting. I first wrote it in 2022 with manual memory management, then rebuilt it with automatic memory handling, input checks, and tests that include properties verified on random matrices.",
    tags: [
      "C++", "Object-Oriented Programming (OOP)", "Operator Overloading",
      "Linear Algebra",
    ],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Matrix-Calculator",
    webapp: "",
  },
  {
    id: "bubble-sort",
    unlisted: true,
    title: "Bubble Sort with Pointers",
    date: "2022",
    summary: "A C sorting function that works on any type of data, with a program that shows every swap.",
    description:
      "A generic bubble sort in C11 with the same style of interface as the standard library's qsort. It uses void pointers, byte-level swaps, and function pointers to sort numbers, words, or structs, and reports each swap through a callback. It stops early once the data is in order, and results match qsort for 2,000 random arrays. Written to practice pointers and memory, with the sort fully separate from the program that displays it.",
    tags: ["C", "Pointers", "Algorithms"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Pointers-Bubble-Sort",
    webapp: "",
  },
  {
    id: "horse-race",
    unlisted: true,
    title: "Horse Race",
    date: "2022",
    summary: "An animated race in the terminal, written in C++ both with and without classes to compare the two styles.",
    description:
      "The same simulation written in object-oriented and procedural C++17. Tests run 2,500 races in both versions and require every turn to match. Each race can be replayed from its number on any computer, and up to a million can be run at once to see the odds. The share of ties is checked against the exact probability, worked out from the rules of the race.",
    tags: ["C++", "Object-Oriented Design", "Simulation"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Horse-Race",
    webapp: "",
  },
  {
    id: "parsing-file-io",
    unlisted: true,
    title: "Parsing and File I/O",
    date: "2022",
    summary: "A small C++ program that reads a text file, checks every record, and saves the results safely.",
    description:
      "Reads records from a text file one at a time, so the size of the file doesn't matter. Numbers are parsed strictly, and a bad record is skipped with its line number and the reason. Results are written to a temporary file and renamed once they're complete, so a failure never damages an earlier result. Tested both as a parser and as a finished program working with real files.",
    tags: ["C++", "File Processing", "Data Validation"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/Parsing-and-File-I-O",
    webapp: "",
  },
  {
    id: "n-queens",
    title: "N-Queens",
    date: "2021",
    summary: "A C++ solver that places queens on a chessboard so none attack each other, for boards up to a million.",
    description:
      "Solves the classic N-Queens puzzle in three ways: backtracking with an explicit stack to list solutions, a direct construction that places a million queens without searching, and bitmasks to count every solution. Each square is checked in constant time by tracking columns and diagonals. Every answer is verified before it's shown, and the tests match the published solution counts for boards up to 12.",
    tags: ["C++", "Algorithms", "Backtracking", "Data Structures"],
    alsoUses: ["Unit Testing"],
    category: "Back-End",
    github: "https://github.com/gadatiaamaan/N-Queens",
    webapp: "",
  },
];
