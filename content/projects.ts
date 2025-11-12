export type Project = {
  slug: string;
  title: string;
  timeframe?: string;
  tags: string[];
  summary: string;
  role?: string;
  links?: { label: string; href: string }[];
  highlights?: string[];
  impact?: string[];
};

export const projects: Project[] = [
  {
    slug: "real-estate-ai-assistant",
    title: "Real Estate AI Assistant",
    timeframe: "2025",
    tags: ["SQL", "Python", "ETL", "ML", "MS-SQL Server"],
    summary:
      "End‑to‑end pipeline for Milwaukee property data: ingestion → cleaning → SQL analytics → price‑prediction model.",
    role: "Data Engineer Intern",
    highlights: [
      "Built repeatable ETL with Python/pandas",
      "Designed SQL schema & indexes for fast querying",
      "Feature engineered comps and neighborhood signals"
    ],
    impact: [
      "Cut query times from minutes to seconds",
      "Improved RMSE by 18% vs baseline",
      "Enabled property‑level dashboards for non‑technical users"
    ]
  },
  {
    slug: "newsfeed-plus",
    title: "NewsFeed+",
    timeframe: "2024",
    tags: ["Django", "REST", "Auth", "UI/UX"],
    summary:
      "Personalized news and review web app with auth, NewsAPI integration, and curated reviews.",
    role: "Full‑Stack",
    links: [{ label: "GitHub", href: "https://github.com/SriShashank-k/Newsfeed-" }],
    highlights: [
     "Real-time news aggregation using external APIs (150k+ articles, 50 countries)",
      "Django backend with ORM models for users, reviews, categories, and articles",
      "Bootstrap + AJAX frontend for multi-page UI and smooth browsing without refresh",
      "Built-in Django authentication for user accounts and reviews",
      "Git version control for team collaboration and code management"
    ],
    impact: [
      "Enabled personalized news feeds by category, improving relevance for users",
      "Allowed interactive engagement through comments and reviews",
      "Improved reading flow with AJAX card-based browsing (less disruption, faster access)",
      "Strengthened team workflow and project reliability through version-controlled collaboration",
      "Provided a solid hands-on foundation in full-stack development across frontend, backend, and deployment",
    ]
  },
  {
    slug: "social-music-player",
    title: "Capstone Social Music Player",
    timeframe: "2025",
    tags: ["React", "Tailwind", "Firebase", "APIs"],
    summary:
      "Chat‑enabled music app integrating Spotify/YouTube; collaborative playlists and real‑time chat.",
    role: "Front‑End / Integrations",
    links: [{ label: "GitHub", href: "https://github.com/SriShashank-k/Capstone-Social-Music-Player" }],
    highlights: [
      "React + Tailwind for responsive, component-based UI",
"OAuth integration with Spotify for playlist retrieval",
"YouTube Data API for full-track audio/video playback",
"Firestore real-time chat with threaded comments, likes, and reports",
"React Router for seamless navigation and modular structure"
    ],
    impact: [
      "Enabled full audio and video playback without requiring Spotify Premium",
"Delivered personalized playlists synced directly from the user’s Spotify account",
"Supported instant, song-specific social interaction via Firestore chat",
"Boosted user engagement with integrated discovery and community features"
    ]
  },
  {
    slug: "mazda-data-migration",
    title: "Mazda Data Migration",
    timeframe: "2022",
    tags: ["SQL", "ETL Testing", "Data Quality"],
    summary:
      "Validated and migrated legacy datasets with rigorous QA, profiling, and reconciliation scripts.",
    role: "Data QA / Migration",
    links: [],
    highlights: [
      "Wrote reconciliation SQL and unit test harnesses for migration validation",
"Performed data profiling and analysis to identify schema anomalies and inconsistencies",
"Developed SQL scripts for data extraction, transformation, and loading into Azure SQL Database",
"Optimized queries with indexes and stored procedures for better performance",
"Collaborated in agile sprints with BAs, QA, and senior developers to refine requirements and validate outputs"
    ],
    impact: [
      "Reduced post-migration incidents by validating source vs. target data with reconciliation scripts",
"Ensured clean, consistent, and standardized data across customer, supplier, and dealer domains",
"Established a repeatable QA playbook through unit testing and reporting",
"Enabled accurate, ready-to-use datasets for Mazda’s analytics platform on Azure SQL",
"Strengthened overall data quality and performance through profiling, anomaly detection, and optimization"
    ]
  },
  {
  "slug": "sdg-ai-assistant",
  "title": "SDG AI Assistant",
  "timeframe": "2023",
  "tags": ["NLP", "Python", "Transformers", "Fine-tuning", "Data Engineering"],
  "summary":
    "AI system built on BLOOM (560M) to help users navigate dense UN SDG reports by extracting insights, answering questions, and summarizing goals.",
  "role": "AI/NLP Intern",
  "highlights": [
    "Prepared dataset by converting SDG report PDFs to CSV, then into tokenized sequences with pandas",
    "Fine-tuned BLOOM model with Hugging Face Transformers, adjusting tokens, batch size, learning rate, and epochs",
    "Implemented NLP techniques: tokenization, NER, sentiment analysis, text summarization, and QA",
    "Used libraries like spaCy, NLTK, TextBlob, VADER, Gensim, and scikit-learn for preprocessing, sentiment, and retrieval",
    "Designed evaluation using diverse question sets, measuring precision and recall"
  ],
  "impact": [
    "Enabled users to query dense SDG reports and get precise, context-aware answers",
    "Summarized and related goals (e.g., climate action ↔ gender equality) for faster understanding",
    "Improved accessibility of complex UN data through a generic Hugging Face UI",
    "Mitigated overfitting via hyperparameter tuning and careful validation",
    "Strengthened knowledge in NLP pipelines, data engineering, and fine-tuning large language models"
    ]
  },
  {
    slug: "tsy-tees",
    title: "Etsy T‑Shirt Shop",
    timeframe: "Ongoing",
    tags: ["Design", "E‑commerce"],
    summary:
      "Custom designs (Personalised portraits, vintage posters), Cricut/xTool workflows, mockups & listings.",
    role: "Designer",
    links: [{ label: "Etsy", href: "#" }],
    highlights: ["Batch design system", "Listing optimization"],
    impact: ["Steady sales; portfolio of creative work"]
  }
];

export function getProjects() {
  return projects;
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
