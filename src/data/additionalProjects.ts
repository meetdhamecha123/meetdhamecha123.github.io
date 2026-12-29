export const additionalProjects = [
  {
    title: "MCP RAG + CAG Chatbot Platform",
    stack: ["FastAPI", "LangChain", "Qdrant", "Redis", "Celery", "WebSocket", "Docker", "Gemini", "Claude"],
    desc: "RAG + CAG chatbot with real-time WebSocket, 5-microservice Docker Compose, dual-layer semantic caching, MCP server integrating Gemini 2.5-Flash + Claude API. Implements PageIndex for page-level document indexing with vectorless BM25 fallback retrieval.",
  },
  {
    title: "Database Insight Assistant",
    stack: ["Django DRF", "Qdrant", "Redis", "Celery", "Chart.js", "D3.js", "Docker", "Gemini", "Groq", "HuggingFace", "OpenRouter"],
    desc: "Local-first AI database analytics platform. Django REST API with 60+ endpoints across 77 view classes, 5-service Docker Compose (Django, Redis, Qdrant, Celery, Flower). 4-agent orchestration (SQL, Analyst, Reporter, Monitor) with automatic LLM failover across 4 providers. Power BI-like dashboard engine with 40+ DAX-like measures (YoY, MoM, YTD, running totals, percentiles), AI single-prompt dashboard generation, drag-and-drop widget builder, and portable .dbia export format. Glassmorphism frontend (HTML/JS/TailwindCSS) with Chart.js 4.x, D3.js force-directed schema graphs. Redis 256MB LRU cache. Supports SQLite, PostgreSQL, MySQL, MSSQL with NL-to-SQL generation, statistical analysis (correlation, distribution, time-series), data quality monitoring, and vector semantic search via Qdrant + Sentence Transformers.",
  },
  {
    title: "AI Agents with MCP Framework",
    stack: ["MCP", "FastMCP", "LangChain", "OpenRouter", "Gemini", "HuggingFace", "Rich CLI"],
    desc: "Multi-module AI agent framework demonstrating LLM vs Agent paradigm. FastMCP server with 4 tools, DatabaseAIAgent with multi-database NL-to-SQL, streaming responses.",
  },
  {
    title: "Document Intelligence System",
    stack: ["LangChain", "Qdrant", "ChromaDB", "PGVector", "FastAPI", "Ollama", "Tesseract OCR"],
    desc: "Full document intelligence platform — upload PDF, DOCX, XLSX, images and converse with content via RAG pipeline. PageIndex-based page-level chunking with page number tracking, source attribution showing exact page references. Multi-tenant isolation with local LLM option.",
  },
  {
    title: "Database Communicator RAG",
    stack: ["Gemini API", "ChromaDB", "Sentence Transformers", "SQLAlchemy", "MySQL", "Pandas", "Python"],
    desc: "RAG pipeline converting plain-English questions into optimized SQL and returning answers in natural language. Multi-stage architecture: schema vector store (Chroma DB + Sentence Transformers) for context injection → Google Gemini SQL generation → result execution → NL answer synthesis. Semantic query cache with configurable similarity threshold (0.88 cosine), with statistics tracking and cache hit rate monitoring. Dynamic schema extraction populates vector store with table/column definitions enabling context-aware SQL across complex joins. Auto CSV export triggers on large result sets with query-aware file naming. 15+ core functions, 5 major RAG stages, 100% Python. Demonstrates cost-optimised LLM usage — repeated or similar queries skip generation entirely.",
  },
  {
    title: "Multi-Agent AI Automation Platform",
    stack: ["LangGraph", "LangChain", "Ollama", "FastAPI", "WhatsApp API", "Telegram Bot", "PostgreSQL"],
    desc: "Graph-based multi-agent framework with 4 node agents connected to WhatsApp/Telegram bots. Users send commands and receive chart images directly in chat. Routes selected tasks to local Ollama models.",
  },
  {
    title: "AI Food Nutrition Analyzer",
    stack: ["FastAPI", "Gemini 2.0 Flash Vision", "AWS EC2", "RDS", "Scikit-learn"],
    desc: "Backend for Android app — food image analysis via Gemini Vision AI returning per-dish nutrition breakdowns.",
  },
  {
    title: "ML Prediction & Analytics",
    stack: ["Scikit-learn", "Pandas", "NumPy", "SHAP", "Matplotlib", "Seaborn", "FastAPI"],
    desc: "End-to-end ML workflows: EDA, feature engineering, hyperparameter tuning with GridSearchCV, k-fold cross-validation, and SHAP interpretability for churn prediction & demand forecasting.",
  },
  {
    title: "Power BI Analytics Dashboards",
    stack: ["Power BI", "DAX", "Python", "PostgreSQL", "Pandas", "NumPy", "Direct Query"],
    desc: "College attendance tracking & inventory management dashboards with drill-through views, live PostgreSQL Direct Query, DAX-calculated KPIs, and automated email alerts.",
  },
  {
    title: "Secure Microservice API",
    stack: ["FastAPI", "Celery", "Redis", "SQLAlchemy", "PostgreSQL", "Pytest", "GitLab CI"],
    desc: "FastAPI microservice with OAuth2 + JWT, refresh token rotation, Celery + Redis async tasks, Pytest coverage checks, and dual-database support with zero-downtime migrations.",
  },
  {
    title: "Full-Stack E-Commerce with Finance",
    stack: ["Django", "PostgreSQL", "Pandas", "OpenPyXL", "Nginx", "Gunicorn", "Ubuntu"],
    desc: "Django e-commerce app with GST invoicing, profit tracking, automated Excel reports. Includes query optimization for financial reports.",
  },
  {
    title: "Multi-Site Scraping & Automation",
    stack: ["Selenium", "BeautifulSoup", "Pandas", "n8n", "SQLite", "Proxy Rotation", "Stealth"],
    desc: "Automated scraping framework targeting 12+ US portals. Uses n8n to coordinate collection and export.",
  },
  {
    title: "Amazon Scraper — ETL Pipeline",
    stack: ["Selenium", "Pandas", "MySQL", "WebDriverWait", "Jupyter", "CSV"],
    desc: "End-to-end Amazon.in laptop scraper with multi-page pagination, stale element recovery, 64KB+ structured dataset extraction, and complete ETL to MySQL.",
  },
  {
    title: "Pandas Data Visualization & EDA",
    stack: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "SciPy", "Jupyter", "Statistical Analysis"],
    desc: "Comprehensive EDA workflow — groupby aggregations, pivot tables, multi-dimensional visualizations (heatmaps, pair plots, facet grids), and statistical analysis with actionable insights.",
  },
];
