import { Trophy, FileText, Rocket, Star, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const CURRENT_YEAR = new Date().getFullYear();

export const PROFILE = {
  firstName: "Devansh",
  lastName: "Tyagi",
  location: "New Delhi, India",
  role: "AI/ML Engineer",
  resumeFileName: "Devansh_Tyagi_Resume.pdf",
  metadataDescription:
    "AI/ML Engineer working in machine learning, computational research, and full-stack development.",
};

export const EDUCATION = {
  period: { start: "2022", end: "2026" },
  college: "Ramanujan College",
  university: "University of Delhi",
  degree: "B.Sc. (Hons.)",
  field: "Computer Science",
  cgpa: "8.39",
  cgpaLabel: "CGPA",
  distinction: "Top of class",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management",
    "Linear Algebra",
    "Multivariate Calculus",
    "Operating Systems",
    "Computer Networks",
  ],
  schoolResults: [
    { label: "Class X", score: "94.4%", note: "School topper", board: "CBSE" },
    { label: "Class XII", score: "93%", note: "School topper", board: "CBSE" },
  ],
};

export const CONTACT_EMAIL = "tyagidevansh3@gmail.com";

const EXPERIENCE = [
  {
    company: "LOUDER",
    role: "Full Stack Developer",
    duration: "Feb. 2025 – Apr. 2025",
    description: [
      "Rebuilt legacy ticketing systems end-to-end using the MERN stack.",
      "Reduced page load times by restructuring component hierarchies and data fetching.",
      "Improved database efficiency through schema redesign and strategic indexing.",
    ],
  },
];

const RESEARCH_DATASET_SIZE = "200,487";
const RESEARCH_ACCEPTANCE_DETAIL =
  "Accepted by Scientific Reports; publication pending.";

export const RESEARCH = {
  initiatedAt: "Aug. 2025",
  acceptedAt: { month: "Sept.", year: "2026" },
  datasetSize: RESEARCH_DATASET_SIZE,
  title:
    "Hybrid Machine Learning Framework for Predicting Electronic Bandgaps in Inorganic Crystals",
  status: "First-author manuscript · accepted",
  timelineTitle: "Materials Science Research initiated",
  timelineDetail: "Hybrid XGBoost ensemble for electronic bandgap prediction.",
  summary:
    "A reproducible pipeline that combines composition-aware features with a stacked ensemble to predict electronic bandgaps across hundreds of thousands of crystals. It also serves predictions through a production API.",
  topics: ["Materials Informatics", "Scientific ML", "Computational Discovery"],
  acceptanceDetail: RESEARCH_ACCEPTANCE_DETAIL,
  pipeline: [
    {
      step: "Problem",
      text: "Predict PBE bandgaps of inorganic crystals when 52.2% of the data is zero (metals).",
    },
    {
      step: "Dataset",
      text: `${RESEARCH_DATASET_SIZE} inorganic crystalline materials from the Materials Project.`,
    },
    {
      step: "Features",
      text: "86 compositional, structural, thermodynamic, magnetic and oxidation-state descriptors.",
    },
    {
      step: "Models",
      text: "XGBoost metal/nonmetal classifier, then a five-member XGBoost ensemble regressor.",
    },
    {
      step: "Deploy",
      text: "FastAPI · Redis · Next.js, real-time inference endpoint.",
    },
    {
      step: "Publish",
      text: RESEARCH_ACCEPTANCE_DETAIL,
    },
  ],
};

const TIMELINE = [
  {
    year: `${EDUCATION.period.start} – ${EDUCATION.period.end}`,
    title: `${EDUCATION.degree} ${EDUCATION.field}`,
    detail: `${EDUCATION.college}, ${EDUCATION.university}.`,
  },
  {
    year: EXPERIENCE[0].duration,
    title: `${EXPERIENCE[0].role} at ${EXPERIENCE[0].company}`,
    detail: EXPERIENCE[0].description[0],
  },
  {
    year: RESEARCH.initiatedAt,
    title: RESEARCH.timelineTitle,
    detail: RESEARCH.timelineDetail,
  },
  {
    year: `${RESEARCH.acceptedAt.month} ${RESEARCH.acceptedAt.year}`,
    title: "Manuscript accepted",
    detail: RESEARCH.acceptanceDetail,
  },
];

const PROJECTS = [
  {
    name: "CrystaLogiX - Materials Informatics Platform",
    flagship: true,
    blurb:
      "Full-stack materials informatics platform for electronic bandgap prediction using a two-stage XGBoost hurdle framework with conformal uncertainty quantification.",
    points: [
      "Designed a two-stage hurdle model for zero-inflated bandgap data: an XGBoost metal/nonmetal classifier followed by a five-member XGBoost ensemble regressor for nonmetals.",
      `Achieved a full-pipeline MAE of 0.2447 eV and R² of 0.8879 on a held-out test set, using a corpus of ${RESEARCH.datasetSize} Materials Project entries (PBE bandgaps).`,
      "Deployed with Next.js (Netlify), FastAPI + ONNX inference (Render), MongoDB Atlas, and Upstash Redis rate limiting.",
    ],
    stack: [
      "Python",
      "XGBoost",
      "ONNX",
      "Next.js",
      "FastAPI",
      "MongoDB",
      "Redis",
    ],
    demo: "https://crystalogix.devanshtyagi.app",
    repo: "https://github.com/devanshtyagi26/CrystaLogiX",
    isML: true,
  },
  {
    name: "Jarvis - Self-Hosted Server Platform",
    flagship: false,
    blurb:
      "Home server built from an old laptop, running web apps, photo and media services through Cloudflare Tunnel, with a custom Android app for monitoring.",
    points: [
      "Set up Ubuntu Server with Docker Swarm and Dokploy to host web apps, Immich and Jellyfin, with no router port forwarding.",
      "Built a Node.js status API and a React Native (Expo) app with an Android widget for service monitoring and remote commands.",
      "Fixed boot failures caused by an external drive using systemd automount and a delayed Docker restart.",
    ],
    stack: [
      "Ubuntu",
      "Docker Swarm",
      "Dokploy",
      "Cloudflare Tunnel",
      "Node.js",
      "React Native",
    ],
    repo: "https://github.com/devanshtyagi26/My-Home-Server",
    isML: false,
  },
  {
    name: "Delhi-NCR Air Quality Analysis",
    flagship: false,
    blurb:
      "Exploratory analysis and time-series visualization of a decade of NASA Giovanni satellite data for Delhi-NCR.",
    points: [
      "Improved data consistency by 70% through advanced preprocessing on large-scale multi-year environmental datasets.",
      "Identified a 15% decrease in CO and 20% increase in NOx emissions via time-series forecasting across 10 years of satellite observations.",
      "Produced geospatial visualizations of pollutant distributions over the Delhi-NCR region using GeoPandas and Matplotlib.",
    ],
    stack: ["Python", "Pandas", "GeoPandas", "Matplotlib", "NASA Giovanni"],
    isML: false,
  },
  {
    name: "PopcornPick - Movie Recommendation System",
    flagship: false,
    blurb:
      "Full-stack movie recommendation platform powered by a custom ML model serving personalized picks in real time.",
    points: [
      "Built a custom ML recommendation model improving content relevance and personalization by 30%.",
      "Deployed FastAPI REST endpoints that return real-time recommendations in under one second.",
    ],
    stack: ["Python", "FastAPI", "Scikit-learn", "Next.js"],
    demo: "https://popcornpickapp.devanshtyagi.app/",
    repo: "https://github.com/devanshtyagi26/PopcornPick",
    isML: true,
  },
  {
    name: "PingDot",
    flagship: false,
    blurb:
      "Always-on-top Windows utility that pulses a dot when a chosen WhatsApp contact sends a message. It shows no notifications or popups.",
    points: [
      "Built a frameless, transparent, click-through Electron overlay that floats above all windows including fullscreen apps.",
      "Polled WhatsApp Web's DOM via a preload script every 2.5s to detect unread badges without Puppeteer or any external Chromium dependency.",
      "Shipped as a single portable .exe with a tray icon for runtime contact switching and a config.json for dot size, color, position, and polling interval.",
    ],
    stack: ["Electron", "JavaScript", "HTML", "CSS"],
    repo: "https://github.com/devanshtyagi26/PingDot",
    isML: false,
  },
  {
    name: "Perceptron Playground",
    flagship: false,
    blurb:
      "Browser-based visualizer for a single-layer perceptron. It shows weight updates and decision boundary changes in real time.",
    points: [
      "Visualized real-time weight updates and decision boundary shifts to build intuition around linear classifier convergence.",
      "Explored how incremental perceptron training classifies linearly separable datasets through live visual feedback.",
      "Added interactive controls for learning rate, point count, and target line so learners can see how each affects the decision boundary.",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    demo: "https://perceptronplayground.devanshtyagi.app/",
    repo: "https://github.com/devanshtyagi26/Perceptron-Visualizer",
    isML: true,
  },

  {
    name: "MNISTic",
    flagship: false,
    blurb:
      "Handwritten digit predictor that runs a deep learning model in the browser using canvas input.",
    points: [
      "Trained a CNN on the MNIST dataset achieving 98%+ validation accuracy.",
      "Added freehand canvas input and real-time predictions. The classification process is 70% faster.",
    ],
    stack: ["Python", "TensorFlow", "Keras", "JavaScript", "HTML", "CSS"],
    demo: "https://mnistic.devanshtyagi.app/",
    repo: "https://github.com/devanshtyagi26/MNISTic",
    isML: true,
  },

  {
    name: "Neuro XOR",
    flagship: false,
    blurb:
      "2D and 3D visualization of an XOR neural network, with custom backpropagation and real-time WebGL rendering.",
    points: [
      "Implemented a neural network with custom backpropagation and activation functions. It uses no ML libraries.",
      "Rendered real-time 2D and 3D decision boundary visualizations using WebGL as the network trains.",
      "Exposed learning rate, epoch, and weight controls to let users interactively observe how non-linear XOR separation emerges.",
    ],
    stack: ["JavaScript", "WebGL", "HTML", "CSS"],
    demo: "https://neuroxor.devanshtyagi.app/",
    repo: "https://github.com/devanshtyagi26/XOR-MultiLayer-Perceptron",
    isML: true,
  },
  {
    name: "HappeningsNow",
    flagship: false,
    blurb:
      "Location-based event and movie discovery app with real-time listings fetched via SerpApi and OTP-gated access to event details.",
    points: [
      "Fetched and displayed real-time city-specific event listings using SerpApi with dynamic location-based filtering.",
      "Implemented OTP-based email verification to restrict access to full event details.",
      "Synced filter state to URL params via useSearchParams and managed global event data through a custom Context API.",
    ],
    stack: ["React", "Node.js", "SerpApi", "Vite", "CSS"],
    demo: "https://happenings-now.netlify.app/",
    repo: "https://github.com/devanshtyagi26/HappeningsNow",
    isML: false,
  },

  {
    name: "MoodLens",
    flagship: false,
    blurb:
      "Emotion detection and mood tracking platform with an authored Software Requirements Specification.",
    points: [
      "Conceptualized and authored full Software Requirements Specification (SRS) documentation prior to development.",
      "Built a mood tracking interface that records check-ins and displays emotional trends.",
    ],
    stack: ["React", "Python", "FastAPI"],
    demo: "https://emotionrecognitionprototype.web.app/Picture%20Click/index.html",
    isML: true,
  },

  {
    name: "TixMojo",
    flagship: false,
    blurb:
      "Event ticketing platform built on the MERN stack with a responsive React interface.",
    points: [
      "Built end-to-end ticketing functionality including event browsing, seat selection, and booking management.",
      "Developed a RESTful backend with Express.js and MongoDB to handle events, users, and transactions.",
      "Designed a responsive React frontend for desktop and mobile screens.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    demo: "https://tixmojo.com",
    isML: false,
  },

  {
    name: "TEDx Ramanujan College",
    flagship: false,
    blurb:
      "Official TEDx event website with dynamic content and a PHP/MySQL registration system.",
    points: [
      "Built and deployed a fully responsive event website with dynamic content management.",
      "Engineered a registration system backed by PHP and MySQL to handle attendee data and submissions.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    isML: false,
  },

  {
    name: "FurSure",
    flagship: false,
    blurb:
      "Full-stack CNN image classifier that predicts cats vs. dogs in real time from user uploads, with a FastAPI inference backend and Next.js frontend.",
    points: [
      "Trained a CNN on ~2,000 Kaggle images using TensorFlow/Keras with binary crossentropy, achieving high classification accuracy.",
      "Built a FastAPI backend serving real-time predictions from base64-encoded image uploads with CORS-safe Render deployment.",
      "Designed a clean Next.js + Tailwind CSS frontend with image preview and instant result display.",
    ],
    stack: ["Python", "TensorFlow", "FastAPI", "Next.js"],
    demo: "https://fursure.devanshtyagi.app",
    repo: "https://github.com/devanshtyagi26/FurSure/",
    isML: true,
  },
];

const projectLength = PROJECTS.length;
const mlLength = PROJECTS.filter((p) => p.isML).length;

const RESEARCH_PIPELINE = RESEARCH.pipeline;
export type SkillItem = { name: string; logo: string | null };
type SkillCategory = { group: string; items: SkillItem[] };

const SKILLS: SkillCategory[] = [
  {
    group: "Languages",
    items: [
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "C",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      },
      {
        name: "C++",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "SQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Bash",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
      },
    ],
  },
  {
    group: "ML & Research",
    items: [
      {
        name: "PyTorch",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      },
      {
        name: "XGBoost",
        logo: null,
      },
      {
        name: "scikit-learn",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
      },
      { name: "Optuna", logo: null },
      { name: "SHAP", logo: null },
      { name: "Conformal Prediction", logo: null },
      {
        name: "HuggingFace",
        logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
      },
      {
        name: "TensorFlow",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      },
      {
        name: "OpenCV",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
      },
    ],
  },
  {
    group: "Data & Scientific Computing",
    items: [
      {
        name: "Pandas",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        name: "NumPy",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        name: "Matplotlib",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
      },
      {
        name: "GeoPandas",
        logo: null,
      },
      {
        name: "RAPIDS (cuDF)",
        logo: null,
      },
      {
        name: "ONNX",
        logo: null,
      },
      { name: "SciPy", logo: null },
      { name: "xarray", logo: null },
      { name: "pymatgen", logo: null },
      { name: "matminer", logo: null },
    ],
  },
  {
    group: "Full-Stack & Databases",
    items: [
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "MongoDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "Redis",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
      },
      {
        name: "React Native",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      { name: "Expo", logo: null },
      {
        name: "GraphQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
      },
    ],
  },
  {
    group: "MLOps & Cloud",
    items: [
      {
        name: "Docker",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "FastAPI",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "AWS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      {
        name: "MLflow",
        logo: null,
      },
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
    ],
  },
  {
    group: "Infrastructure & Self-Hosting",
    items: [
      {
        name: "Ubuntu Server",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-original.svg",
      },
      {
        name: "Linux",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
      {
        name: "Docker Swarm",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Cloudflare Tunnel",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
      },
      { name: "Dokploy", logo: null },
      { name: "Traefik", logo: null },
      { name: "systemd", logo: null },
    ],
  },
];

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
];

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: "Ranked 1st in cohort",
    subtitle: `${EDUCATION.field} · ${EDUCATION.period.end}`,
    tag: EDUCATION.distinction,
    tagVariant: "info",
  },
  {
    icon: FileText,
    title: "Research publication",
    subtitle: `Scientific Reports · ${RESEARCH.acceptedAt.year}`,
    tag: "Accepted",
    tagVariant: "success",
  },
  {
    icon: Rocket,
    title: `${projectLength}+ projects shipped`,
    subtitle: `${mlLength} ML and full-stack projects`,
    tag: "Production",
    tagVariant: "success",
  },
  {
    icon: Star,
    title: `${EDUCATION.cgpa} ${EDUCATION.cgpaLabel}`,
    subtitle: "Consistent academic excellence",
    tag: EDUCATION.distinction,
    tagVariant: "info",
  },
] as const;

export const CONTACT_LINKS = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "/in/tyagi-devansh",
    href: "https://linkedin.com/in/tyagi-devansh",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "@devanshtyagi26",
    href: "https://github.com/devanshtyagi26",
  },
  {
    icon: FileText,
    label: "Resume",
    value: "Download PDF",
    href: `/${PROFILE.resumeFileName}`,
  },
];

export const COPY = {
  metadata: {
    title: `${PROFILE.firstName} ${PROFILE.lastName} | ${PROFILE.role}`,
    description: PROFILE.metadataDescription,
  },
  hero: {
    availability: `${PROFILE.location} · Available for AI/ML & Research · ${CURRENT_YEAR}`,
    tagline: "I build machine learning systems and study how they behave.",
    description:
      "CS graduate working at the intersection of applied machine learning, scientific computing, and production ML systems.",
    viewProjects: "View projects",
    resume: "Resume",
    contactMe: "Contact me",
    portraitAlt: `Profile picture of ${PROFILE.firstName} ${PROFILE.lastName}`,
  },
  about: {
    kicker: "About",
    title: "I build and study machine learning systems.",
    description:
      "An ML engineer and researcher focused on model behavior, uncertainty quantification, and scientific machine learning.",
  },
  education: {
    kicker: "Education",
    title: "Computer science degree and selected coursework.",
    courseworkLabel: "Core coursework",
  },
  projects: {
    kicker: "Selected work",
    title: "Projects from research to deployment.",
    lead: "A selection of work across research, machine learning, and full-stack development.",
    machineLearning: "Machine learning",
    engineering: "Engineering",
    viewMore: (count: number) =>
      `View ${count} more project${count !== 1 ? "s" : ""}`,
    showLess: "Show less",
    demoLabel: (name: string) => `Live demo of ${name}`,
    repositoryLabel: (name: string) => `GitHub repository for ${name}`,
  },
  research: {
    kicker: "Research & Innovation",
    sectionTitle: "Predicting electronic bandgaps in inorganic crystals.",
    stepPrefix: "Step",
  },
  skills: {
    kicker: "Toolkit",
    title: "Technologies I work with.",
  },
  experience: {
    kicker: "Experience",
    title: "Full-stack development at LOUDER.",
  },
  contact: {
    kicker: "Contact",
    title: "Interested in research,",
    titleSecondLine: "engineering, or a new problem?",
    description:
      "I'm open to research collaborations and AI/ML roles. Send me a message if you'd like to discuss a project or position.",
    emailCta: "Email Devansh",
  },
  navigation: {
    getInTouch: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    heading: "Navigation",
  },
  theme: {
    toggle: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  common: {
    close: "Close",
  },
  footer: {
    copyright: "©",
  },
};

export type TagVariant = "info" | "warning" | "success";

export {
  TIMELINE,
  PROJECTS,
  projectLength,
  mlLength,
  RESEARCH_PIPELINE,
  SKILLS,
  NAV,
  ACHIEVEMENTS,
  EXPERIENCE,
};
