export type ProjectCategory = "Websites" | "Web & Mobile Apps" | "AI & Data";
export type FilterTab = "All" | ProjectCategory;

export type ProjectRecord = {
  id: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  outcome: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  techStack: string[];
  featured?: boolean;
  pageHref?: string;
  image?: {
    src: string;
    alt: string;
    url: string;
    backdrop?: "light" | "dark";
    cropClassName?: string;
  };
  gallery?: string[];
  architecture?: {
    src: string;
    alt: string;
    label: string;
  };
};

export const projectsData: ProjectRecord[] = [
  {
    id: "finventory",
    title: "Finventory",
    category: "Web & Mobile Apps",
    industry: "Financial Operations & Accounting SaaS",
    outcome:
      "Unified multi-entity financial & inventory operations with real-time balance checks and executive reporting.",
    challenge:
      "Multi-company operators struggled with fragmented spreadsheets, delayed reconciliations, and zero real-time visibility across accounts, vouchers, and cash groups. Finance teams needed a single, role-secured platform capable of enforcing balanced entries while scaling across business entities.",
    approach:
      "We architected a full-stack multi-company financial operations platform featuring a live executive dashboard, automated debit-vs-credit balance validation, group balance visualizations, Day Summary reporting, and fine-grained Feature Flags and User Access controls.",
    deliverables: [
      "Real-time financial overview dashboard with Monthly Debit vs Credit and Group Balances analytics",
      "Multi-company tenant switching with structured voucher entry and automated balance verification",
      "Granular role-based User Access, Feature Flags, and full chart-of-accounts setup",
      "One-click PDF & Excel ledger exports paired with instant global account search",
    ],
    techStack: ["Next.js", "React", "Node.js", "Express.js", "MySQL", "TypeScript"],
    featured: true,
    pageHref: "/projects/finventory",
    image: {
      src: "/projects/Finventory.jpeg",
      alt: "Finventory financial operations dashboard with live KPI cards and analytics charts",
      url: "app.finventory.io/dashboard",
      backdrop: "dark",
      cropClassName: "object-cover object-top",
    },
  },
  {
    id: "aegisstream",
    title: "AegisStream",
    category: "AI & Data",
    industry: "Real-Time Transaction Risk & Fraud Intelligence",
    outcome:
      "Sub-second anomaly detection and ML risk scoring across high-throughput digital asset streams.",
    challenge:
      "Digital asset platforms process continuous, high-velocity transaction volumes around the clock where fraudulent activity—such as account takeover, structuring, mule networks, and anomalous withdrawals—represents a tiny, highly imbalanced fraction of traffic. Legacy batch reviews detect suspicious transfers too late to prevent financial loss.",
    approach:
      "We engineered an end-to-end Databricks Lakehouse and real-time decisioning architecture combining Kafka-compatible Azure Event Hubs ingestion, Medallion Delta Lake tiers (Bronze, Silver, Gold), 55 behavioural and wallet-risk features, and MLflow-governed classification models with online/offline feature parity.",
    deliverables: [
      "Dual-path Databricks Lakehouse separating historical ML training from low-latency Structured Streaming inference",
      "55-feature behavioural risk engineering pipeline governed via Unity Catalog and Delta Lake",
      "Automated risk evaluation engine producing sub-second risk scores, reason codes, and Alert/Block/Review actions",
      "Closed-loop MLflow experiment tracking, drift monitoring, and feedback-driven retraining workflows",
    ],
    techStack: [
      "Databricks",
      "Delta Lake",
      "PySpark",
      "Spark Structured Streaming",
      "Azure Event Hubs",
      "MLflow",
      "XGBoost / Scikit-learn",
      "Unity Catalog",
    ],
    featured: true,
    architecture: {
      src: "/projects/aegisstream-arch.png",
      alt: "AegisStream real-time transaction risk and fraud detection pipeline architecture on Databricks",
      label: "SYSTEM ARCHITECTURE • PRODUCTION PIPELINE",
    },
  },
  {
    id: "toy-planet",
    title: "Toy Planet",
    category: "Websites",
    industry: "Boutique E-Commerce & STEM Retail",
    outcome:
      "Transformed catalog discovery with age-based filtering, Gift Finder UX, and nationwide COD checkout.",
    challenge:
      "Parents shopping online for safe, age-appropriate STEM and educational toys often face cluttered marketplaces with poor filtering and low trust signals. Toy Planet required a vibrant, high-converting boutique storefront that made finding the right gift effortless across mobile and desktop.",
    approach:
      "We designed and built a fast, conversion-focused e-commerce experience featuring Shop-by-Age navigation, an interactive Gift Finder, instant search, and EN71 safety-verified product cards with clear age tags and Cash on Delivery dispatch cues.",
    deliverables: [
      "Custom boutique e-commerce storefront with Shop-by-Age and budget-tier filtering",
      "Interactive Gift Finder flow and instant predictive catalog search",
      "High-trust product cards highlighting parent ratings, safety checks, and 24h dispatch",
      "Streamlined cart, wishlist, and nationwide Cash on Delivery checkout flow",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    featured: true,
    image: {
      src: "/projects/toyplanet.png",
      alt: "Toy Planet boutique STEM and educational toy e-commerce platform",
      url: "toyplanet.pk",
      backdrop: "dark",
      cropClassName: "object-cover object-top",
    },
  },
  {
    id: "velmira",
    title: "Velmira",
    category: "Websites",
    industry: "Contemporary Fashion E-Commerce",
    outcome:
      "Delivered a luxury editorial storefront built for seasonal campaigns and international conversion.",
    challenge:
      "Velmira needed a high-fashion digital storefront that matched the sophistication of its curated apparel collections while supporting global promotional campaigns, rapid collection drops, and frictionless browsing across categories.",
    approach:
      "We crafted a clean, magazine-inspired e-commerce architecture pairing crisp serif typography and full-bleed campaign hero banners with streamlined category navigation across Dresses, Oversized, Accessories, Embroidered, and Jumpsuits.",
    deliverables: [
      "Editorial luxury storefront with campaign announcement bars and seasonal hero modules",
      "Clean multi-category merchandising architecture optimized for visual product discovery",
      "High-resolution lookbook rendering with sub-second page transitions",
      "Responsive mobile shopping experience engineered for international shipping conversions",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe / Checkout API", "Vercel"],
    featured: true,
    image: {
      src: "/projects/Velmira.png",
      alt: "Velmira curated luxury fashion e-commerce storefront",
      url: "velmira.fit",
      backdrop: "light",
      cropClassName: "object-cover object-[50%_46%] scale-[1.24]",
    },
  },
  {
    id: "meridian-lakehouse",
    title: "Meridian Lakehouse",
    category: "AI & Data",
    industry: "Cloud-Native Market Data Platform",
    outcome:
      "Decoupled AWS streaming and batch lakehouse powering sub-minute institutional market analytics.",
    challenge:
      "Institutional market analytics require fusing volatile 24/7 WebSocket tick streams with scheduled macro and sentiment feeds without hitting API rate limits, compute bottlenecks, or data corruption. Loading raw, unvalidated feeds directly into traditional warehouses inflates costs and compromises reporting accuracy.",
    approach:
      "We architected a decoupled AWS Data Lakehouse provisioned via Terraform and orchestrated with Kestra. Apache Kafka buffers live market streams while dltHub manages scheduled REST ingestion into Medallion Amazon S3 tiers, processed by Apache Spark and AWS Glue, modeled in dbt over serverless Amazon Athena external tables, and gated by Bruin data contracts.",
    deliverables: [
      "Decoupled Kafka + dltHub ingestion layer absorbing high-velocity WebSocket and REST market feeds",
      "Medallion Amazon S3 data lake (Raw, Processed, Curated) with Spark Parquet optimization and AWS Glue cataloging",
      "Serverless Amazon Athena external-table lakehouse transformed into analytics-ready marts via dbt",
      "Automated Bruin data-quality contracts, Kestra end-to-end orchestration, and Terraform IaC deployment",
    ],
    techStack: [
      "AWS (S3, Glue, Athena)",
      "Apache Kafka",
      "Apache Spark",
      "dbt",
      "Kestra",
      "dltHub",
      "Bruin",
      "Terraform",
      "Docker",
    ],
    featured: false,
    architecture: {
      src: "/projects/meridian-arch.png",
      alt: "Meridian Lakehouse AWS cloud-native streaming and batch market data architecture",
      label: "SYSTEM ARCHITECTURE • PRODUCTION PIPELINE",
    },
  },
  {
    id: "fs-creation",
    title: "FS Creation",
    category: "Websites",
    industry: "Custom Uniform Manufacturing & Apparel Platform",
    outcome:
      "Digitized institutional uniform ordering with instant school lookup, tailored sizing, and 2-minute doorstep checkout.",
    challenge:
      "Parents and institutional buyers ordering school uniforms, bespoke suiting, and accessories typically faced crowded physical outlets, inconsistent sizing charts, and manual phone orders during peak back-to-school seasons.",
    approach:
      "We engineered a refined, high-trust B2B/B2C apparel commerce platform centered on an instant school-name lookup bar, a guided 3-step ordering flow (Choose School → Pick Items & Sizes → Doorstep Delivery), dedicated Size Guide tooling, and multi-category navigation across School Uniforms, Gents & Ladies Suits, Bags, and Accessories.",
    deliverables: [
      "Institution-first catalog architecture with instant school search and predictive product filtering",
      "Guided 3-step ordering workflow with tailored size-guide integration for zero-guesswork fit",
      "Multi-category retail storefront covering School Uniforms, Gents & Ladies Suits, and Accessories",
      "Cash-on-Delivery checkout, WhatsApp support integration, and seasonal session campaign banners",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    featured: false,
    image: {
      src: "/projects/FS%20creation.jpeg",
      alt: "FS Creation custom school uniform and tailored apparel e-commerce platform",
      url: "fscreations.pk",
      backdrop: "dark",
      cropClassName: "object-cover object-top",
    },
  },
  {
    id: "rmi-surfaces",
    title: "RMI Surfaces",
    category: "Websites",
    industry: "Architectural Surfaces & Materials",
    outcome:
      "Elevated architectural brand authority and streamlined showroom quote & inventory inquiries.",
    challenge:
      "RMI Surfaces needed a refined digital flagship capable of showcasing luxury countertops, architectural slabs, and commercial materials to designers, builders, and homeowners. Their legacy web presence lacked structured product discovery and clear conversion paths for showroom visits and custom quotes.",
    approach:
      "We engineered an editorial, high-contrast web platform anchored by full-bleed architectural photography, a dedicated top utility bar for instant quote requests and stock checks, and clean category navigation across Countertops, Architectural, Commercial, and Materials.",
    deliverables: [
      "Editorial B2B & residential storefront architecture with high-speed image optimization",
      "Dedicated conversion funnels for Request a Quote, Showroom Visits, and Live Stock inquiries",
      "Structured capabilities and material specification pages for architects and contractors",
      "Mobile-first responsive layout engineered for technical SEO and Core Web Vitals",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "SEO Architecture"],
    featured: false,
    pageHref: "/projects/rmi-surfaces",
    image: {
      src: "/projects/rmi%20surfaces.jpg",
      alt: "RMI Surfaces luxury architectural countertops and commercial materials website",
      url: "rmisurfaces.com",
      backdrop: "light",
      cropClassName: "object-cover object-top",
    },
  },
  {
    id: "zayrah",
    title: "Zayrah",
    category: "Websites",
    industry: "Luxury Pret & Couture Retail",
    outcome:
      "Launched a high-converting festive couture storefront elevating brand prestige and mobile sales.",
    challenge:
      "Zayrah's hand-embellished raw silk, micro-velvet, and heirloom zari collections demanded a digital experience that conveyed craftsmanship and luxury without sacrificing load speed or checkout simplicity for domestic and diaspora shoppers.",
    approach:
      "We built a bespoke luxury retail storefront anchored by rich editorial hero storytelling ('The Silk & Velvet Edit'), intuitive navigation across New Arrivals, Luxury Pret, Basics, and Velvet Edit, and frictionless wishlist and bag interactions.",
    deliverables: [
      "Bespoke luxury pret storefront tailored for seasonal and festive capsule launches",
      "Editorial lookbook hero with dual collection and new-arrival conversion pathways",
      "Integrated wishlist, slide-out shopping bag, and nationwide free-delivery thresholds",
      "Performance-tuned responsive UI built for high-traffic festive campaign spikes",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless Commerce"],
    featured: false,
    image: {
      src: "/projects/zyrah%20store.png",
      alt: "Zayrah luxury silk and velvet couture e-commerce storefront",
      url: "zayrahstore.com",
      backdrop: "light",
      cropClassName: "object-cover object-top scale-[1.08] origin-top",
    },
  },
];
