(function definePortfolioData(window) {
  const site = {
    name: "Naman Lashkari",
    role: "Software Engineer",
    currentRole: "SMTS at Salesforce",
    availability: "Open to thoughtful software conversations",
    email: "naman.lashkari@gmail.com",
    url: "https://namanlashkari.github.io/",
    linkedin: "https://www.linkedin.com/in/naman-lashkari",
    github: "https://github.com/Namanlashkari",
    mission:
      "I build software that feels calm, fast, and useful, even when the work behind it is complicated.",
    lede:
      "Currently SMTS at Salesforce. I turn messy product ideas and busy services into software that feels steady, useful, and easy to trust.",
    about: [
      "I am a software engineer who likes making messy systems understandable. The kind of work I enjoy most starts with a vague problem and ends with something people can use without thinking about all the machinery underneath.",
      "I have worked across Salesforce, Wayfair, Slice, and Cisco, spanning SaaS, commerce, fintech, and networking systems. That mix shaped my taste: pragmatic architecture, boringly dependable releases, and documentation that helps the next engineer move faster.",
      "The personal bit: I am happiest when I am learning in public, turning hard-won debugging notes into reusable patterns, and keeping systems simple enough that teams can actually operate them.",
    ],
    friendlyCards: [
      {
        title: "For product teams",
        body:
          "I help turn ambitious ideas into dependable features without letting technical complexity leak into the user experience.",
      },
      {
        title: "For engineering teams",
        body:
          "I bring structure to services, APIs, releases, and observability so teams can move faster with fewer surprises.",
      },
      {
        title: "For everyone else",
        body:
          "The short version: I make apps, payments, carts, accounts, and internal tools behave better when lots of people depend on them.",
      },
    ],
    topics: [
      {
        icon: "API",
        title: "Helping apps talk to each other",
        body:
          "I design APIs and gateway flows so different systems can share information safely and predictably.",
      },
      {
        icon: "CALM",
        title: "Keeping busy products calm",
        body:
          "When traffic spikes or data gets messy, I work on the invisible details that keep the product feeling smooth.",
      },
      {
        icon: "SHIP",
        title: "Launching with less drama",
        body:
          "I care about release paths, rollback plans, and deployment habits that let teams ship without holding their breath.",
      },
      {
        icon: "MAP",
        title: "Making complex domains understandable",
        body:
          "Commerce, fintech, identity, and platform systems all need clear boundaries that humans can reason about.",
      },
      {
        icon: "TRUST",
        title: "Building trust into workflows",
        body:
          "From KYC to checkout, I like work where correctness, speed, and user confidence all matter.",
      },
      {
        icon: "DOC",
        title: "Writing things down clearly",
        body:
          "Good notes, diagrams, and handovers make teams kinder to their future selves.",
      },
    ],
    services: [
      "Cybersecurity",
      "Computer Networking",
      "IT Consulting",
      "Cloud Management",
      "Cloud Application Development",
      "SaaS Development",
      "Web Development",
    ],
    community: [
      {
        title: "Salesforce chapter",
        body:
          "Started a new role as Senior Member of Technical Staff, continuing deeper platform and cloud engineering work.",
      },
      {
        title: "Kong learning and contribution",
        body:
          "Earned Kong Gateway Foundations and Operations badges, with hands-on work around OIDC, health monitoring, troubleshooting, and API gateway operations.",
      },
      {
        title: "Developer community",
        body:
          "Shared hiring opportunities, supported referrals, participated in MongoDB community activity, and kept learning through ELK and internal coding events.",
      },
    ],
    skills: [
      "Java",
      "Spring Boot",
      "J2EE",
      "Hibernate",
      "Python",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Lua",
      "Kong",
      "Kubernetes",
      "Docker",
      "Terraform",
      "AWS",
      "GCP",
      "Jenkins",
      "Kafka",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "ELK",
      "Data Structures",
      "System Performance",
    ],
    notes: [
      {
        title: "How I think about scale",
        body:
          "Start by locating the real bottleneck, then make the smallest architectural move that creates operational breathing room.",
      },
      {
        title: "How I ship",
        body:
          "Clear contracts, observable changes, boring deployment paths, and rollback plans that are ready before anyone needs them.",
      },
      {
        title: "What I want to learn next",
        body:
          "More production-grade platform engineering, deeper distributed tracing, and better ways to explain complex systems visually.",
      },
    ],
    experiences: [
      {
        company: "Salesforce",
        companyUrl: "https://www.salesforce.com/",
        logoText: "SF",
        logoClass: "salesforce",
        position: "Senior Member of Technical Staff",
        location: "India",
        duration: "September 2025 - Present",
        shortDuration: "Sep 2025 - Present",
        summary: "Enterprise SaaS, cloud engineering, and production software delivery.",
        highlights: [
          "Building within Salesforce's cloud and SaaS engineering ecosystem as a Senior Member of Technical Staff.",
          "Continuing focus on reliable backend platforms, distributed systems, and production-grade cloud services.",
          "Working in a hybrid environment with teams focused on scalable enterprise software.",
        ],
      },
      {
        company: "Wayfair",
        companyUrl: "https://www.wayfair.com/",
        logoText: "WF",
        logoClass: "wayfair",
        position: "Software Engineer 3",
        location: "India",
        duration: "November 2023 - October 2025",
        shortDuration: "Nov 2023 - Oct 2025",
        summary: "Commerce platforms, integration layers, data migration, and checkout systems.",
        highlights: [
          "Developed a scalable integration layer processing 100,000+ daily delete requests and reducing error rates by 60%.",
          "Architected data pipelines for Eden environment migration, improving processing latency by 40%.",
          "Launched basket service capabilities in Cart & Checkout using DDD, CQRS, and port-adapter patterns.",
        ],
      },
      {
        company: "Slice",
        companyUrl: "https://www.sliceit.com/",
        logoText: "sl",
        logoClass: "slice",
        position: "Software Engineer 2",
        location: "India",
        duration: "July 2022 - September 2023",
        shortDuration: "Jul 2022 - Sep 2023",
        summary: "Fintech compliance, KYC workflows, Kubernetes migration, and data optimization.",
        highlights: [
          "Built Spring Boot microservices for CKYC compliance and owned integrations with CERSAI.",
          "Reduced CKYC download wait time by 40% through parallel processing and optimized external API calls.",
          "Migrated services from ECS to EKS and optimized MongoDB storage for 13M+ KYC records.",
        ],
      },
      {
        company: "Cisco",
        companyUrl: "https://www.cisco.com/",
        logoText: "Ci",
        logoClass: "cisco",
        position: "Software Engineer II / Software Engineer / Intern",
        location: "India",
        duration: "June 2019 - July 2022",
        shortDuration: "Jun 2019 - Jul 2022",
        summary: "Cloud email security, REST APIs, Kubernetes, Docker, Kong plugins, and operational tooling.",
        optional: true,
        highlights: [
          "Designed REST APIs, supported cloud migration, and improved XML-backed database update flows.",
          "Improved Kong health plugins for real-time microservice health logging in Kubernetes.",
          "Mentored four interns and contributed steadily across Agile feature and bug-fix cycles.",
        ],
      },
    ],
    projects: [
      {
        title: "YoutubeToSpotifyPlaylist",
        body:
          "A Python app that creates Spotify playlists from YouTube playlists or liked videos using both platforms' APIs.",
        tags: ["Python", "Spotify API", "YouTube API", "OAuth2"],
        link: "https://github.com/Namanlashkari/YoutubeToSpotifyPlaylist",
      },
      {
        title: "Kong API Gateway Plugins",
        body:
          "Custom gateway plugins for monitoring, security, and operational visibility in microservice architectures.",
        tags: ["Lua", "Kong", "Docker", "Kubernetes"],
        link: "https://github.com/Namanlashkari/kong",
      },
      {
        title: "CloudOps Deployment Platform",
        body:
          "A cloud infrastructure concept for deployment, scaling, and monitoring across multiple providers.",
        tags: ["Terraform", "Kubernetes", "Prometheus", "GitHub Actions"],
      },
      {
        title: "Microservice E-commerce Platform",
        body:
          "A distributed commerce architecture exploring service boundaries, data stores, messaging, and deployment patterns.",
        tags: ["Spring Boot", "NestJS", "Kafka", "PostgreSQL"],
      },
      {
        title: "Dashboard-Angular8",
        body:
          "An Angular dashboard using material design and charting components for data visualization workflows.",
        tags: ["Angular", "TypeScript", "Material Design", "Highcharts"],
        link: "https://github.com/Namanlashkari/Dashboard-Angular8",
      },
      {
        title: "DataInsight Analytics Platform",
        body:
          "A data processing and analytics concept for ingesting, transforming, and visualizing large datasets.",
        tags: ["Python", "Spark", "Airflow", "React"],
      },
    ],
    openSource: [
      {
        project: "Open Policy Agent",
        body: "Type-check the targets of with statements against schemas in the ast package.",
        tags: ["Go", "Policy"],
        link: "https://github.com/open-policy-agent/opa/pull/9656",
      },
      {
        project: "Istio",
        body: "CNI: skip IPv6 addresses in the ipset when IPv6 is disabled.",
        tags: ["Go", "Networking"],
        link: "https://github.com/istio/istio/pull/63361",
      },
      {
        project: "gVisor",
        body: "Validate rt_sigpending, getrandom, lseek and wait4 arguments in the sandboxed kernel.",
        tags: ["Go", "Sandboxing"],
        link: "https://github.com/gvisor/gvisor/pull/18132",
      },
      {
        project: "Google OSS-Fuzz",
        body: "Fix the jackson-datatypes-collections Guava fuzzer, which failed the build check on invalid ranges and input.",
        tags: ["Java", "Fuzzing"],
        link: "https://github.com/google/oss-fuzz/pull/16820",
      },
      {
        project: "Google OSV-SCALIBR",
        body: "Use the dpkg source version when matching vulnerabilities by source name.",
        tags: ["Go", "Security"],
        link: "https://github.com/google/osv-scalibr/pull/2711",
      },
      {
        project: "Open Policy Agent",
        body: "Make opa test --bench benchmark each parameterized test case on its own.",
        tags: ["Go", "Testing"],
        link: "https://github.com/open-policy-agent/opa/pull/9676",
      },
      {
        project: "HashiCorp terraform-plugin-log",
        body: "Prevent concurrent map writes when masking field values.",
        tags: ["Go", "Terraform"],
        link: "https://github.com/hashicorp/terraform-plugin-log/pull/312",
      },
      {
        project: "OpenResty lua-nginx-module",
        body: "Fix shdict:ttl() returning 0 or \"not found\" right after a key expired.",
        tags: ["C", "Nginx"],
        link: "https://github.com/openresty/lua-nginx-module/pull/2561",
      },
      {
        project: "Flower",
        body: "Reject unsafe SecAgg+ setup and unmask requests on clients.",
        tags: ["Python", "Federated learning"],
        link: "https://github.com/flwrlabs/flower/pull/8644",
      },
      {
        project: "Trivy checks",
        body: "AWS-0036: show the variable name instead of its metadata in findings.",
        tags: ["Rego", "Security"],
        link: "https://github.com/aquasecurity/trivy-checks/pull/678",
      },
    ],
    credentials: [
      ["Kong Gateway Foundations", "Kong Inc.", "June 2024"],
      ["Kong Gateway Operations", "Kong Inc.", "June 2024"],
      ["ElasticSearch, LogStash, Kibana", "Cisco", "2020"],
      [
        "Bachelor of Engineering, Information Technology",
        "Birla Institute of Technology, Mesra",
        "June 2015 - May 2019",
      ],
    ],
    resume: {
      summary: [
        "Software engineer focused on scalable backend services, cloud platforms, microservices, API security, and system performance.",
        "Currently SMTS at Salesforce, with prior engineering experience across Wayfair, Slice, Cisco, and Birla Institute of Technology, Mesra.",
        "Hands-on with Java, Spring Boot, J2EE, Hibernate, Python, TypeScript, Node.js, NestJS, Lua, Kong, Kubernetes, Docker, Terraform, AWS, GCP, Kafka, MongoDB, PostgreSQL, MySQL, and ELK.",
      ],
      publicWork: [
        "Merged upstream fixes in Open Policy Agent, Istio, gVisor, Google OSS-Fuzz, Google OSV-SCALIBR, HashiCorp terraform-plugin-log, OpenResty lua-nginx-module, Flower and Trivy checks.",
        "Maintained open-source contributions around Kong API Gateway, including custom plugins and service health monitoring improvements.",
        "Earned Kong Gateway Foundations and Kong Gateway Operations badges with hands-on work in OIDC, health monitoring, and troubleshooting.",
        "Built and shared projects including YoutubeToSpotifyPlaylist, Kong API Gateway plugins, and Angular dashboard experiments.",
        "Active LinkedIn presence with 3,340 followers and 500+ connections across backend, cloud, and product engineering communities.",
      ],
      recognition: [
        "Kong Gateway Foundations, Kong Inc. (June 2024)",
        "Kong Gateway Operations, Kong Inc. (June 2024)",
        "ElasticSearch, LogStash, Kibana, Cisco (2020)",
        "Participated in Cisco coding contest and MongoDB community activity.",
      ],
      education:
        "Bachelor of Engineering in Information Technology, Birla Institute of Technology, Mesra (June 2015 - May 2019)",
    },
  };

  const searchItems = [
    ["About Naman", "The short story, working style, and personal engineering taste.", "#about"],
    ["Reliable systems", "API gateways, SLOs, cloud migrations, observability, and scaling.", "#topics"],
    ["Experience", "Salesforce, Wayfair, Slice, Cisco, fintech workflows, and platform work.", "#work"],
    ["Projects", "GitHub projects, API gateway plugins, dashboards, and architecture concepts.", "#projects"],
    ["Open source", "Merged upstream fixes in OPA, Istio, gVisor, OSS-Fuzz, and more.", "#open-source"],
    ["Resume", "A structured full resume with summary, public work, experience, skills, and education.", "./resume.html"],
    ["Contact", "Email, LinkedIn, and GitHub.", "#contact"],
  ];

  window.NamanPortfolio = {
    ...(window.NamanPortfolio || {}),
    data: { site, searchItems },
  };
})(window);
