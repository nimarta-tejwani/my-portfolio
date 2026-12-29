import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  Printer,
  Sun,
  Moon,
  ArrowUpRight,
  Menu,
  X,
  FileText,
  Award
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

const EXPERIENCE = [
  {
    company: 'Appedology Pvt. Ltd.',
    role: 'AI/ML Engineer',
    location: 'Karachi',
    period: 'Oct 2023 — Present',
    summary:
      'Leading production LLM deployment and document intelligence workflows—replacing third-party APIs with self-hosted, quantized open-weight models and end-to-end OCR pipelines.',
    highlights: [
      { metric: '25%', label: 'Lower Latency' },
      { metric: '5K+', label: 'Daily Requests' },
      { metric: '24 GB', label: 'Single GPU (8-bit Qwen)' },
    ],
    tags: ['vLLM', 'Ollama', 'Qwen', '8-bit Quantization', 'OCR', 'PDF Pipelines'],
  },
  {
    company: 'Fastech Systems Pvt. Ltd.',
    role: 'AI/ML Intern',
    location: 'Remote',
    period: 'Jun 2023 — Aug 2023',
    summary:
      'Designed prompt engineering workflows and rapid LLM prototypes for client projects, streamlining manual processes and accelerating feature delivery.',
    highlights: [],
    tags: ['Prompt Engineering', 'LLMs', 'Rapid Prototyping'],
  },
];

const PROJECTS = [
  {
    title: 'Text-to-SQL Agent',
    description:
      'Enabled non-technical users to query databases in natural language, reducing analyst dependency, built offline with LangGraph + LLAMA 3.1 via Ollama.',
    tags: ['LangGraph', 'LLAMA 3.1', 'Ollama', 'SQL'],
  },
  {
    title: 'Multi-modal Document Classifier',
    description:
      'Designed and trained a multi-modal model on custom dataset using BERT as a text encoder and ResNet50 as an image encoder to classify PDFs as user-specified classes i.e. Invoice, Receipt, Bank Statement, Tax Document, or Financial Report.',
    tags: ['BERT', 'ResNet50', 'Multi-modal', 'PyTorch'],
  },
  {
    title: 'Emojify',
    description: 'Facial Expressions mapping to Emotica using DeepFace, OpenCV and Flask.',
    tags: ['DeepFace', 'OpenCV', 'Flask'],
  },
  {
    title: 'Traffic Insights',
    description:
      'Leveraged YOLOv8 and DeepSort for vehicle classification, tracking, and counting, with entry and exit point monitoring through customizable boundaries.',
    tags: ['YOLOv8', 'DeepSort', 'Computer Vision'],
  },
  {
    title: 'VoiceClone TTS',
    description:
      "Leverages Tortoise TTS to generate speech in a user's voice for realistic voice cloning.",
    tags: ['Tortoise TTS', 'Audio AI', 'Speech Synthesis'],
  },
  {
    title: 'Multilingual Audio Summarization System',
    description:
      'Developed an AI-powered audio summarizer using Whisper for transcription, with transformer-based models for summarization, translation, and speech synthesis.',
    tags: ['Whisper', 'Transformers', 'NLP', 'TTS'],
  },
  {
    title: 'Enhanced QueryMaster',
    description:
      'Utilized Serper API to fetch web data and OCR to extract data and feed it as context to the quantized Gemma-7b-it, enabling comprehensive responses to user queries.',
    tags: ['Gemma-7b-it', 'Serper API', 'OCR', 'Quantization'],
  },
];

const SKILL_GROUPS = [
  {
    category: 'LLMs & GenAI',
    items: [
      'RAG',
      'Agentic AI',
      'MCP',
      'Prompt Engineering',
      'PEFT',
      'vLLM',
      'Ollama',
      'Qwen',
      'LLaMA',
      'Model Quantization',
      'OpenAI',
      'Claude',
      'Gemini',
      'Antigravity',
      'Stitch',
    ],
  },
  {
    category: 'ML/DL',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Computer Vision',
      'NLP',
      'Transformers',
    ],
  },
  {
    category: 'Engineering',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'Flask',
      'LangChain',
      'LangGraph',
      'Docker',
      'REST APIs',
    ],
  },
  {
    category: 'Cloud & MLOps',
    items: [
      'AWS EC2',
      'SageMaker',
      'GCP VertexAI',
      'BigQuery',
      'SQL',
      'NoSQL',
      'Airflow',
    ],
  },
];

const EDUCATION = [
  {
    institution: 'FAST - NUCES',
    degree: 'MS in Data Science',
    period: 'August 2026 - Present',
    details:
      'Areas of focus include Machine Learning, Artificial Intelligence, Deep Learning and Data Analytics.',
  },
  {
    institution: 'Sukkur IBA University',
    degree: 'BS in Computer Science',
    period: 'February 2019 - February 2023',
    details:
      'Completed degree under the National Talent Hunt Program (NTHP) with a fully funded scholarship. Honed strong programming and analytical skills, excelling in both team and individual projects.',
  },
];

const CERTIFICATES = [
  'Generative AI courses by Google',
  'Applied Data Science Labs at WorldQuant University',
  'Google Cloud Big Data and Machine Learning Fundamentals',
];

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // animate once
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const email = 'nimarta.tejwani@gmail.com';

  useEffect(() => {
    const handlePrintStyles = () => {
      // Ensures clean light theme printing via window.print()
    };
    window.addEventListener('beforeprint', handlePrintStyles);
    return () => window.removeEventListener('beforeprint', handlePrintStyles);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Minimalist editorial color tokens
  const bg = darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-[#FAFAFA] text-zinc-900';
  const surface = darkMode
    ? 'bg-zinc-900/60 border-zinc-800/80'
    : 'bg-white border-zinc-200/80';
  const navBg = darkMode
    ? 'bg-zinc-950/85 border-zinc-800/80'
    : 'bg-[#FAFAFA]/85 border-zinc-200/70';
  const muted = darkMode ? 'text-zinc-400' : 'text-zinc-500';
  const bodyText = darkMode ? 'text-zinc-300' : 'text-zinc-700';
  const borderSubtle = darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80';
  const pill = darkMode
    ? 'bg-zinc-900 text-zinc-300 border-zinc-800'
    : 'bg-zinc-100/90 text-zinc-700 border-zinc-200/80';
  const primaryBtn = darkMode
    ? 'bg-zinc-100 text-zinc-900 hover:bg-white'
    : 'bg-zinc-900 text-white hover:bg-zinc-800';
  const secondaryBtn = darkMode
    ? 'bg-zinc-900 text-zinc-200 border-zinc-700/80 hover:bg-zinc-800'
    : 'bg-white text-zinc-800 border-zinc-300/80 hover:bg-zinc-50';

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-700 dark:selection:text-emerald-300 ${bg}`}>
      {/* Subtle Print Styles */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @media print {
          header, .no-print {
            display: none !important;
          }
          body, div {
            background: #ffffff !important;
            color: #18181b !important;
          }
          .reveal {
            opacity: 1 !important;
            transform: none !important;
          }
          main {
            max-width: 100% !important;
            padding: 0 !important;
          }
          section {
            break-inside: avoid;
            margin-bottom: 1.5rem !important;
            padding-top: 1rem !important;
          }
        }
      `}</style>

      {/* Sticky Minimalist Top Navigation */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${navBg}`}
      >
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#about"
            className="font-semibold tracking-tight text-sm flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>Nimarta Devi</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-wide transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${muted}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`p-2 rounded-lg border transition-colors ${secondaryBtn}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2 rounded-lg border transition-colors ${secondaryBtn}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className={`md:hidden border-t px-6 py-4 flex flex-col gap-3 ${borderSubtle} ${
              darkMode ? 'bg-zinc-950' : 'bg-[#FAFAFA]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium py-1 transition-colors hover:text-emerald-600 ${bodyText}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 pb-24">
        {/* 1. Header / Hero Section */}
        <section
          id="about"
          className="pt-16 sm:pt-24 pb-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 bg-dot-grid -mx-6 px-6 rounded-b-3xl text-left"
        >
          <div className="flex flex-col gap-5">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-mono border border-emerald-600/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
                Available for AI/ML &amp; Research opportunities
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  Nimarta Devi
                </h1>
                <p className={`mt-2 text-lg sm:text-xl font-normal ${bodyText}`}>
                  AI/ML Engineer, Data Scientist
                </p>
              </div>
            </Reveal>

            {/* Metadata Row */}
            <Reveal delay={160}>
              <div className={`flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm ${muted}`}>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 opacity-70" />
                  Karachi, Pakistan
                </span>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-4 h-4 opacity-70" />
                  {email}
                </a>
                
              </div>
            </Reveal>

            {/* Social & Action Row */}
            <Reveal delay={240}>
              <div className="pt-3 flex flex-wrap items-center gap-3 no-print">
                <a
                  href={`mailto:${email}`}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm ${primaryBtn}`}
                >
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>

                <button
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${secondaryBtn}`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 opacity-75" />
                      Copy Email
                    </>
                  )}
                </button>

                <button
                  onClick={handlePrint}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${secondaryBtn}`}
                >
                  <Printer className="w-4 h-4 opacity-75" />
                  Print / Save as PDF
                </button>

                <div className="flex items-center gap-2 sm:ml-auto">
                  <a
                    href="https://github.com/nimarta-tejwani"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium border no-underline transition-colors ${secondaryBtn}`}
                  >
                    <Github className="w-4 h-4" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/nimarta-tejwani"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium border no-underline transition-colors ${secondaryBtn}`}
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                  
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. Experience — Sleek Portfolio Cards */}
        <section id="experience" className="py-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Where I&apos;ve Built
              </h2>
              <span className={`font-mono text-xs ${muted}`}>2023 — Present</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6">
            {EXPERIENCE.map((job, idx) => (
              <Reveal key={idx} delay={idx * 120}>
                <div
                  className={`sleek-card relative overflow-hidden p-6 sm:p-7 rounded-2xl border ${surface}`}
                >
                  {/* Subtle top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/80 via-teal-400/50 to-transparent" />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                      <p className={`text-sm font-medium mt-0.5 ${muted}`}>
                        {job.company} &middot; {job.location}
                      </p>
                    </div>
                    <span className={`self-start font-mono text-xs px-3 py-1 rounded-full border ${pill}`}>
                      {job.period}
                    </span>
                  </div>

                  <p className={`mt-4 text-sm sm:text-[15px] leading-relaxed ${bodyText}`}>
                    {job.summary}
                  </p>

                  {job.highlights.length > 0 && (
                    <div className={`mt-5 pt-4 border-t grid grid-cols-3 gap-4 ${borderSubtle}`}>
                      {job.highlights.map((h, hIdx) => (
                        <div key={hIdx}>
                          <div className="font-mono text-base sm:text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                            {h.metric}
                          </div>
                          <div className={`text-xs mt-0.5 ${muted}`}>{h.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 ${pill}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3. Publications / Research */}
        <section id="research" className="py-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Publications &amp; Research
              </h2>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <article
              className={`sleek-card relative overflow-hidden p-6 sm:p-8 rounded-2xl border shadow-sm ${surface}`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/80 via-teal-400/50 to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
                  <FileText className="w-3.5 h-3.5" />
                  Under Review &bull; 2026
                </span>
                <span className={`font-mono text-xs ${muted}`}>
                  CiteVQA &middot; 1,200 Runs
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug">
                Perturbation-Based Reliability Triage for Citation-Grounded Document VQA (Under Review, 2026)
              </h3>

              <p className={`mt-4 text-sm sm:text-[15px] leading-relaxed ${bodyText}`}>
                Built an annotation-free, black-box triage framework evaluating 4 lightweight open-weight VLMs (Qwen2-VL, SmolVLM) across 1,200 CiteVQA runs on a single T4 GPU, using 6 perturbation conditions and 10 deterministic routing signals. Achieved 94.6%–99.6% error capture and 0.68–0.77 AUROC while exposing severe spatial grounding gaps (0.00%–1.36% Strict Attributed Accuracy at IoU &ge; 0.50).
              </p>

              {/* Key Metrics Row */}
              <div className={`mt-6 pt-5 border-t grid grid-cols-2 sm:grid-cols-4 gap-4 ${borderSubtle}`}>
                <div>
                  <div className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">94.6%–99.6%</div>
                  <div className={`text-xs mt-0.5 ${muted}`}>Error Capture</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">0.68–0.77</div>
                  <div className={`text-xs mt-0.5 ${muted}`}>Risk AUROC</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">6 / 10</div>
                  <div className={`text-xs mt-0.5 ${muted}`}>Conditions / Signals</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">0.00%–1.36%</div>
                  <div className={`text-xs mt-0.5 ${muted}`}>SAA (IoU &ge; 0.50)</div>
                </div>
              </div>
            </article>
          </Reveal>
        </section>

        {/* 4. Projects */}
        <section id="projects" className="py-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Projects
              </h2>
              <span className={`font-mono text-xs ${muted}`}>
                {PROJECTS.length} selected
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROJECTS.map((project, idx) => (
              <Reveal key={idx} delay={(idx % 2) * 100} className="h-full">
                <div
                  className={`sleek-card group h-full p-6 rounded-2xl border flex flex-col justify-between ${surface}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className={`w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${muted}`} />
                    </div>
                    <p className={`mt-2.5 text-sm leading-relaxed ${bodyText}`}>
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-mono border transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 ${pill}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. Skills */}
        <section id="skills" className="py-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Skills
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 90}>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors hover:border-emerald-600/40 dark:hover:border-emerald-400/40 ${pill}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. Education */}
        <section id="education" className="py-16 border-b border-dashed border-zinc-300/60 dark:border-zinc-800 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Education
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={idx} delay={idx * 100} className="h-full">
                <div
                  className={`sleek-card h-full p-6 rounded-2xl border flex flex-col justify-between ${surface}`}
                >
                  <div>
                    <span className={`inline-block font-mono text-[11px] px-2.5 py-0.5 rounded-full border mb-3 ${pill}`}>
                      {edu.period}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight">{edu.institution}</h3>
                    <p className="text-sm font-medium mt-0.5 text-emerald-700 dark:text-emerald-400">
                      {edu.degree}
                    </p>
                    <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{edu.details}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7. Certificates */}
        <section id="certificates" className="py-16 scroll-mt-16 text-left">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
                Certificates
              </h2>
            </div>
          </Reveal>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CERTIFICATES.map((cert, idx) => (
              <Reveal key={idx} delay={idx * 90} className="h-full">
                <li
                  className={`sleek-card h-full p-4 rounded-xl border flex items-start gap-3 ${surface}`}
                >
                  <Award className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                  <span className={`text-sm font-medium leading-snug ${bodyText}`}>
                    {cert}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>

      {/* Footer */}
      <Reveal>
        <footer className={`border-t py-8 transition-colors duration-300 ${borderSubtle}`}>
          <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className={`font-mono ${muted}`}>&copy; 2026 Nimarta Devi</p>
            <div className={`flex items-center gap-5 ${muted}`}>
              <a
                href={`mailto:${email}`}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                Email
              </a>
              <a
                href="#"
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                GitHub
              </a>
              <a
                href="#"
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </Reveal>
    </div>
  );
}