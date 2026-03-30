import { CVData } from "./types";

export const CV_DATA: CVData = {
  name: "Somiya Verma",
  title: "Senior Software Engineer",
  location: "Leonberg, Germany",
  email: "verma.somiya.de@gmail.com",
  links: {
    linkedin: "https://linkedin.com/in/somiya-verma-13a4a192",
    github: "https://github.com/somiyangp",
  },
  summary: "I specialize in building mission-critical systems where reliability is the only option. Over the last five years at Bank of America, I’ve owned the full lifecycle of six Tier-0 microservices that 200,000+ employees depend on daily. For me, high-stakes engineering means taking complete ownership—from architecting for 99.9% availability to the rare 2 AM incident response. I’m passionate about creating resilient, secure, and high-performance platforms that turn complex infrastructure into a seamless experience for the end user.",
  experience: [
    {
      role: "Senior Software Engineer — Java Microservices & Platform Engineering",
      company: "Bank of America",
      location: "Gurugram, India (remote: India · UK · US/EMEA)",
      period: "Apr 2021 – Dec 2025",
      highlights: [
        "Architected 6 Tier-0 Spring Boot microservices with custom auto-configuration, serving 200,000+ employees at 99.9% SLA.",
        "Appointed sole Subject Matter Expert for the enterprise authentication platform (2023–2025).",
        "Hardened the authentication layer using Spring Security with JWT, OAuth2, and ForgeRock AM.",
        "Designed 3 shared microservices consumed across 12+ applications (auth, secrets, audit).",
        "Implemented Resilience4j circuit breakers, rate limiters, and bulkheads across all services.",
        "Eliminated synchronous bottlenecks using CompletableFuture and @Async, cutting response time by 25%.",
        "Built an Apache Kafka event backbone for real-time auth telemetry and IAM provisioning.",
        "Reduced MTTD by 35% by publishing Actuator health and metric events to Kafka.",
        "Automated IAM provisioning pipeline using Spring Batch, cutting time from days to hours.",
        "Engineered a secrets management microservice backed by HashiCorp Vault with dynamic injection."
      ]
    }
  ],
  projects: [
    {
      title: "Enterprise Authentication Microservices Platform",
      tech: ["Spring Boot", "Spring Security", "Kafka", "OpenShift", "ForgeRock AM", "Resilience4j", "Helm", "Terraform"],
      period: "2021 – 2025",
      description: "Most people reuse passwords across multiple sites, which is a nightmare for enterprise security. I designed this platform to stop corporate credentials from leaking into the wild. It works by intercepting login requests through a browser extension and analyzing them in real-time. We used machine learning to classify websites as 'business' or 'personal' and compared that against the type of credentials being entered. If there's a mismatch—like using a work email and password on a personal site—the system steps in with mitigating actions before the data is even sent, effectively neutralizing the risk of credential theft.",
      result: "Deployed in production as a Tier-0 service, 99.9% SLA, 25% faster logins, 3 portals retired."
    },
    {
      title: "Centralised Test Platform (CTP)",
      tech: ["Spring Boot", "Kafka", "Spring Batch", "Python (scikit-learn)", "OpenShift", "Ansible"],
      period: "2023 – 2024",
      description: "Testing at scale across dozens of squads is usually a fragmented mess. I built this centralized platform to consume QA event streams from over 10 different teams and turn them into actionable insights. By integrating scikit-learn for parallel squad predictions, we were able to identify bottlenecks before they became incidents. It's now a production-standard tool across the organization, helping us catch issues 35% faster than before.",
      result: "Deployed in production with 35% MTTD reduction, adopted as org-wide standard."
    },
    {
      title: "Secrets Management Service",
      tech: ["Java", "Spring Cloud Vault", "HashiCorp Vault", "HSM", "Kafka", "ISO 27001"],
      period: "2024 – 2025",
      description: "Manually managing credentials for thousands of service accounts is a security disaster waiting to happen. I built this centralized service to automate the entire lifecycle of vaulting and rotating different types of service accounts across the enterprise. Using HashiCorp Vault for dynamic injection and a high-performance, thread-safe cache with ReentrantReadWriteLocks, we ensured that applications could fetch secrets with zero latency while maintaining strict ISO 27001 compliance. It effectively turned a manual, risky process into a seamless, 'set-and-forget' security layer.",
      result: "Deployed in production with zero security incidents, ISO 27001 compliant."
    },
    {
      title: "Native Systems Security Services",
      tech: ["C", "C++", "OpenSSL", "Bazel"],
      period: "2023 – 2025",
      description: "When security decisions need to happen in less than a millisecond, Java isn't always the right tool. I built high-performance native components in C++ to handle the heavy lifting for our RBAC Policy Engine and PKI Certificate Agent. By leveraging OpenSSL at the system level, we achieved ultra-low latency for critical security checks, ensuring that our infrastructure remained both airtight and incredibly fast, even under massive load.",
      result: "Running in production since 2023, zero security incidents."
    }
  ],
  skills: [
    {
      category: "Core",
      skills: ["Java 8/11/17", "Spring Boot", "Spring Security", "Spring Batch", "Hibernate/JPA", "REST", "JWT"]
    },
    {
      category: "Resilience",
      skills: ["Resilience4j", "@CircuitBreaker", "@RateLimiter", "@Bulkhead", "Sliding-window thresholds"]
    },
    {
      category: "Async & Streaming",
      skills: ["CompletableFuture", "@Async", "Apache Kafka", "KafkaTemplate", "Avro serialisation"]
    },
    {
      category: "Cloud & DevOps",
      skills: ["OpenShift", "Kubernetes", "Docker", "Helm", "Terraform", "Ansible", "Jenkins", "Azure", "GCP"]
    },
    {
      category: "Security",
      skills: ["OAuth2", "OIDC", "SAML2", "Zero Trust", "RBAC", "PKI", "AES-256", "RSA-2048", "HSM", "HashiCorp Vault"]
    }
  ],
  education: [
    {
      degree: "Post Graduate Diploma in Advanced Computing",
      institution: "CDAC, Pune, India",
      year: "2021"
    },
    {
      degree: "B.Tech — Computer Science & Engineering",
      institution: "Lovely Professional University",
      year: "2019",
      details: "Capstone: E-FIR — Spring Boot + OAuth2 + RBAC deployed for the Indian Police Department."
    },
    {
      degree: "42 Heilbronn — Piscine Bootcamp (C, Unix, Algorithms)",
      institution: "42 Heilbronn",
      year: "2026",
      details: "Passed full evaluation; offer of admission received."
    }
  ],
  certifications: [
    { name: "Confluent Certified: Data Streaming Engineer — Apache Flink", year: "2026" },
    { name: "Confluent Certified: Data Streaming Engineer Foundations", validity: "Mar 2028" },
    { name: "Microsoft Certified: Azure Fundamentals (AZ-900)" },
    { name: "Google: Containerised Applications on GCP" },
    { name: "Databricks: Generative AI Fundamentals" },
    { name: "SkillSoft: Using OpenAI APIs" }
  ]
};
