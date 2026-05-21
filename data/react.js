const TEMPLATE_REACT = {
  name: "React",
  description: "Production checklist for React applications",
  sections: [
    {
      title: "1. Project Foundation",
      color: "zinc",
      items: [
        "Use Vite or Create React App",
        "Use TypeScript",
        "Set up absolute imports",
        "Organize by feature or type",
        "Reusable UI component library",
        "Proper .env separation",
        "ESLint + Prettier configured"
      ]
    },
    {
      title: "2. State Management",
      color: "zinc",
      items: [
        "Choose state solution per scope",
        "Use React context for simple global state",
        "Consider Zustand/Redux for complex state",
        "Server state belongs in React Query/SWR",
        "Avoid prop drilling",
        "Keep URL as source of truth where possible"
      ]
    },
    {
      title: "3. Security Checklist",
      color: "red",
      items: [
        "No secrets in Git",
        "No hardcoded API keys",
        "Validate all form inputs",
        "Sanitize user output",
        "Protect against XSS",
        "Use HTTPS",
        "Add security headers",
        "Audit dependencies",
        "Remove unused packages"
      ]
    },
    {
      title: "4. Performance Checklist",
      color: "emerald",
      items: [
        "Use React.memo sparingly",
        "Use useMemo and useCallback intentionally",
        "Lazy load routes with React.lazy",
        "Optimize images",
        "Code-split heavy libraries",
        "Analyze bundle size",
        "Avoid unnecessary re-renders",
        "Use virtualization for long lists"
      ]
    },
    {
      title: "5. Data Fetching",
      color: "blue",
      items: [
        "Use React Query / SWR for server data",
        "Implement loading states",
        "Implement error states",
        "Cache responses appropriately",
        "Prevent race conditions",
        "Handle request cancellation",
        "Pagination or infinite scroll"
      ]
    },
    {
      title: "6. API Integration",
      color: "orange",
      items: [
        "Consistent API client (axios/fetch wrapper)",
        "Proper status code handling",
        "Request/response type definitions",
        "Authentication headers",
        "Error boundary for API failures",
        "Timeout handling",
        "Retry strategy"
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
        "Proper ARIA labels",
        "Keyboard navigation",
        "Screen reader support",
        "Alt text on images",
        "Visible focus states",
        "Color contrast meets WCAG"
      ]
    },
    {
      title: "9. SEO Checklist",
      color: "cyan",
      items: [
        "Meta tags configured (react-helmet or similar)",
        "OpenGraph tags for social sharing",
        "Canonical URLs",
        "Structured data (JSON-LD)",
        "Fast LCP"
      ]
    },
    {
      title: "10. Deployment Checklist",
      color: "yellow",
      items: [
        "Build passes without errors",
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
        "Review data validation manually",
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
        "Handles large uploads",
        "Graceful error boundaries everywhere"
      ]
    },
    {
      title: "13. Testing Strategy",
      color: "green",
      items: [
        "Unit tests for business logic",
        "Component tests with Testing Library",
        "Integration tests for critical flows",
        "E2E tests for core user journeys",
        "Accessibility tests",
        "Test coverage monitoring",
        "CI pipeline runs tests"
      ]
    }
  ]
};
