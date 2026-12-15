/* =====================================================================
   MODEL — the data and state of the app. Never touches the DOM.
   Edit your content here: featured projects, skills, image overrides.
   ===================================================================== */

const Model = {

  githubUser: "ezarraditiap-prog",

  // Where the contact form delivers (via formsubmit.co relay)
  contactEmail: "ezarraditiap@gmail.com",

  // App state (read/written by the Controller, displayed by the View)
  state: {
    screen: "home",        // which screen is showing
    menuIndex: 0,          // selected item on the home menu
    reposLoaded: false,
    skillsBuilt: false,
  },

  // ---- Featured projects (hand-written, shown above the GitHub feed) ----
  featured: [
    // --- SUB-BAB 1: ACADEMIC PROJECT ---
    {
      title: "ELECTRICAL ENGINEERING LAB",
      tag: "ACADEMIC PROJECT", color: "#e60012", live: false,
      url: "#", cta: "Coming Soon →",
      img: "assets/projects/coming_soon.png",
      desc: "Upcoming practical circuit designs, microcontroller programming, and electrical engineering laboratory experiments as I progress through my degree.",
    },

    // --- SUB-BAB 2: CERTIFICATIONS ---
    {
      title: "DICODING: Applied Data Science with Microsoft Fabric",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/1OP8754L8ZQK", // Link langsung web Dicoding
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png", // Cukup 1 gambar logo untuk semua
      desc: "Official certification covering the implementation of Data Science workflows using Microsoft Fabric.",
    },
    {
      title: "DICODING: Introduction to Swift Programming",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/4EXG3DD6QZRL",
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png",
      desc: "Official certification validating fundamental skills in iOS application development using Swift.",
    },
    {
      title: "DICODING: DevOps Fundamentals",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/JMZVVRJ53ZN9",
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png",
      desc: "Official certification verifying core competencies in continuous integration and delivery practices.",
    },
    {
      title: "DICODING: Structured Query Language (SQL) Fundamentals",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/L4PQ207GOZO1",
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png",
      desc: "Official certification covering database fundamentals, data manipulation, and SQL queries.",
    },
    {
      title: "DICODING: Prompt Engineering for Software Developers",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/1RXYQ8WOQZVM",
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png",
      desc: "Official certification for implementing effective prompt engineering techniques in software development.",
    },
    {
      title: "DICODING: Artificial Intelligence (AI) Fundamentals",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://www.dicoding.com/certificates/MEPJ21QYLP3V",
      cta: "View Certificate →",
      img: "assets/projects/dicoding_logo.png",
      desc: "Official certification covering the foundational concepts and applications of Artificial Intelligence.",
    },
    {
      title: "Develop, Customize, and Publish in Omniverse With Extensions",
      tag: "CERTIFICATIONS", color: "#3dff6e", live: false,
      url: "https://learn.nvidia.com/certificates?id=yT19dP-gQTCrFpVuPCByRQ",
      cta: "View Certificate →",
      img: "assets/projects/omniverse_logo.png", // Logo Omniverse
      desc: "Official certification for developing and publishing custom extensions within the NVIDIA Omniverse platform.",
    },

    // --- SUB-BAB 3: GAME MODDING ---
    {
      title: "Pacific Drive: Bahasa Indonesia Mod",
      tag: "GAME MODDING", color: "#f1e05a", live: true,
      url: "https://www.nexusmods.com/pacificdrive/mods/186", cta: "View on NexusMod →",
      img: "assets/projects/pacific_drive.png",
      desc: "A custom community localization translation project translating game interface, text elements, and narrative assets of Pacific Drive into Bahasa Indonesia.",
    },
  ],

  // Repos already shown in "featured" get hidden from the GitHub feed
  featuredRepoNames: [
    "BritishFingerSpellingAI",
    "Granular-Sentiment-Pipeline-Class-Weighted-Transformers-for-Steam-Reviews",
    "DownloadGuard",
    "organsmnist-cnn-classification",
  ],

  // Shown if the GitHub API can't be reached
  fallbackRepos: [
    {
      name: "crime-analysis-montgomery-county", language: "Jupyter Notebook", stargazers_count: 0,
      html_url: "https://github.com/Omicron69/crime-analysis-montgomery-county",
      description: "Ten years of Montgomery County crime data, taken from a messy 90 MB government CSV to ten answered analytical questions, geospatial hotspot maps and a district safety ranking.",
    },
    {
      name: "asthma-worsening-prediction", language: "MATLAB", stargazers_count: 0,
      html_url: "https://github.com/Omicron69/asthma-worsening-prediction",
      description: "Predicting worsening asthma symptoms from NHS primary-care data with SQL and MATLAB, following CRISP-DM. Compares four models on a heavily imbalanced clinical dataset.",
    },
    {
      name: "Chronic-Kideney-Disease-Analyzer", language: "PHP", stargazers_count: 0,
      html_url: "https://github.com/Omicron69/Chronic-Kideney-Disease-Analyzer",
      description: "A healthcare tracking web app. I led the front-end and requirements analysis in a multidisciplinary team, and our solution improved patient diagnostics by 25%.",
    },
    {
      name: "MSc-Washington-Crime-Analysis-with-Pandas", language: "Jupyter Notebook", stargazers_count: 0,
      html_url: "https://github.com/Omicron69/MSc-Washington-Crime-Analysis-with-Pandas",
      description: "Crime trend analysis of Washington D.C. public data. Reproducible Pandas notebooks with visual summaries written for people who do not code.",
    },
  ],

  // Optional thumbnail overrides: repo name → image path.
  // Anything not listed is looked up at assets/projects/<RepoName>.png
  projectImages: {
    // "DownloadGuard": "assets/projects/downloadguard.png",
  },

  langColors: {
    JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5",
    PHP: "#4F5D95", CSS: "#663399", HTML: "#e34c26",
    "Jupyter Notebook": "#DA5B0B", MATLAB: "#e16737", Java: "#b07219", C: "#555", "C++": "#f34b7d",
  },

  // ---- Skills screen ----
 skills: [
    { group: "Electrical Fundamentals", items: [
      ["Basic Circuit Analysis & Ohm's Law", 75],
      ["Multimeter Diagnostics & Basic Wiring", 78],
      ["Breadboard Prototyping", 72],
      ["Engineering Mathematics & Physics", 75],
    ]},
    { group: "Tools & Programming Basics", items: [
      ["Python Fundamentals", 70],
      ["VS Code & Basic Git", 75],
      ["Microsoft Office & Technical Reports", 85],
    ]},
    { group: "Design & Multimedia", items: [
      ["Graphic Design (Canva & CorelDraw)", 88],
      ["Video Editing & CapCut Workflow", 85],
      ["Digital Asset Layouting", 80],
    ]},
    { group: "Spoken Languages", items: [
      ["Indonesian (Native)", 100],
      ["English (Professional)", 80],
    ]},
],

  // ---- Data fetching ----
  async fetchRepos() {
    const skip = new Set(this.featuredRepoNames);
    try {
      const res = await fetch(
        `https://api.github.com/users/${this.githubUser}/repos?per_page=100&sort=updated`
      );
      if (!res.ok) throw new Error(res.status);
      const repos = (await res.json()).filter(r => !r.fork && !skip.has(r.name));
      return { repos, live: true };
    } catch {
      return { repos: this.fallbackRepos.filter(r => !skip.has(r.name)), live: false };
    }
  },
};
