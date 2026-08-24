// All portfolio content lives here, separate from UI components.
// Replace "[Add ...]" placeholders with real information — nothing here
// is invented on your behalf; anything not supplied is explicitly marked.

export const profile = {
  name: "Shrinivas G",
  role: "AI & Data Science",
  headline: "Building intelligent systems with data, machine learning & AI.",
  subtext:
    "I build machine learning systems, analytics solutions and intelligent applications that turn complex data into actionable insights.",
  email: "shrini30nov@gmail.com",
  links: {
    github: "https://github.com/shrinivas30",
    linkedin: "https://linkedin.com/in/shrinivas30",
    kaggle: "https://www.kaggle.com/shrinivas30",
  },
};

export const about = {
  intro:
    "I'm an Artificial Intelligence & Data Science student focused on machine learning, data science, analytics and explainable AI. I care about building systems that don't just perform well on a benchmark, but hold up when the data, the constraints and the stakes are real.",
  interests: [
    "Machine Learning",
    "Data Science",
    "Data Analytics",
    "Artificial Intelligence",
    "Explainable AI",
    "Intelligent Systems",
  ],
  emphasis: "Problem solving + analytical thinking + practical implementation",
  panel: [
    { label: "Field", value: "Artificial Intelligence & Data Science" },
    { label: "Focus", value: "Machine Learning · Data Science · Analytics" },
    { label: "Current Goal", value: "Building production-oriented AI and data solutions." },
  ],
};

export const skillGroups = [
  { category: "Programming", skills: ["Python", "SQL", "Java"] },
  { category: "Data & Analytics", skills: ["Pandas", "NumPy", "Excel", "Power BI", "Tableau"] },
  { category: "Machine Learning", skills: ["Scikit-learn", "XGBoost", "SMOTE", "SHAP"] },
  { category: "AI", skills: ["Predictive Modeling", "Explainable AI", "Intelligent Systems"] },
  { category: "Development", skills: ["FastAPI", "React", "REST APIs"] },
  { category: "Tools & MLOps", skills: ["Git", "GitHub", "Docker", "MLflow", "Kafka"] },
];

export const projects = [
  {
    id: "fraud-detection",
    index: "01",
    name: "Real-Time Fraud Detection System",
    tag: "MLOps · Fintech",
    description:
      "An end-to-end machine learning and MLOps platform designed to detect fraudulent transactions in real time while providing explainable predictions and monitoring.",
    tech: ["Python", "XGBoost", "Scikit-learn", "SHAP", "FastAPI", "Kafka", "MLflow", "Docker"],
    stats: [
      { label: "Accuracy", value: "85.91%" },
      { label: "Precision", value: "84.85%" },
      { label: "Recall", value: "58.95%" },
      { label: "F1 Score", value: "69.57%" },
    ],
    github: "[https://github.com/shrinivas30/fraud-detection]",
    liveUrl: null,
    detail: {
      problem:
        "Fraudulent transactions are rare, evolve quickly, and need to be flagged in real time without burying analysts in false positives.",
      approach:
        "A streaming pipeline ingests transaction events, scores them with a gradient-boosted model, and surfaces explainable reasoning behind every flagged transaction.",
      technology: ["Python", "XGBoost", "Scikit-learn", "SHAP", "FastAPI", "Kafka", "MLflow", "Docker"],
      architecture: [
        "Transaction Stream",
        "Kafka Ingestion",
        "Feature Pipeline",
        "XGBoost Model",
        "SHAP Explanation Layer",
        "FastAPI Serving",
        "Monitoring & Alerts",
      ],
      model: "XGBoost classifier with SHAP-based explainability, tracked and versioned through MLflow.",
      results:
        "99.91% accuracy, 84.85% precision, 58.95% recall, and a 69.57% F1 score on the evaluation set.",
      insights: "[Add key insights — what the model struggled with, what improved it, what you'd change next.]",
    },
  },
  {
    id: "hospital-digital-twin",
    index: "02",
    name: "AI Hospital Digital Twin",
    tag: "Healthcare · Multi-Agent Systems",
    description:
      "An AI-powered digital twin that simulates hospital operations, predicts future demand, and provides intelligent recommendations for optimizing patients, staff, beds, and resources.",
    tech: ["AI", "Machine Learning", "Predictive Analytics", "Multi-Agent Systems", "Explainable AI"],
    stats: [],
    github: "[https://github.com/shrinivas30/hospital-digital-twin]",
    liveUrl: null,
    detail: {
      problem:
        "Hospitals struggle to optimize resources, predict patient demand, and make real-time operational decisions due to fragmented and constantly changing healthcare data.",
      approach:
        "A digital twin mirrors hospital operations in real time, letting AI agents forecast demand and simulate the effect of different resourcing decisions before they're made.",
      technology: ["AI", "Machine Learning", "Predictive Analytics", "Multi-Agent Systems", "Explainable AI"],
      architecture: [
        "Hospital Data",
        "Digital Twin",
        "AI Agents",
        "Prediction",
        "Optimization",
        "Decision Support",
      ],
      model: "Multi-agent reinforcement learning model that simulates hospital operations and learns optimal resource-allocation and decision-making strategies across patients, staff, beds, and clinical workflows.",
      results: "Developed a prototype hospital digital twin capable of simulating healthcare workflows and evaluating resource-allocation decisions in a dynamic hospital environment.",
      insights: "The digital twin demonstrates how AI-driven simulation can help identify operational bottlenecks, optimize resource utilization, and support proactive decision-making in hospital environments.",
    },
  },
  {
    id: "retailmind-ai",
    index: "03",
    name: "RetailMind AI",
    tag: "Retail · Predictive Analytics",
    description:
      "A machine learning system designed to transform retail data into predictive insights for smarter business decisions.",
    tech: ["Python", "XGBoost", "SHAP", "Pandas", "Scikit-learn", "SMOTE"],
    stats: [],
    github: "https://github.com/shrinivas30/retailmind-ai",
    liveUrl: null,
    detail: {
      problem: "Retail businesses struggle to make accurate, data-driven decisions across demand forecasting, inventory management, customer behavior, and sales performance because valuable business data is often fragmented and difficult to interpret",
      approach: "Collected and preprocessed retail sales, inventory, and customer data, engineered predictive features, trained machine learning models for demand and customer behavior analysis, and integrated SHAP-based explainability to turn predictions into actionable business insights.",
      technology: ["Python", "XGBoost", "SHAP", "Pandas", "Scikit-learn", "SMOTE"],
      architecture: [],
      model: "XGBoost-based machine learning models for retail demand forecasting and customer behavior prediction, supported by Scikit-learn preprocessing pipelines, SMOTE for handling class imbalance, and SHAP for explainable AI.",
      results: "Developed a functional retail analytics platform that transforms historical sales, inventory, and customer data into predictive insights for demand planning, customer analysis, and business decision-making.",
      insights: "The analysis highlights demand patterns, customer behavior, inventory trends, and key factors influencing retail performance, helping businesses make more informed data-driven decisions.",
    },
  },
];

export const analyticsCapabilities = [
  "SQL Analysis",
  "Power BI",
  "Tableau",
  "Excel",
  "Data Cleaning",
  "KPI Analysis",
  "Business Insights",
];

export const research = {
  problem: "  Developing an intelligent machine learning approach for early prediction of intradialytic hypotension during hemodialysis sessions.",
  dataset: "Clinical hemodialysis session data containing patient, treatment and physiological parameters used for predictive modelling.",
  methodology: "Data preprocessing, exploratory data analysis, feature engineering, class-imbalance handling, model training and comparative evaluation.",
  approach: "Machine learning classification models with explainable AI techniques to identify important clinical factors associated with hypotension risk.",
  evaluation: "Models are evaluated using precision, recall, F1-score, ROC-AUC and confusion-matrix analysis, with emphasis on identifying high-risk cases",
  findings: "Research is ongoing; model comparison and validation are being refined to determine the most reliable approach for early risk prediction.",
};

export const timeline = [
  {
    date: "2026 — Present",
    title: "B.Tech, Artificial Intelligence & Data Science",
    org: "Chennai Institute of Technology",
    description: "Coursework and independent projects across machine learning, data science and applied AI. Expected graduation 2028.",
    type: "Academic",
  },
  {
    date: "",
    title: "AI Internship — NLP Chatbot",
    org: "Codec Technologies",
    description: "Built and evaluated an NLP-based chatbot as part of an applied AI internship.",
    type: "Internship",
  },
  {
    date: "20 June 2024 - 20 July 2024",
    title: "Software Internship — JavaFX Application",
    org: "Epical Layouts",
    description: "Developed a desktop application using JavaFX.",
    type: "Internship",
  },
  {
    date: "30 Nov 2025",
    title: "Certifications",
    org: "AWS Cloud Practitioner · Cisco Networking & AI Foundations · Infosys Springboard",
    description: "Foundational certifications across cloud, networking and applied AI.",
    type: "Certification",
  },
  {
    
    title: "Hackathon ",
    org: "IIT Delhi",
    description: "Participated in an AI and Data Science hackathon, collaborating with a team to develop a technology-driven solution to a real-world problem. Contributed to problem analysis, data processing, machine learning development, and solution presentation.",
    type: "Competition",
  },
];

export const workflow = [
  { step: "01", title: "Understand", description: "Define the problem." },
  { step: "02", title: "Explore", description: "Understand and clean the data." },
  { step: "03", title: "Model", description: "Build and evaluate solutions." },
  { step: "04", title: "Explain", description: "Interpret results and communicate insights." },
  { step: "05", title: "Deploy", description: "Turn solutions into usable systems." },
];

export const platforms = [
  {
    name: "GitHub",
    description: "Source code, project READMEs and version history for everything I build.",
    url: "https://github.com/shrinivas30",
  },
  {
    name: "Kaggle",
    description: "Notebooks, competitions and datasets I've worked with.",
    url: "https://www.kaggle.com/shrinivas30",
  },
  {
    name: "LinkedIn",
    description: "Professional background, experience and updates.",
    url: "https://linkedin.com/in/shrinivas30",
  },
];
