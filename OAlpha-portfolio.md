{
  id: 3,
  title: "OAlpha - Business Operations Platform Website",
  category: "Web",
  image: "https://res.cloudinary.com/dnxgjpunr/image/upload/v1788526036/Screenshot_2026-09-04_194540_ohfhcc.png",
  description: "A modern, high-performance web platform built for OAlpha, an enterprise CRM/ERP solutions provider. The project encompasses an engaging, tech-forward public marketing website featuring interactive 3D WebGL visuals, alongside a comprehensive administrative dashboard for real-time content management, theming, and blog authoring.",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "CSS Modules",
    "Framer Motion",
    "Three.js",
    "React Three Fiber",
    "Material UI",
    "Emotion",
    "Tiptap Editor",
    "Tabler Icons",
    "Responsive Web Design",
    "Core Web Vitals Optimization"
  ],
  features: [
    "Tech-forward corporate landing page with interactive hero, module showcase, pricing matrix, workflow process, client testimonials, partner marquee, FAQ accordion, and contact CTA",
    "Interactive 3D WebGL visualization using Three.js & React Three Fiber with GPU optimization, automatic frame loop throttling via IntersectionObserver, and reduced-motion support",
    "Fluid micro-interactions and scroll-triggered animations powered by Framer Motion and GPU-accelerated CSS transforms and opacity transitions",
    "Clean dual-zone UI architecture strictly separating the dark-themed public marketing site (Tailwind CSS, CSS Modules) from the light-themed admin console (Material UI)",
    "Admin visual customizer featuring dynamic color pickers, typography controls, and real-time desktop & mobile iframe preview modes",
    "Modern WYSIWYG rich text editor powered by Tiptap for publishing blog articles with support for media embeds, structured tables, and typography formatting",
    "Responsive, reader-friendly blog UI featuring dynamic category filtering, table of contents with scrollspy, and related article rails",
    "Performance-first frontend engineering utilizing React Server Components, next/dynamic lazy loading for 3D canvas modules, image optimization, and zero layout shift (CLS)"
  ],
  role: "Front-End Developer",
  challenges: "Delivering a visually stunning, dark-themed experience with 3D graphics and complex animations while maintaining stellar performance and 60fps smoothness on lower-end mobile devices. Additionally, integrating two entirely separate design systems (Tailwind CSS for public marketing and Material UI for the admin back-office) within a single Next.js project without style conflicts or bundle bloat.",
  solutions: "Architected modular UI sections with Next.js App Router and React Server Components to keep the client bundle lean. Leveraged next/dynamic to lazily load Three.js canvases, throttled render loops when canvases scroll out of view via IntersectionObserver, and capped device pixel ratio to prevent GPU strain. Strictly segregated design tokens by keeping Tailwind utility classes scoped to public routes and isolating Material UI's ThemeProvider and Emotion caches to administrative routes. Implemented sandboxed iframes for instantaneous, flicker-free desktop and mobile previewing.",
  lessonsLearned: "Gained deep practical expertise in WebGL/3D performance optimization, dual-design-system co-existence in Next.js, and advanced responsive UI engineering. Strengthened skills in designing resilient, accessible component architectures that deliver rich motion and interactivity without sacrificing Core Web Vitals or mobile usability.",
  liveUrl: "https://www.oalpha.vn/"
}
