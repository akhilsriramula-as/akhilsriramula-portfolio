// All portfolio copy lives here so content can be updated without touching layout.
// Leave a value null when the real asset or link is not available yet: the UI shows a
// "coming soon" state instead of invented content.

import portrait from "@/assets/akhil-portrait.webp.asset.json";

export const PROFILE = {
  name: "Sriramula Akhil",
  logo: "AKHIL",
  title: "Data Analyst | Power BI | Tableau | SQL | Data Modeling",
  headline: "Data Analyst | Business Intelligence Enthusiast",
  intro:
    "I transform raw data into meaningful insights through data analysis, SQL, Power BI, Tableau, and interactive dashboards. Passionate about discovering patterns, tracking business KPIs, and supporting data-driven decision-making.",
  typingRoles: ["Data Analyst", "BI Developer", "Data Enthusiast"],
  tagline: "Turning Data into Insights, Insights into Impact.",
  email: "akkilpawan@gmail.com",
  phoneDisplay: "+91 6304740805",
  phoneHref: "tel:+916304740805",
  linkedin: "https://www.linkedin.com/in/akhilsriramula/",
  github: "https://github.com/akhilsriramula-as",
  photoUrl: portrait.url as string | null,
  resumeUrl: null as string | null,
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const ABOUT = [
  "I'm Akhil Sriramula, an Information Technology graduate with a strong interest in Data Analytics and Business Intelligence. I am passionate about transforming raw data into meaningful insights that support informed decision-making and solve real-world business problems.",
  "I have knowledge of Python, SQL, MySQL, Power BI, Tableau, Microsoft Excel, and DAX. I enjoy exploring datasets, identifying trends and patterns, performing data analysis, and developing interactive dashboards that make complex information easier to understand.",
  "I believe effective data analysis is not just about working with numbers, but about discovering meaningful patterns, understanding business needs, and communicating insights through clear and impactful visualizations.",
  "I have worked on projects including Finance Data Analysis, E-Commerce Data Analysis, and Customer Churn Analysis. These projects have strengthened my analytical thinking, problem-solving abilities, data interpretation, and dashboard development skills.",
  "I am committed to continuous learning and improving my technical expertise by exploring new tools, technologies, and analytical techniques.",
];

export const STATS = [
  { value: "B.Tech", label: "Information Technology Graduate" },
  { value: "Intern", label: "Data Analyst Intern" },
  { value: "3", label: "Featured Analytics Projects" },
  { value: "Multi", label: "Multiple Analytics Tools" },
];

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Information Technology",
  institution: "CMR Engineering College",
  university: "Jawaharlal Nehru Technological University Hyderabad (JNTUH)",
  year: "2026",
};

export const EXPERIENCE = {
  position: "Data Analyst Intern",
  company: "ExcelR",
  start: "July 8, 2026",
  duration: "6 Months",
  description:
    "Currently working as a Data Analyst Intern at ExcelR, gaining practical experience in data analytics and business intelligence.",
  focus: [
    "Organizing complex datasets.",
    "Data cleaning and preparation.",
    "Designing dimensional data models.",
    "Creating Star Schema structures.",
    "Developing interactive Power BI dashboards.",
    "Tracking business KPIs such as sales and order returns.",
    "Performing SQL-based data analysis.",
  ],
};

export const SKILLS = [
  { category: "Programming", icon: "code", items: ["Python"] },
  { category: "Database", icon: "database", items: ["SQL", "MySQL"] },
  { category: "Data Visualization", icon: "chart", items: ["Power BI", "Tableau"] },
  {
    category: "Data Analytics",
    icon: "search",
    items: ["Data Cleaning", "Exploratory Data Analysis (EDA)", "Data Analysis"],
  },
  {
    category: "Power BI & Data Modeling",
    icon: "network",
    items: ["DAX", "Power Query", "Data Modeling", "Star Schema"],
  },
  { category: "Excel", icon: "report", items: ["Microsoft Excel"] },
  { category: "Tools", icon: "tools", items: ["Git", "AI Tools"] },
] as const;

export const SERVICES_INTRO =
  "Turning raw data into actionable insights through data cleaning, exploratory data analysis (EDA), SQL query development, and interactive BI dashboards that track key business KPIs.";

export const SERVICES = [
  {
    icon: "clean",
    title: "Data Cleaning & Preparation",
    text: "Fixing missing, duplicate and inconsistent values so analysis starts from reliable data.",
  },
  {
    icon: "search",
    title: "Exploratory Data Analysis",
    text: "Exploring datasets to surface trends, patterns and outliers worth acting on.",
  },
  {
    icon: "database",
    title: "SQL Query Development",
    text: "Writing SQL queries to extract, join and summarise data for analysis.",
  },
  {
    icon: "chart",
    title: "Power BI Dashboard Development",
    text: "Building interactive Power BI dashboards with slicers, DAX measures and drill-downs.",
  },
  {
    icon: "pie",
    title: "Tableau Data Visualization",
    text: "Turning data into clear Tableau visuals that are easy to read and explore.",
  },
  {
    icon: "network",
    title: "Data Modeling & Star Schema",
    text: "Designing dimensional models and Star Schema structures behind fast reports.",
  },
  {
    icon: "report",
    title: "Business Intelligence Reporting",
    text: "Presenting analysis as reports that help stakeholders make decisions.",
  },
  {
    icon: "target",
    title: "KPI Tracking & Analysis",
    text: "Defining and tracking KPIs such as sales and order returns over time.",
  },
] as const;

export type Project = {
  title: string;
  subtitle: string | null;
  overview: string | null;
  highlights: { label: string; text: string }[];
  tools: string[];
  projectUrl: string | null;
  repoUrl: string | null;
  screenshotUrl: string | null;
  art: "bars" | "line" | "donut";
};

export const PROJECTS: Project[] = [
  {
    title: "Finance Data Analysis",
    subtitle: "Interactive Multi-Page Business Intelligence Dashboard in Power BI",
    overview:
      "An end-to-end financial analytics dashboard built to track revenue, profitability, and product performance across 5 countries (USA, Canada, France, Germany, Mexico), 5 customer segments, and 6 product lines. Designed with dynamic slicers and two dedicated views, Executive Finance Overview and Product & Performance Analysis, to help stakeholders monitor KPIs, seasonal trends, and discount impacts in real time.",
    highlights: [
      {
        label: "Headline Performance",
        text: "Analyzed $118.7M in total sales, $16.9M in profit, and 1.13M units sold with interactive filtering by Year, Month, Quarter, Country, Segment, and Discount Band.",
      },
      {
        label: "Top Product Driver",
        text: "Identified Paseo as the highest-performing product line, generating $33.0M in sales and $4.8M in profit, outperforming the second-best product (VTT at $20.5M) by over 60%.",
      },
      {
        label: "Customer Segment Dominance",
        text: "Discovered that Government ($53M) and Small Business ($42M) segments drive nearly 80% of total company revenue.",
      },
      {
        label: "Seasonality & Discount Trends",
        text: "Uncovered a strong Q4 sales surge peaking in October ($22M) and December ($17M), alongside higher sales volume within Medium ($39M) and High ($37M) discount bands.",
      },
    ],
    tools: [
      "Power BI",
      "DAX",
      "Data Cleaning",
      "Data Modeling",
      "KPI Tracking",
      "Interactive Dashboard Design",
    ],
    projectUrl: null,
    repoUrl: null,
    screenshotUrl: null,
    art: "bars",
  },
  {
    title: "E-Commerce Data Analysis",
    subtitle: null,
    overview: null,
    highlights: [],
    tools: [],
    projectUrl: null,
    repoUrl: null,
    screenshotUrl: null,
    art: "line",
  },
  {
    title: "Customer Churn Analysis",
    subtitle: null,
    overview: null,
    highlights: [],
    tools: [],
    projectUrl: null,
    repoUrl: null,
    screenshotUrl: null,
    art: "donut",
  },
];

export const CONTACT_INTRO =
  "I'm actively looking for opportunities to begin my career as a Data Analyst or Business Intelligence Developer. Feel free to connect with me for professional opportunities, collaborations, or discussions about data analytics.";
