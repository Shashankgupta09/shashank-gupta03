export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface WorkItem {
  id: string;
  index: string;
  kind: "Project" | "Research";
  title: string;
  description: string;
  tags: string[];
  year?: string;
  status?: string;
  role?: string;
  href: string;
  demoUrl?: string;
  previewTheme: "sentiment" | "robotics" | "speech";
  details: string[];
}

export interface SkillGroup {
  category: string;
  iconName: "code" | "layers" | "brain" | "wrench" | "cpu";
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  image: string;
  width: number;
  height: number;
  thumbImage: string;
  thumbWidth: number;
  thumbHeight: number;
}

export interface TimelineEntry {
  id: string;
  type: "Experience" | "Education";
  title: string;
  organization: string;
  location?: string;
  period: string;
  isCurrent?: boolean;
  meta?: string;
  highlights: string[];
}

export interface WorkflowStep {
  index: string;
  title: string;
  subtitle: string;
  points: string[];
  visualType: "data" | "model" | "deploy";
}

export const siteContent = {
  features: {
    // Optional, off by default. Install @vercel/analytics and toggle in layout.tsx if desired.
    vercelAnalytics: false,
  },

  seo: {
    title: "Shashank Gupta — AI & Machine Learning Portfolio",
    description:
      "I am a B.Tech AI & ML student at SRM Institute of Science and Technology (CGPA 8.71) and AI/ML Intern at Kvon Tech Consultancy Services.",
    url: "https://shashankgupta.vercel.app",
    siteName: "Shashank Gupta",
    locale: "en_US",
  },

  personSchema: {
    name: "Shashank Gupta",
    jobTitle: "AI/ML Intern & B.Tech AI & ML Student",
    alumniOf: "SRM Institute of Science and Technology",
    sameAs: [
      "https://github.com/Shashankgupta09",
      "https://www.linkedin.com/in/shashank-gupta03/",
    ],
  },

  brand: {
    name: "Shashank Gupta",
    initials: "SG",
    copyrightYear: "2026",
  },

  nav: {
    links: [
      { label: "Work", href: "/#work" },
      { label: "Skills", href: "/#skills" },
      { label: "Certificates", href: "/#certificates" },
      { label: "Contact", href: "/#contact" },
    ] satisfies NavLinkItem[],
    resumeLabel: "Download resume",
    resumeHref: "/Shashank-Gupta-Resume.pdf",
  },

  hero: {
    eyebrow: "B.Tech AI & ML · SRM IST · AI/ML Intern at Kvon Tech",
    headlineLine1: "Curious by nature.",
    headlineAccent: "Trained on data.",
    subtitle:
      "I build machine learning projects end to end, from data preprocessing and model tuning to deployed Flask apps. I also work on AI research.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
    photoPlaceholderLabel: "Photo slot — add /public/profile.jpg",
    photoAlt: "Portrait of Shashank Gupta",
    availabilityNote: "Looking for AI/ML internships and research collaborations",
  },

  stats: [
    {
      value: 8.71,
      decimals: 2,
      label: "CGPA",
      detail: "B.Tech AI & ML, SRM IST",
    },
    {
      value: 1.6,
      decimals: 1,
      suffix: "M",
      label: "Tweets analyzed",
      detail: "Sentiment140 dataset",
    },
    {
      value: 6,
      decimals: 0,
      label: "Classifiers compared",
      detail: "Tuned with GridSearchCV",
    },
    {
      value: 2,
      decimals: 0,
      label: "Research papers",
      detail: "Robotics and speech AI",
    },
    {
      value: 4,
      decimals: 0,
      label: "Certifications",
      detail: "Online courses via Coursera",
    },
  ] satisfies StatItem[],

  work: {
    eyebrow: "Selected work & research",
    heading: "Built end to end,",
    headingAccent: "grounded in research.",
    items: [
      {
        id: "twitter-sentiment-analysis",
        index: "01",
        kind: "Project",
        title: "Twitter Sentiment Analysis",
        description:
          "I built a TF-IDF sentiment analyzer comparing 6 classifiers on 1.6M tweets (~80% accuracy) and deployed a Flask dashboard.",
        tags: ["Python", "Scikit-learn", "TF-IDF", "GridSearchCV", "Flask"],
        year: "2026",
        href: "/work/twitter-sentiment-analysis",
        demoUrl: undefined,
        previewTheme: "sentiment",
        details: [
          "Built a Twitter sentiment analyzer using TF-IDF and 6 classifiers: Bernoulli Naive Bayes, Multinomial Naive Bayes, Logistic Regression, Linear SVM, Decision Tree, and Random Forest.",
          "Tuned Logistic Regression, SVM, and Random Forest with GridSearchCV.",
          "Reached about 80% accuracy on 1.6M tweets (Sentiment140) with Logistic Regression and SVM.",
          "Deployed a Flask dashboard for real-time prediction, batch CSV upload, and retraining.",
        ],
      },
      {
        id: "world-modeling-robotics",
        index: "02",
        kind: "Research",
        title: "Self-Supervised World Modeling for Robotic Skill Acquisition",
        description:
          "As Lead Researcher and Co-Author, I developed a predictive world modeling framework for robotic task learning.",
        tags: ["Robotics", "World Modeling", "Self-Supervised Learning"],
        status: "Under review",
        role: "Lead Researcher / Co-Author",
        href: "/#work-robotics",
        previewTheme: "robotics",
        details: [
          "Developed a predictive world modeling framework for robotic task learning.",
          "Submitted to arXiv; currently under review. [arXiv link when available]",
        ],
      },
      {
        id: "speech-emotion-classification",
        index: "03",
        kind: "Research",
        title: "Hybrid Neural Networks for Robust Speech Emotion Classification",
        description:
          "As Co-Author, I helped engineer a hybrid deep learning model combining CNN and sequence models.",
        tags: ["CNN", "Sequence Models", "Speech Emotion AI"],
        status: "College conference",
        role: "Co-Author",
        href: "/#work-speech",
        previewTheme: "speech",
        details: [
          "Engineered a hybrid deep learning architecture combining CNN and sequence models.",
          "Presented at a college magazine conference.",
        ],
      },
    ] satisfies WorkItem[],
    moreRow: {
      title: "More coming soon",
      subtitle: "See my code and upcoming repositories on GitHub.",
      ctaLabel: "GitHub",
      href: "https://github.com/Shashankgupta09",
    },
  },

  caseStudy: {
    slug: "twitter-sentiment-analysis",
    title: "Twitter Sentiment Analysis",
    year: "2026",
    kind: "Case Study · End-to-End ML App",
    subtitle:
      "I built a Twitter sentiment analyzer using TF-IDF and 6 classifiers on 1.6M tweets, tuned with GridSearchCV and deployed with Flask.",
    githubUrl: "https://github.com/Shashankgupta09/Twitter-Sentiment-Analysis",
    demoUrl: undefined as string | undefined,
    stack: [
      "Python",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "SVM",
      "GridSearchCV",
      "Flask",
    ],
    screenshotPlaceholder: "[Dashboard screenshot]",
    sections: [
      {
        step: "01",
        title: "Problem",
        body: "Tweets are short and noisy. I wanted a sentiment classifier that works both for single tweets in real time and for CSV files uploaded in bulk.",
      },
      {
        step: "02",
        title: "Data",
        body: "I trained and tested the models on 1.6 million tweets from the Sentiment140 dataset. I preprocessed the text and converted tweets into TF-IDF features.",
      },
      {
        step: "03",
        title: "Approach",
        body: "I compared 6 Scikit-learn classifiers: Bernoulli Naive Bayes, Multinomial Naive Bayes, Logistic Regression, Linear SVM, Decision Tree, and Random Forest. I tuned Logistic Regression, SVM, and Random Forest using GridSearchCV.",
      },
      {
        step: "04",
        title: "Results",
        body: "Logistic Regression and Linear SVM achieved the best accuracy, reaching approximately 80% on the 1.6M Sentiment140 tweets.",
      },
      {
        step: "05",
        title: "Deployment",
        body: "I deployed a Flask dashboard that supports real-time sentiment prediction, batch CSV upload, and model retraining.",
      },
    ],
  },

  about: {
    eyebrow: "About",
    heading: "Plain code,",
    headingAccent: "real models.",
    accentScriptLabel: "Learning by building",
    bio: "I am a B.Tech AI & ML student at SRM Institute of Science and Technology (CGPA 8.71) and an AI/ML Intern at Kvon Tech Consultancy Services. I use Python, NumPy, Pandas, and Scikit-learn to build projects like my Flask Twitter Sentiment Analysis app on 1.6M tweets (~80% accuracy). I am also the lead researcher on a robotics world modeling paper (under review on arXiv) and co-author of a speech emotion classification paper.",
    currentlyLearning: "Currently learning: Generative AI",
    lookingFor: "Looking for: AI/ML internships and research collaborations",
    photoPlaceholderLabel: "Portrait placeholder — Shashank Gupta",
  },

  skills: {
    eyebrow: "Technical skills",
    heading: "Tools & subjects",
    headingAccent: "I work with.",
    groups: [
      {
        category: "Programming Languages",
        iconName: "code",
        items: ["Python", "C++", "C"],
      },
      {
        category: "Libraries & Frameworks",
        iconName: "layers",
        items: [
          "NumPy",
          "Pandas",
          "Scikit-learn",
          "Matplotlib",
          "Seaborn",
          "Flask",
        ],
      },
      {
        category: "Machine Learning",
        iconName: "brain",
        items: [
          "Supervised Learning",
          "Unsupervised Learning",
          "Feature Engineering",
          "Data Preprocessing",
          "Hyperparameter Tuning",
          "Model Evaluation",
          "Generative AI",
        ],
      },
      {
        category: "Tools & Technologies",
        iconName: "wrench",
        items: ["Git", "GitHub", "Cursor"],
      },
      {
        category: "Core Subjects",
        iconName: "cpu",
        items: ["Data Structures and Algorithms"],
      },
    ] satisfies SkillGroup[],
  },

  certificationsSection: {
    eyebrow: "Course certificates",
    heading: "Learning,",
    headingAccent: "documented.",
    subtitle: "Online courses I've completed.",
    platformTag: "via Coursera",
    viewButtonLabel: "View certificate",
    placeholderLabel: "[Certificate image]",
  },

  certifications: [
    {
      title: "6G Vision: ML, Intelligent Surfaces & Optical Networks",
      issuer: "University of Glasgow",
      date: "Oct 8, 2026",
      image: "/certs/6g-vision.webp",
      width: 704,
      height: 535,
      thumbImage: "/certs/thumbs/6g-vision.webp",
      thumbWidth: 640,
      thumbHeight: 486,
    },
    {
      title: "Introduction to Business Analysis",
      issuer: "IBM",
      date: "Jun 1, 2026",
      image: "/certs/business-analysis.webp",
      width: 1400,
      height: 1082,
      thumbImage: "/certs/thumbs/business-analysis.webp",
      thumbWidth: 640,
      thumbHeight: 494,
    },
    {
      title: "Introduction to Image Generation",
      issuer: "Google Cloud",
      date: "Mar 24, 2026",
      image: "/certs/image-generation.webp",
      width: 1400,
      height: 1082,
      thumbImage: "/certs/thumbs/image-generation.webp",
      thumbWidth: 640,
      thumbHeight: 494,
    },
    {
      title: "Introduction to Artificial Intelligence (AI)",
      issuer: "IBM",
      date: "Mar 21, 2026",
      image: "/certs/intro-to-ai.webp",
      width: 1400,
      height: 1082,
      thumbImage: "/certs/thumbs/intro-to-ai.webp",
      thumbWidth: 640,
      thumbHeight: 494,
    },
  ] satisfies CertificationItem[],

  timeline: {
    eyebrow: "Experience & education",
    heading: "The path",
    headingAccent: "so far.",
    entries: [
      {
        id: "kvon-tech",
        type: "Experience",
        title: "AI/ML Intern",
        organization: "Kvon Tech Consultancy Services Pvt. Ltd.",
        location: "Jaipur, Rajasthan, India (On-site)",
        period: "Dec 2026 – Present",
        isCurrent: true,
        highlights: [
          "Building hands-on skills in Artificial Intelligence, Machine Learning, and Generative AI as an AI/ML Intern.",
          "Applying Python to real-world AI use cases and gaining exposure to industry workflows.",
          "Continuously strengthening technical and problem-solving skills in an on-site industry setting.",
        ],
      },
      {
        id: "srm-ist",
        type: "Education",
        title: "B.Tech, Artificial Intelligence and Machine Learning",
        organization: "SRM Institute of Science and Technology",
        location: "Modinagar",
        period: "Expected 2028",
        meta: "CGPA: 8.71",
        highlights: [
          "Studying Artificial Intelligence and Machine Learning with a CGPA of 8.71.",
        ],
      },
      {
        id: "class-xii",
        type: "Education",
        title: "Class XII",
        organization: "Ashish Memorial Public Senior Secondary School",
        period: "2023 – 2024",
        meta: "75.4%",
        highlights: ["Completed Class XII with 75.4%."],
      },
    ] satisfies TimelineEntry[],
  },

  workflow: {
    eyebrow: "How I build ML projects",
    heading: "From raw data",
    headingAccent: "to deployed app.",
    steps: [
      {
        index: "01",
        title: "Data",
        subtitle: "Preprocessing & feature engineering",
        points: [
          "Clean raw data with Pandas and NumPy",
          "Build text features such as TF-IDF vectors",
        ],
        visualType: "data",
      },
      {
        index: "02",
        title: "Model",
        subtitle: "Training & hyperparameter tuning",
        points: [
          "Train and compare multiple classifiers",
          "Tune models with GridSearchCV",
        ],
        visualType: "model",
      },
      {
        index: "03",
        title: "Deploy",
        subtitle: "Evaluation & Flask app",
        points: [
          "Evaluate accuracy on held-out data",
          "Serve predictions, CSV upload, and retraining in Flask",
        ],
        visualType: "deploy",
      },
    ] satisfies WorkflowStep[],
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's build",
    headingAccent: "something real.",
    description:
      "I am looking for AI/ML internships and research collaborations. Send a message below or reach me via Email, GitHub, or LinkedIn.",
    email: "shashankguptap09@gmail.com",
    github: "https://github.com/Shashankgupta09",
    linkedin: "https://www.linkedin.com/in/shashank-gupta03/",
  },

  footer: {
    onThisPage: [
      { label: "Work", href: "/#work" },
      { label: "About", href: "/#about" },
      { label: "Skills", href: "/#skills" },
      { label: "Certificates", href: "/#certificates" },
      { label: "Experience", href: "/#experience" },
      { label: "Contact", href: "/#contact" },
    ] satisfies NavLinkItem[],
    closingLine: "Got an idea?",
    closingAccent: "Let's build it.",
    copyright: "© 2026 Shashank Gupta",
    lastUpdated: "December 2026",
    backToTopLabel: "Back to top",
  },
};
