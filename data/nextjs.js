const TEMPLATE_NEXTJS = {
  name: "Next.js",
  description: "Production checklist for Next.js applications",
  sections: [
    {
      title: "1. Project Foundation",
      color: "zinc",
      items: [
        "Use App Router",
        "Use TypeScript",
        "Use absolute imports (@/components)",
        "Separate components, lib, hooks, db, services, types",
        "No giant page.tsx files",
        "Reusable UI components",
        "Proper .env separation"
      ]
    },
    {
      title: "2. Client vs Server",
      color: "zinc",
      items: [
        "Default to Server Components",
        "Use 'use client' only when needed",
        "No API keys in frontend",
        "No DB access in frontend",
        "Heavy logic stays server-side",
        "Reduce client bundle size"
      ]
    },
    {
      title: "3. Security Checklist",
      color: "red",
      items: [
        "No secrets in Git",
        "No hardcoded API keys",
        "Validate all form inputs",
        "Validate query params",
        "Rate limit APIs",
        "Protect against XSS",
        "Protect against SQL Injection",
        "Use HTTPS",
        "Add security headers",
        "Audit dependencies",
        "Remove unused packages",
        "Lock dependency versions"
      ]
    },
    {
      title: "4. Performance Checklist",
      color: "emerald",
      items: [
        "Use Server Components",
        "Optimize images",
        "Use lazy loading",
        "Use Suspense",
        "Use streaming where useful",
        "Avoid duplicate fetches",
        "Dynamic import heavy libraries",
        "Analyze bundle size",
        "Avoid unnecessary client rendering"
      ]
    },
    {
      title: "5. Database Checklist",
      color: "blue",
      items: [
        "Use migrations",
        "Index important queries",
        "Prevent N+1 queries",
        "Use connection pooling",
        "Validate DB writes",
        "Backup strategy exists"
      ]
    },
    {
      title: "6. API Checklist",
      color: "orange",
      items: [
        "Proper status codes",
        "Error handling",
        "Request validation",
        "Authentication middleware",
        "Logging system",
        "Timeout handling",
        "Retry strategy",
        "Pagination support"
      ]
    },
    {
      title: "7. UX Checklist",
      color: "purple",
      items: [
        "Loading states",
        "Empty states",
        "Error states",
        "Skeleton loaders",
        "Mobile responsive",
        "Keyboard accessible",
        "Dark mode tested",
        "Form validation messages"
      ]
    },
    {
      title: "8. Accessibility",
      color: "pink",
      items: [
        "Semantic HTML",
        "Proper labels",
        "Keyboard navigation",
        "Screen reader support",
        "Alt text exists",
        "Visible focus states"
      ]
    },
    {
      title: "9. SEO Checklist",
      color: "cyan",
      items: [
        "Metadata configured",
        "OpenGraph tags",
        "Sitemap.xml",
        "Robots.txt",
        "Canonical URLs",
        "Structured data",
        "Fast LCP"
      ]
    },
    {
      title: "10. Deployment Checklist",
      color: "yellow",
      items: [
        "Run next build",
        "No TypeScript errors",
        "No ESLint errors",
        "Production env configured",
        "HTTPS enabled",
        "Compression enabled",
        "Caching configured",
        "Analytics configured"
      ]
    },
    {
      title: "11. AI/Vibe Coding Safety",
      color: "rose",
      items: [
        "Review auth logic manually",
        "Review payment logic manually",
        "Review middleware.ts manually",
        "Review upload system manually",
        "Review admin routes manually",
        "Never trust AI-generated security code blindly"
      ]
    },
    {
      title: "12. Production Reality Check",
      color: "indigo",
      items: [
        "Can survive spam users",
        "Can survive malicious input",
        "Works on mobile",
        "Handles slow internet",
        "Handles expired sessions",
        "Handles API downtime",
        "Handles DB downtime",
        "Handles refresh spam",
        "Handles large uploads"
      ]
    },
    {
      title: "13. Payment Integration Checklist",
      color: "green",
      items: [
        "Use PCI-compliant payment processors (Stripe, PayPal, etc.)",
        "Never store raw card data or sensitive payment info",
        "Use payment tokens/methods instead of card numbers",
        "Implement webhook signature verification",
        "Handle webhook retries with idempotency",
        "Test thoroughly with sandbox/test modes",
        "Validate webhook payloads and signatures",
        "Implement proper error handling for payment failures",
        "Ensure logging excludes sensitive payment data",
        "Display clear payment status and receipts to users",
        "Implement refund/cancelation flow",
        "Store API keys in environment variables only",
        "Rate limit payment endpoints to prevent abuse",
        "Protect payment forms against CSRF attacks",
        "Validate payment amounts and currency",
        "Implement proper authorization checks",
        "Use HTTPS for all payment-related endpoints",
        "Monitor for suspicious payment patterns",
        "Keep payment dependencies updated",
        "Review payment logic manually (per AI/Vibe Coding Safety)"
      ]
    }
  ]
};
