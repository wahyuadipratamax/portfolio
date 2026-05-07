export const en = {
    meta: {
      title: "Wahyu Adi Pratama — Business Systems Engineer",
      description:
        "Business Systems Engineer focused on ERP, LMS, and LIMS platforms. Building scalable workflows, backend systems, and operational tooling.",
    },
  
    navigation: {
      name: "Wahyu Adi Pratama",
      role: "Business Systems Engineer",
      company: "PT Metafora Indonesia Teknologi",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      links: [
        { label: "Principles", href: "#principles" },

        { label: "Work", href: "#work" },
        { label: "Impact", href: "#impact" },
        { label: "Contact", href: "#contact" },
      ],
    },
  
    hero: {
      eyebrow: "Business Systems Engineer",
      headline: ["Engineering reliable systems", "for operations at scale."],
      subheadline:
        "Business Systems Engineer focused on ERP, LMS, and LIMS platforms — building scalable workflows, backend systems, and operational tooling at PT Metafora Indonesia Teknologi.",
      cta: { label: "See selected work", href: "#work" },
    },
  
    signalBar: [
      { label: "Currently", value: "PT Metafora Indonesia Teknologi" },
      { label: "Focus", value: "ERP / LMS / LIMS" },
      { label: "Based in", value: "Indonesia" },
      { label: "Open to", value: "Impactful engineering opportunities" },
    ],
  
    principles: {
      index: "01",
      eyebrow: "Operating Principles",
      heading: "How I think about production systems.",
      description:
        "A small set of positions that have held up under real operational weight. They're not rules — they're what the work has taught me.",
      items: [
        {
          title: "On legacy systems.",
          body: "Refactors should preserve every grain of business logic accumulated over years of real-world use. Speed is cheap. Correctness is expensive.",
        },
        {
          title: "On measurement.",
          body: "A system isn't faster because the code is cleaner. It's faster because a specific query, on a specific table, under a specific load, returns in less time.",
        },
        {
          title: "On automation.",
          body: "The goal isn't to remove humans from the loop. It's to remove the tasks that were never worth their time in the first place.",
        },
        {
          title: "On production readiness.",
          body: "Production-ready means the system behaves predictably on the days no one is watching.",
        },
        {
          title: "On legacy code.",
          body: "Legacy isn't a code problem. It's an accumulated-context problem.",
        },
        {
          title: "On reliability.",
          body: "Reliability isn't uptime. It's the quiet confidence that operations teams stop thinking about the system because it stopped surprising them.",
        },
      ],
    },
  
    selectedWork: {
      index: "02",
      eyebrow: "Selected Work",
      heading: "A curated set of systems shipped into production.",
      viewAll: "View all work",
      items: [
        {
          slug: "erp-optimization",
          meta: "ERP · Enterprise · 2024",
          headline:
            "Reducing enterprise ERP import time from 3 minutes to under 10 seconds.",
          summary:
            "Refactored a production import pipeline processing millions of transactional rows while preserving legacy business logic and restoring throughput for 150+ operational users.",
          metric: "3min → <10s",
        },
        {
          slug: "lims-automation",
          meta: "LIMS · Laboratory · 2023–2024",
          headline:
            "Automating laboratory reporting across 150+ parameter templates.",
          summary:
            "Converted spreadsheet-based laboratory calculations into scalable system logic with automated reporting and parameter-driven workflows.",
          metric: "150+",
        },
        {
          slug: "lms-platform",
          meta: "LMS · Production · Ongoing",
          headline:
            "A production LMS with examination, payment, and mentor workflows.",
          summary:
            "Built persistent timed examinations, payment flows, mentor discussions, and automated access provisioning for production learning workflows.",
          metric: "Payments · Exams",
        },
        {
          slug: "environesia",
          meta: "CMS · SEO · Ongoing",
          headline: "Engineering a company platform that earns its traffic.",
          summary:
            "Built a custom CMS and SEO-focused company platform generating measurable inbound leads through organic search visibility.",
          metric: "Page 1",
        },
      ],
    },
  
    impact: {
      index: "03",
      eyebrow: "Impact",
      heading: "Measured in throughput, reliability, and reach.",
      items: [
        {
          value: "3min → <10s",
          label: "ERP import processing time",
          context: "Enterprise · 150+ Users",
        },
        {
          value: "150+",
          label: "Report templates in production",
          context: "LIMS · Custom Parameters",
        },
        {
          value: "Page 1",
          label: "Organic rankings on target keywords",
          context: "SEO · Inbound Pipeline",
        },
        {
          value: "10M+",
          label: "Transactional records processed",
          context: "ERP · Production Scale",
        },
      ],
    },
  
    currently: {
      index: "04",
      eyebrow: "Currently",
      date: "May 2026",
      lastUpdated: "Last updated",
      body: "As of May 2026, I'm working across enterprise ERP, LMS, and LIMS platforms at PT Metafora Indonesia Teknologi — focused on backend optimization and workflow automation for operational teams running these systems daily.",
    },
  
    contact: {
      index: "05",
      eyebrow: "Contact",
      heading: "Open to conversations about complex operational systems.",
      links: [
        {
          label: "Email",
          href: "mailto:wahyuadipratamax@gmail.com",
          value: "wahyuadipratamax@gmail.com",
        },
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/wahyuadipratamax",
          value: "in/wahyuadipratamax",
        },
        {
          label: "GitHub",
          href: "https://github.com/wahyuadipratamax",
          value: "@wahyuadipratamax",
        },
        {
            label: "WhatsApp",
            href: "https://wa.me/6282241850256",
            value: "+62 822 4185 0256",
          }
      ],
    },
  
    footer: {
      name: "Wahyu Adi Pratama",
      role: "Business Systems Engineer",
      stack: "Next.js · TypeScript · Tailwind CSS",
      typeface: "Geist Sans & Geist Mono",
      lastUpdated: "May 2026",
      builtWith: "Built with",
      typesetIn: "Typeset in",
      lastUpdatedLabel: "Last updated",
      backToTop: "Back to top",
    },
  
    locale: {
      switchTo: "Switch language",
      english: "English",
      indonesian: "Indonesian",
    },
  } as const;
  
  export type Dictionary = typeof en;