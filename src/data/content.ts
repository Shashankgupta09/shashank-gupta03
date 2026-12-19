export interface NavLinkItem {
  label: string;
  href: string;
}

export interface AffiliationItem {
  id: string;
  name: string;
  role: string;
  logoType: "kvon" | "srm" | "glasgow" | "google" | "ibm" | "school";
}

export interface CaseStudySection {
  step: string;
  title: string;
  body: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  index: string;
  kind: "Project" | "Research";
  organization: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  status?: string;
  role?: string;
  href: string;
  githubUrl?: string;
  demoUrl?: string;
  previewTheme: "sentiment" | "robotics" | "speech";
  metrics: { label: string; value: string }[];
  details: string[];
  sections: CaseStudySection[];
}

export interface DomainItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  visualType: "ml" | "robotics" | "speech" | "genai";
  imageUrl: string;
  prefillMessage: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  comfort: string;
  comfortPct: number;
  iconName: "code" | "layers" | "brain" | "server" | "wrench";
  image: string;
  blendMode: "transparent" | "fade";
  items: string[];
  toolIds: string[];
}

export interface StackTool {
  id: string;
  name: string;
  category: string;
}

export interface CourseworkItem {
  id: string;
  title: string;
  category: string;
  thumbImage: string;
  isTransparentLogo?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  image: string;
  thumbImage: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  summary: string;
  status: string;
}

export interface TimelineEntry {
  id: string;
  type: "Experience" | "Voluntary";
  title: string;
  organization: string;
  shortOrg: string;
  location: string;
  period: string;
  dateStamp: string;
  isCurrent?: boolean;
  meta?: string;
  logoType: "kvon" | "apna-ghar";
  visualTheme: "kvon" | "apna-ghar";
  highlights: string[];
}

export interface RecommendationItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const siteContent = {
  seo: {
    title: "Shashank Gupta — AI & Machine Learning Portfolio",
    description:
      "B.Tech AI & ML student at SRM Institute of Science and Technology (CGPA 8.71) and AI/ML Intern at Kvon Tech Consultancy Services.",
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
    shortWordmark: "SG",
    initials: "SG",
    copyrightYear: "2026",
  },

  nav: {
    links: [
      { label: "Projects", href: "/#projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Skills", href: "/#skills" },
    ] satisfies NavLinkItem[],
    ctaLabel: "Let's talk",
    ctaHref: "/#contact",
  },

  hero: {
    eyebrow: "Student · Researcher · Builder",
    headlineLine1: "Curious by nature.",
    headlineAccent: "Trained on data.",
    subtitle:
      "B.Tech AI & ML student at SRM IST and AI/ML Intern at Kvon Tech building end-to-end machine learning apps, predictive world models, and speech AI.",
    primaryCta: { label: "Get in touch", href: "#contact" },
    secondaryCta: {
      label: "View projects",
      hoverLabel: "Explore",
      href: "#projects",
    },
    telemetryLeft: "SYS // ML · ROBOTICS · GENAI",
    telemetryRight: "SRM IST · KVON TECH",
    githubUrl: "https://github.com/Shashankgupta09",
    linkedinUrl: "https://www.linkedin.com/in/shashank-gupta03/",
    availabilityNote: "Open to AI/ML internships & research collaborations",
  },

  affiliations: {
    eyebrow: "Affiliations & Credentials",
    headingLead: "Where I've",
    headingAccent: "worked and studied.",
    items: [
      {
        id: "kvon",
        name: "Kvon Tech",
        role: "AI/ML Intern · Jaipur",
        logoType: "kvon",
      },
      {
        id: "srm",
        name: "SRM IST",
        role: "B.Tech AI & ML · CGPA 8.71",
        logoType: "srm",
      },
      {
        id: "glasgow",
        name: "Univ. of Glasgow",
        role: "6G Vision & Intelligent Surfaces",
        logoType: "glasgow",
      },
      {
        id: "google",
        name: "Google Cloud",
        role: "Image Generation & GenAI",
        logoType: "google",
      },
      {
        id: "ibm",
        name: "IBM",
        role: "AI & Business Analysis",
        logoType: "ibm",
      },
      {
        id: "school",
        name: "Ashish Memorial",
        role: "Class XII · Science",
        logoType: "school",
      },
    ] satisfies AffiliationItem[],
  },

  projects: {
    eyebrow: "Selected projects & research",
    heading: "Built end to end,",
    headingAccent: "grounded in research.",
    archiveCta: "View all projects",
    items: [
      {
        id: "twitter-sentiment-analysis",
        slug: "twitter-sentiment-analysis",
        index: "01",
        kind: "Project",
        organization: "Flask · Sentiment140",
        title: "Twitter Sentiment Analysis",
        description:
          "TF-IDF sentiment classifier comparing 6 Scikit-learn models on 1.6M tweets (~80% accuracy) deployed via a Flask dashboard.",
        tags: ["Python", "Scikit-learn", "TF-IDF", "GridSearchCV", "Flask"],
        year: "2026",
        status: "Deployed App",
        role: "Sole Developer",
        href: "/projects/twitter-sentiment-analysis",
        githubUrl: "https://github.com/Shashankgupta09/Twitter-Sentiment-Analysis",
        previewTheme: "sentiment",
        metrics: [
          { label: "Dataset Scale", value: "1.6M tweets" },
          { label: "Models Benchmarked", value: "6 classifiers" },
          { label: "Best Accuracy", value: "~80%" },
        ],
        details: [
          "Trained and evaluated Bernoulli NB, Multinomial NB, Logistic Regression, Linear SVM, Decision Tree, and Random Forest.",
          "Tuned Logistic Regression, Linear SVM, and Random Forest hyperparameters using GridSearchCV.",
          "Achieved ~80% accuracy on the Sentiment140 benchmark using TF-IDF representations.",
          "Deployed a Flask dashboard supporting single-tweet inference, batch CSV upload, and model retraining.",
        ],
        sections: [
          {
            step: "01",
            title: "Problem",
            body: "Social posts are short, noisy, and slang-heavy. I wanted a reliable sentiment analysis system capable of both instant single-tweet inference and bulk CSV processing.",
          },
          {
            step: "02",
            title: "Data & Features",
            body: "Processed 1.6 million tweets from the Sentiment140 dataset, applying text normalization and vectorization with TF-IDF.",
          },
          {
            step: "03",
            title: "Model Benchmarking",
            body: "Benchmarked 6 Scikit-learn classifiers (Bernoulli NB, Multinomial NB, Logistic Regression, Linear SVM, Decision Tree, and Random Forest) and tuned top candidates with GridSearchCV.",
          },
          {
            step: "04",
            title: "Results",
            body: "Logistic Regression and Linear SVM delivered the strongest generalization, reaching approximately 80% accuracy across the held-out split.",
          },
          {
            step: "05",
            title: "Deployment",
            body: "Built and shipped a Flask web interface supporting real-time sentiment scoring, batch CSV uploads, and an integrated retraining workflow.",
          },
        ],
      },
      {
        id: "self-supervised-world-modeling",
        slug: "self-supervised-world-modeling",
        index: "02",
        kind: "Research",
        organization: "arXiv · Robotics",
        title: "Self-Supervised World Modeling for Robotic Skill Acquisition",
        description:
          "Lead researcher & co-author developing a predictive latent world modeling framework for robotic task learning.",
        tags: ["Robotics", "World Modeling", "Self-Supervised Learning"],
        year: "2026",
        status: "Under Review",
        role: "Lead Researcher / Co-Author",
        href: "/projects/self-supervised-world-modeling",
        previewTheme: "robotics",
        metrics: [
          { label: "Role", value: "Lead Researcher" },
          { label: "Paradigm", value: "Self-Supervised" },
          { label: "Status", value: "Under Review" },
        ],
        details: [
          "Designed a self-supervised predictive world modeling pipeline for sample-efficient robotic skill acquisition.",
          "Co-authored manuscript submitted to arXiv; currently under review.",
        ],
        sections: [
          {
            step: "01",
            title: "Motivation",
            body: "Robotic agents often require prohibitive environment interactions to acquire new skills from scratch. Predictive world models reduce sample complexity by learning latent environment dynamics.",
          },
          {
            step: "02",
            title: "Framework",
            body: "Developed a self-supervised transition and representation objective enabling agents to roll out future latent states prior to policy execution.",
          },
          {
            step: "03",
            title: "Status",
            body: "Manuscript prepared as Lead Researcher and Co-Author and currently under review for publication.",
          },
        ],
      },
      {
        id: "hybrid-speech-emotion-classification",
        slug: "hybrid-speech-emotion-classification",
        index: "03",
        kind: "Research",
        organization: "Conference · Speech AI",
        title: "Hybrid Neural Networks for Robust Speech Emotion Classification",
        description:
          "Co-author engineering a hybrid deep learning model combining convolutional feature extractors and sequence modeling.",
        tags: ["CNN", "Sequence Models", "Speech Emotion AI"],
        year: "2026",
        status: "College Conference",
        role: "Co-Author",
        href: "/projects/hybrid-speech-emotion-classification",
        previewTheme: "speech",
        metrics: [
          { label: "Architecture", value: "CNN + Sequence" },
          { label: "Modality", value: "Speech Audio" },
          { label: "Venue", value: "College Conf." },
        ],
        details: [
          "Combined convolutional acoustic feature extraction with temporal sequence modeling for emotion recognition.",
          "Presented findings at a college conference publication.",
        ],
        sections: [
          {
            step: "01",
            title: "Challenge",
            body: "Acoustic emotion cues span both local spectral patterns and longer prosodic trajectories across an utterance.",
          },
          {
            step: "02",
            title: "Hybrid Architecture",
            body: "Combined convolutional layers for spatial-spectral feature extraction with sequence modeling layers to capture temporal emotional dynamics.",
          },
          {
            step: "03",
            title: "Outcome",
            body: "Co-authored and presented the work at a college conference, demonstrating improved robustness over single-architecture baselines.",
          },
        ],
      },
    ] as WorkItem[],
  },

  domains: {
    eyebrow: "Domains I explore",
    heading: "Focus areas &",
    headingAccent: "engineering depth.",
    items: [
      {
        id: "ml-pipelines",
        number: "01",
        title: "End-to-End ML Systems",
        subtitle: "Data → Tuning → Serving",
        description:
          "Preprocessing million-row datasets, engineering TF-IDF & tabular features, benchmarking classifiers with GridSearchCV, and shipping Flask APIs.",
        tags: ["Python", "Scikit-learn", "Flask"],
        visualType: "ml",
        imageUrl: "/domains/domain-ml.webp",
        prefillMessage:
          "Hi Shashank, I'd love to collaborate on an end-to-end machine learning pipeline or deployment project.",
      },
      {
        id: "world-models",
        number: "02",
        title: "Robotics World Modeling",
        subtitle: "Predictive Latent Dynamics",
        description:
          "Researching self-supervised world models that allow robotic agents to anticipate transitions and acquire skills efficiently.",
        tags: ["World Modeling", "Self-Supervised", "Robotics"],
        visualType: "robotics",
        imageUrl: "/domains/domain-robotics.webp",
        prefillMessage:
          "Hi Shashank, I'm reaching out regarding your robotics world modeling research and potential collaboration.",
      },
      {
        id: "speech-multimodal",
        number: "03",
        title: "Speech & Sequence AI",
        subtitle: "Hybrid Deep Architectures",
        description:
          "Combining convolutional front-ends with sequence networks to extract robust emotional and acoustic representations from audio.",
        tags: ["CNN", "Sequence Models", "Speech AI"],
        visualType: "speech",
        imageUrl: "/domains/domain-speech.webp",
        prefillMessage:
          "Hi Shashank, let's connect on speech AI, deep learning architectures, or multimodal modeling.",
      },
      {
        id: "applied-genai",
        number: "04",
        title: "Generative AI Workflows",
        subtitle: "Modern AI Engineering",
        description:
          "Building practical Generative AI workflows, image generation foundations, and industry-ready Python tooling at Kvon Tech.",
        tags: ["Generative AI", "Python", "Applied AI"],
        visualType: "genai",
        imageUrl: "/domains/domain-genai.webp",
        prefillMessage:
          "Hi Shashank, I'd like to discuss a Generative AI internship, build, or applied research opportunity.",
      },
    ] satisfies DomainItem[],
  },

  skills: {
    eyebrow: "Skills & foundations",
    heading: "Core pillars,",
    headingAccent: "stack & coursework.",
    subtitle:
      "Where theory meets practice—my core concepts, tech stack, and studies.",
    pillars: [
      {
        id: "languages",
        title: "Python",
        subtitle: "Scripting, data preprocessing, scientific workflows",
        comfort: "92%",
        comfortPct: 92,
        iconName: "code",
        image: "/pillars/python.png",
        blendMode: "transparent",
        items: ["Python", "NumPy / Pandas", "Automation"],
        toolIds: ["python", "cpp", "c"],
      },
      {
        id: "ml-libs",
        title: "Data",
        subtitle: "Cleaning, feature engineering, statistical modeling",
        comfort: "90%",
        comfortPct: 90,
        iconName: "layers",
        image: "/pillars/data.webp",
        blendMode: "fade",
        items: ["Pandas", "Scikit-learn", "Visualization"],
        toolIds: ["python", "numpy", "pandas", "sklearn", "matplotlib", "jupyter", "colab"],
      },
      {
        id: "ai-research",
        title: "Artificial Intelligence",
        subtitle: "World modeling, deep learning, applied GenAI",
        comfort: "85%",
        comfortPct: 85,
        iconName: "brain",
        image: "/pillars/ai.webp",
        blendMode: "fade",
        items: ["World Models", "CNN", "GenAI"],
        toolIds: ["python", "sklearn", "numpy", "jupyter", "colab"],
      },
      {
        id: "deployment",
        title: "Deployment",
        subtitle: "Inference APIs, batch pipelines, live dashboards",
        comfort: "82%",
        comfortPct: 82,
        iconName: "server",
        image: "/pillars/deployment.webp",
        blendMode: "fade",
        items: ["Flask", "REST APIs", "Retraining"],
        toolIds: ["flask", "python"],
      },
      {
        id: "tooling",
        title: "DSA",
        subtitle: "Core algorithms, C++ foundations, dev tooling",
        comfort: "88%",
        comfortPct: 88,
        iconName: "wrench",
        image: "/pillars/dsa.png",
        blendMode: "transparent",
        items: ["Algorithms", "C++ / C", "Git & Cursor"],
        toolIds: ["git", "cursor"],
      },
    ] satisfies SkillPillar[],

    tools: [
      { id: "python", name: "Python", category: "Language" },
      { id: "cpp", name: "C++", category: "Language" },
      { id: "c", name: "C", category: "Language" },
      { id: "sklearn", name: "Scikit-learn", category: "ML" },
      { id: "numpy", name: "NumPy", category: "Compute" },
      { id: "pandas", name: "Pandas", category: "Data" },
      { id: "flask", name: "Flask", category: "Backend" },
      { id: "matplotlib", name: "Matplotlib", category: "Visuals" },
      { id: "jupyter", name: "Jupyter Notebook", category: "Notebooks" },
      { id: "colab", name: "Google Colab", category: "Cloud ML" },
      { id: "git", name: "Git", category: "VCS" },
      { id: "cursor", name: "Cursor", category: "IDE" },
    ] satisfies StackTool[],

    coursework: [
      {
        id: "python-course",
        title: "Python",
        category: "Programming",
        thumbImage: "/coursework/python.png",
        isTransparentLogo: true,
      },
      {
        id: "dsa",
        title: "Data Structures & Algorithms",
        category: "Core CS",
        thumbImage: "/coursework/dsa.webp",
      },
      {
        id: "cpp-course",
        title: "C/C++",
        category: "Systems",
        thumbImage: "/coursework/cpp.png",
        isTransparentLogo: true,
      },
      {
        id: "math-ml",
        title: "Probability & Mathematics",
        category: "Mathematics",
        thumbImage: "/coursework/math.webp",
      },
      {
        id: "ai-course",
        title: "Artificial Intelligence",
        category: "Foundations",
        thumbImage: "/pillars/ai.webp",
      },
      {
        id: "genai-course",
        title: "Generative AI",
        category: "LLMs & Diffusion",
        thumbImage: "/domains/domain-genai.webp",
      },
      {
        id: "ml-course",
        title: "Machine Learning",
        category: "Applied ML",
        thumbImage: "/domains/domain-ml.webp",
      },
      {
        id: "dl-course",
        title: "Deep & Sequence Learning",
        category: "Neural Networks",
        thumbImage: "/domains/domain-speech.webp",
      },
    ] satisfies CourseworkItem[],
  },

  certifications: {
    eyebrow: "Certifications",
    heading: "Credentials,",
    headingAccent: "beyond the syllabus.",
    subtitle: "Online courses via Coursera and community service credentials.",
    items: [
      {
        id: "6g-vision",
        title: "6G Vision: ML, Intelligent Surfaces & Optical Networks",
        issuer: "University of Glasgow",
        category: "Networks & ML",
        date: "Oct 2026",
        image: "/certs/6g-vision.webp",
        thumbImage: "/certs/thumbs/6g-vision.webp",
      },
      {
        id: "apna-ghar-sewa",
        title: "Voluntary Service Experience Certificate (Sewa Anubhav)",
        issuer: "Apna Ghar Ashram, Hindaun",
        category: "Community Service",
        date: "Jul 2026",
        image: "/certs/apna-ghar-sewa.webp",
        thumbImage: "/certs/thumbs/apna-ghar-sewa.webp",
      },
      {
        id: "business-analysis",
        title: "Introduction to Business Analysis",
        issuer: "IBM · Coursera",
        category: "Analytics",
        date: "Jun 2026",
        image: "/certs/business-analysis.webp",
        thumbImage: "/certs/thumbs/business-analysis.webp",
      },
      {
        id: "image-generation",
        title: "Introduction to Image Generation",
        issuer: "Google Cloud",
        category: "Generative AI",
        date: "Mar 2026",
        image: "/certs/image-generation.webp",
        thumbImage: "/certs/thumbs/image-generation.webp",
      },
      {
        id: "intro-ai",
        title: "Introduction to Artificial Intelligence (AI)",
        issuer: "IBM · Coursera",
        category: "Foundations",
        date: "Mar 2026",
        image: "/certs/intro-to-ai.webp",
        thumbImage: "/certs/thumbs/intro-to-ai.webp",
      },
    ] satisfies CertificationItem[],
  },

  about: {
    eyebrow: "About me",
    heading: "Builder at heart,",
    headingAccent: "researcher by craft.",
    roleLine: "B.Tech AI & ML · SRM IST",
    bio: "I’m an AI & ML undergraduate at SRM Institute of Science and Technology with a CGPA of 8.71. My interests span machine learning, deep learning, LLMs, RAG systems, and AI agent development, with a strong focus on building, optimizing, and deploying intelligent applications.",
    currentlyLearning: "Generative AI & World Models",
    interests: [
      "LLMs",
      "RAG",
      "Gen AI",
      "AI Agents & Automation",
      "Artificial Intelligence",
    ],
    educationBadge: "AI & ML Track",
    educationFooter:
      "Turning ideas into intelligent solutions through AI, machine learning, and practical software engineering.",
    education: [
      {
        id: "srm",
        degree: "B.Tech, Artificial Intelligence & Machine Learning",
        institution: "SRM Institute of Science and Technology · CGPA 8.71",
        summary:
          "Machine learning, deep neural networks, probability, data structures, and full-stack model deployment.",
        status: "Ongoing",
      },
    ] satisfies EducationEntry[],
  },

  experience: {
    eyebrow: "Experience & milestones",
    heading: "The path",
    headingAccent: "so far.",
    githubUsername: "Shashankgupta09",
    entries: [
      {
        id: "kvon-tech",
        type: "Experience",
        title: "AI/ML Intern",
        organization: "Kvon Tech Consultancy Services Pvt. Ltd.",
        shortOrg: "Kvon Tech",
        location: "Jaipur, Rajasthan (On-site)",
        period: "Dec 2026 – Present",
        dateStamp: "2026 · NOW",
        isCurrent: true,
        logoType: "kvon",
        visualTheme: "kvon",
        highlights: [
          "Building practical AI, Machine Learning, and Generative AI workflows in an on-site engineering environment.",
          "Applying Python and ML pipelines to real industry problem statements.",
          "Strengthening software engineering discipline and iterative model evaluation.",
        ],
      },
      {
        id: "apna-ghar",
        type: "Voluntary",
        title: "Voluntary Service Contributor",
        organization: "Apna Ghar Ashram, Hindaun",
        shortOrg: "Apna Ghar",
        location: "Hindaun City, Karauli, Rajasthan",
        period: "Jun – Jul 2026 (1 Month)",
        dateStamp: "JUL 2026",
        meta: "Sewa Anubhav",
        logoType: "apna-ghar",
        visualTheme: "apna-ghar",
        highlights: [
          "Completed 1 month of dedicated voluntary service supporting residents (Prabhujan) at Apna Ghar Ashram.",
          "Demonstrated teamwork, empathy, and selfless community care, formally recognized with a Sewa Anubhav certificate (Jul 10, 2026).",
        ],
      },
    ] satisfies TimelineEntry[],
  },

  contributions: {
    eyebrow: "GitHub contributions",
    heading: "Open source &",
    headingAccent: "contributions.",
    subtitle:
      "Building, experimenting, and sharing practical AI/ML projects and code on GitHub.",
    githubUsername: "Shashankgupta09",
    githubUrl: "https://github.com/Shashankgupta09",
    leetcodeUsername: "Shashankgupta003",
    leetcodeUrl: "https://leetcode.com/u/Shashankgupta003/",
  },

  // Automatically hidden when empty. Add entries here to surface the Recommendations carousel.
  recommendations: [] as RecommendationItem[],

  contact: {
    eyebrow: "Contact",
    heading: "Let's build",
    headingAccent: "something real.",
    description:
      "Open to AI/ML internships, applied engineering roles, and research collaborations.",
    badgeText: "Open for collaborations",
    topicStarters: [
      "Job Opportunity",
      "AI/ML Internship",
      "Interview Invitation",
      "Freelance Opportunity",
      "Project Collaboration",
      "Startup Collaboration",
      "Technical Discussion",
      "General Inquiry",
    ],
    formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
    formsubmitEndpoint:
      process.env.NEXT_PUBLIC_FORMSUBMIT_ENDPOINT ||
      "https://formsubmit.co/ajax/shashankguptap09@gmail.com",
    email: "shashankguptap09@gmail.com",
    githubUsername: "Shashankgupta09",
    github: "https://github.com/Shashankgupta09",
    linkedin: "https://www.linkedin.com/in/shashank-gupta03/",
    phone: "",
  },

  footer: {
    closingLine: "Got an idea?",
    closingAccent: "Let's build it.",
    bio: "B.Tech AI & ML student at SRM Institute of Science and Technology.",
    onThisPage: [
      { label: "Projects", href: "/#projects" },
      { label: "Domains", href: "/#work-areas" },
      { label: "Skills", href: "/#skills" },
      { label: "About", href: "/#about" },
      { label: "Experience", href: "/#experience" },
      { label: "Contact", href: "/#contact" },
    ] satisfies NavLinkItem[],
    copyright: "© 2026 Shashank Gupta. All Rights Reserved.",
    lastUpdated: "December 2026",
    backToTopLabel: "Back to top",
  },
};
