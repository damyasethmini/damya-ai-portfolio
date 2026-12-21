import {
  ArrowUpRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/Icons";

const projects = [
  {
    index: "01",
    type: "Independent project",
    title: "Elderly Monitoring System",
    subtitle: "Agentic AI + Computer Vision",
    description:
      "End-to-end video monitoring pipeline for activity recognition, temporal bed-exit reasoning, and contextual alert decisions.",
    highlights: [
      "YOLO11 Pose + pose-feature extraction",
      "Temporal smoothing and state tracking",
      "LangGraph StateGraph decision workflow",
      "32 passing unit tests",
    ],
    tech: ["Python", "YOLO11 Pose", "OpenCV", "LangGraph", "NumPy", "Scikit-learn"],
    accent: "violet",
  },
  {
    index: "02",
    type: "Professional work",
    title: "Cloudie — Agentic Rental Assistant",
    subtitle: "Multi-Agent Conversational AI",
    description:
      "Multi-agent rental assistant for Cloud of Goods, supporting product discovery, product details, document search, city availability, and order-management workflows.",
    highlights: [
      "Google ADK + Gemini 2.5 Flash",
      "Retrieval and order-management agents",
      "Vertex AI embeddings, Milvus + Trino",
      "Safety guardrails, contact-data masking, and FastAPI SSE integration",
    ],
    tech: [
      "Google ADK",
      "Gemini 2.5 Flash",
      "RAG",
      "Vertex AI",
      "Milvus",
      "Trino",
      "FastAPI",
      "Docker",
      "Opik",
    ],
    accent: "cyan",
  },
  {
    index: "03",
    type: "Professional work",
    title: "Insight Agent",
    subtitle: "Agentic Analytics System",
    description:
      "LangGraph analytics workflow that converts natural-language questions into validated analytics operations and grounded insights.",
    highlights: [
      "Structured parameter extraction",
      "Clarification and validation flow",
      "GA4 + MongoDB analytics",
      "Deterministic data-access layer",
    ],
    tech: ["Python", "LangGraph", "GA4", "MongoDB", "PyMongo", "Tool Calling"],
    accent: "blue",
  },
  {
    index: "04",
    type: "Professional work",
    title: "Sequential Recommendation System",
    subtitle: "Deep Learning Recommendation Engine",
    description:
      "Next-item recommendation model that learns from browsing and cart sequences and filters results using vendor and geographic availability.",
    highlights: [
      "Self-Attention + GRU architecture",
      "Sequence-based user behavior modeling",
      "Availability-aware inference",
      "Contributed to a reported 14% increase in average session duration",
    ],
    tech: ["TensorFlow", "Keras", "GRU", "Self-Attention", "Trino", "PostgreSQL"],
    accent: "amber",
  },
  {
    index: "05",
    type: "Professional work",
    title: "Personalized Discount Optimization",
    subtitle: "Predictive Machine Learning",
    description:
      "ML-driven discounting workflow combining predicted engagement and conversion likelihood with controlled business rules.",
    highlights: [
      "Random Forest Regression",
      "XGBoost Classification",
      "Data Analysis team reported a 7% increase in abandoned-cart conversions",
      "Data Analysis team reported a 6.75% reduction in cart abandonment",
    ],
    tech: ["Python", "XGBoost", "Random Forest", "Scikit-learn", "Pandas"],
    accent: "green",
  },
  {
    index: "06",
    type: "Academic project",
    title: "Prediction of Meander Migration",
    subtitle: "Geospatial Machine Learning",
    description:
      "Geospatial and time-series ML framework for forecasting river meander migration across multiple control points.",
    highlights: [
      "LightGBM vs XGBoost comparison",
      "MultiOutput XGBoost",
      "Six control-point predictions",
      "R² and RMSE evaluation",
    ],
    tech: ["Python", "XGBoost", "LightGBM", "Scikit-learn", "Pandas"],
    accent: "rose",
  },
];

const skillGroups = [
  {
    title: "Generative AI & Agents",
    items: [
      "RAG",
      "Agentic AI",
      "Multi-Agent Systems",
      "Semantic Search",
      "Embeddings",
      "LLM Fine-Tuning",
      "Tool Calling",
      "MCP",
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "Google ADK",
      "Prompt Engineering",
      "LLM Guardrails",
      "LLM Evaluation",
      "LoRA Fine-Tuning",
      "OpenAI Apps SDK",
      "Hugging Face Transformers",
      "Sentence Transformers",
      "NLP",
      "Gemini",
      "Llama",
      "DeepSeek",
      "Ollama",
    ],
  },
  {
    title: "Machine Learning",
    items: [
      "Classification",
      "Regression",
      "Recommendation Systems",
      "Time-Series Forecasting",
      "Feature Engineering",
      "Model Evaluation",
      "XGBoost",
      "Random Forest",
      "Scikit-learn",
      "LightGBM",
      "PySpark",
      "Pandas",
      "NumPy",
      "TimeGPT",
      "Geospatial Machine Learning",
      "Statistical Modelling",
      "Ensemble Learning",
      "Demand Forecasting",
    ],
  },
  {
    title: "Deep Learning & Vision",
    items: [
      "PyTorch",
      "TensorFlow/Keras",
      "CNNs",
      "RNNs/LSTMs/GRUs",
      "Self-Attention",
      "YOLO Pose",
      "OpenCV",
      "Temporal State Tracking",
      "YOLO11 Pose",
      "Pose Estimation",
      "Temporal Smoothing",
      "Bidirectional GRU",
      "Sequence Modelling",
    ],
  },
  {
    title: "Data & Engineering",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Docker",
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Trino",
      "Milvus",
      "Vertex AI",
      "Git/GitHub/GitLab",
      "MongoDB",
      "PyMongo",
      "AWS S3",
      "Delta Lake",
      "GA4",
      "Amplitude",
      "Opik",
      "Pytest",
      "Streamlit",
      "Server-Sent Events (SSE)",
      "API Integration",
      "API Performance Testing",
      "LLM Observability",
      "Crawl4AI",
      "Flask",
      "Prometheus",
      "Grafana",
      "Azure Cosmos DB",
      "Node-RED",
      "InfluxDB",
      "RunPod",
    ],
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Damya Sethmini home">
          DS<span>.</span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="mailto:workforsethmini@gmail.com">
          Let&apos;s talk <ArrowUpRightIcon />
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AI/ML Engineer · Colombo, Sri Lanka</div>
          <h1>
            Engineering <span>practical AI solutions</span> with Generative AI and Machine Learning.
          </h1>
          <p className="hero-lead">
            I'm Damya Sethmini, an AI & Machine Learning Engineer with 2+ years of hands-on experience building
            AI applications across Generative AI, agentic systems, computer vision, recommendation systems,
            and predictive machine learning.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore my work <ArrowUpRightIcon />
            </a>
            <a className="button secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
              Resume <DownloadIcon />
            </a>
          </div>
          <div className="social-row">
            <a href="https://github.com/damyasethmini" target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/damya-sethmini" target="_blank" rel="noreferrer">
              <LinkedinIcon /> LinkedIn
            </a>
            <a href="mailto:workforsethmini@gmail.com">
              <MailIcon /> Email
            </a>
          </div>
        </div>

        <div className="hero-panel" aria-label="AI engineering focus areas">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="panel-kicker">CORE EXPERTISE</div>

          <div className="focus-list">
            <div>
              <span>01</span>
              <strong>Generative AI & Agentic Systems</strong>
              <small>
                LLM Applications · Retrieval-Augmented Generation · Multi-Agent Systems
              </small>
            </div>

            <div>
              <span>02</span>
              <strong>Machine Learning</strong>
              <small>
                Predictive Modelling · Recommendation Systems · Time-Series Forecasting
              </small>
            </div>

            <div>
              <span>03</span>
              <strong>Data Science & Analytics</strong>
              <small>
                Data Analysis · Statistical Modelling · Feature Engineering
              </small>
            </div>

            <div>
              <span>04</span>
              <strong>Computer Vision</strong>
              <small>
                Pose Estimation · Activity Recognition · Temporal Analysis
              </small>
            </div>
          </div>

          <div className="panel-footer">
            <span>Python</span>
            <span>SQL</span>
            <span>Pandas</span>
            <span>NumPy</span>
            <span>Scikit-learn</span>
            <span>PyTorch</span>
            <span>TensorFlow</span>
            <span>Docker</span>
          </div>
        </div>
      </section>

            <section className="section-shell section" id="experience">
        <div className="section-heading compact">
          <div>
            <p className="section-label">EXPERIENCE</p>
            <h2>From predictive ML to modern agentic AI.</h2>
          </div>
        </div>

        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-meta">
              <span>Jan 2025 — Apr 2026</span>
              <span>Battaramulla, Sri Lanka</span>
            </div>
            <div className="timeline-content">
              <p className="company">iLabs Pvt Ltd</p>
              <h3>Associate Machine Learning Engineer</h3>
              <ul>
                <li>Engineered Cloudie, a multi-agent rental assistant using Google ADK and Gemini 2.5 Flash, supporting product discovery, product details, document search, city availability, and order-management workflows. Integrated Vertex AI embeddings, Milvus, Trino, safety guardrails, contact-data masking, and Dockerised FastAPI/SSE endpoints.</li>
                <li>Co-developed a LangGraph analytics agent with structured parameter extraction, validation, clarification handling, campaign resolution, and grounded insight generation.</li>
                <li>Built AI commerce workflows with ChatGPT Apps SDK and MCP, including product tools, quiz flows, subscription selection, and checkout redirection.</li>
                <li>Fine-tuned Llama-3.3-70B-Instruct on synthetic instruction-response data for structured rule-engine JSON generation.</li>
                <li>Developed a multi-agent product extraction workflow using Crawl4AI, LangGraph, Ollama, DeepSeek-R1:14B, and embeddings.</li>
              </ul>
            </div>
          </article>

          <article className="timeline-item">
            <div className="timeline-meta">
              <span>Jan 2024 — Dec 2024</span>
              <span>Battaramulla, Sri Lanka</span>
            </div>
            <div className="timeline-content">
              <p className="company">iLabs Pvt Ltd</p>
              <h3>Machine Learning Intern</h3>
              <ul>
                <li>Built personalized discount optimization using Random Forest Regression and XGBoost Classification. The Data Analysis team reported a 7% increase in abandoned-cart conversions and a 6.75% reduction in cart abandonment compared with the previous discount method.</li>
                <li>Developed a sequential next-item recommendation model using Self-Attention and GRUs, contributing to a reported 14% increase in average session duration.</li>
                <li>Developed a multi-factor pricing engine using demand signals and competitor benchmarks, contributing to a reported 12% increase in profit margins.</li>
                <li>Built demand forecasting with TimeGPT and automated conversion-rate analysis workflows for item- and city-level pricing evaluation.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell section" id="work">
        <div className="section-heading">
          <div>
            <p className="section-label">SELECTED WORK</p>
            <h2>AI systems built around real problems.</h2>
          </div>
          <p>
            A mix of professional, independent, and academic work spanning agentic AI, retrieval, computer vision,
            deep learning, and predictive ML.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.title}>
              <div className="project-topline">
                <span>{project.index}</span>
                <span>{project.type}</span>
              </div>
              <div className="project-visual" aria-hidden="true">
                <div className="visual-ring ring-a" />
                <div className="visual-ring ring-b" />
                <div className="visual-core">{project.index}</div>
              </div>
              <p className="project-subtitle">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="highlight-list">
                {project.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="tag-row">
                {project.tech.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell section" id="skills">
        <div className="section-heading">
          <div>
            <p className="section-label">TECHNICAL SKILLS</p>
            <h2>A broad AI toolkit, grounded in implementation.</h2>
          </div>
          <p>
            I work across modeling, retrieval, agent orchestration, data systems, backend integration, testing, and deployment-oriented engineering.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell education-section">
        <p className="section-label">EDUCATION</p>

        <div className="education-card">
          <div>
            <p>Sri Lanka Institute of Information Technology (SLIIT)</p>

            <h2>BSc (Hons) in Information Technology</h2>

            <span>Specialisation in Data Science</span>

            <span>CGPA: 3.2/4.0 · Second Class Lower Division</span>
          </div>

          <strong>2021 — 2025</strong>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-inner">
          <p className="section-label">LET&apos;S CONNECT</p>
          <h2>Looking for an engineer who can move across ML, GenAI, agents, and vision?</h2>
          <p>
            I&apos;m interested in Machine Learning Engineering, AI Engineering, Generative AI, and Agentic AI opportunities.
          </p>
          <div className="contact-actions">
            <a className="button light" href="mailto:workforsethmini@gmail.com">
              workforsethmini@gmail.com <ArrowUpRightIcon />
            </a>

            <a className="button ghost" href="https://www.linkedin.com/in/damya-sethmini" target="_blank" rel="noreferrer">
              LinkedIn <LinkedinIcon />
            </a>

            <a className="button ghost" href="https://github.com/damyasethmini" target="_blank" rel="noreferrer">
              GitHub <GithubIcon />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <span>© 2026 Damya Sethmini</span>
        <span>AI Engineer · Machine Learning Engineer</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
