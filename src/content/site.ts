/**
 * All editable site content lives here. Components only read from this file.
 * Anything marked `placeholder: true` is demo content and must be replaced with
 * real company information before launch.
 */

export const company = {
  name: 'EXOPY',
  tagline: 'Built with ideas. Driven by innovation.',
  description:
    'EXOPY creates innovative SaaS products, custom software and digital experiences that help businesses move forward.',
  url: 'https://exopy.example', // placeholder: replace with real domain
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  lines: ['WE BUILD', "WHAT'S"],
  accent: 'NEXT.',
  sub: 'Turning ambitious ideas into powerful digital products.',
  description: company.description,
  primary: { label: 'Explore Our Work', href: '#projects' },
  secondary: { label: "Let's Talk", href: '#contact' },
}

export const about = {
  heading: 'WE ARE',
  accent: 'EXOPY.',
  sub: 'Technology should move ideas forward.',
  // placeholder copy: confirm with the company
  body: [
    'EXOPY is a technology company focused on creating useful, scalable and thoughtfully engineered digital solutions.',
    'We work across product strategy, design and engineering to turn early ideas into software people rely on.',
  ],
  principles: [
    { n: '01', title: 'Think Creatively', text: 'Start from the problem, not the template.' },
    { n: '02', title: 'Build Intelligently', text: 'Clean architecture that is ready to grow.' },
    { n: '03', title: 'Deliver Impact', text: 'Ship products that move real outcomes.' },
  ],
}

export type IconName =
  | 'saas' | 'web' | 'code' | 'design' | 'api' | 'product'
  | 'search' | 'pen' | 'rocket' | 'growth'

export const services: { n: string; icon: IconName; title: string; text: string; points: string[] }[] = [
  { n: '01', icon: 'saas', title: 'SaaS Development', text: 'Scalable software-as-a-service products.',
    points: ['Subscription-based platforms', 'Multi-tenant applications', 'Dashboards and management systems'] },
  { n: '02', icon: 'web', title: 'Web Application Development', text: 'Modern, performant web applications.',
    points: ['Business management platforms', 'Custom web-based systems', 'Interactive applications'] },
  { n: '03', icon: 'code', title: 'Custom Software Development', text: 'Tailored solutions for your business.',
    points: ['Workflow automation', 'System integrations', 'Internal tools'] },
  { n: '04', icon: 'design', title: 'UI/UX & Product Design', text: 'Interfaces people enjoy using.',
    points: ['User research', 'Interface design and prototyping', 'Design systems'] },
  { n: '05', icon: 'api', title: 'API & Backend Development', text: 'Robust, secure backend systems.',
    points: ['API architecture', 'Database design', 'Third-party integrations'] },
  { n: '06', icon: 'product', title: 'Digital Product Development', text: 'From idea to shipped product.',
    points: ['MVP development', 'Product engineering', 'Feature development and optimization'] },
]

export type Product = {
  name: string
  logo?: string
  category: string
  description: string
  screenshots: string[]
  features: string[]
  url?: string
  status: 'Coming Soon' | 'Live'
  placeholder?: boolean
}

export const productsIntro = {
  eyebrow: 'Products',
  heading: 'PRODUCTS BUILT TO',
  accent: 'MAKE A DIFFERENCE.',
  text: 'Our own SaaS products: intuitive dashboards, clear analytics and workflows that stay out of the way.',
}

// placeholder: real product names, descriptions and screenshots not available yet
export const products: Product[] = [
  { name: 'Product Name', category: 'SaaS Platform', status: 'Coming Soon', placeholder: true, screenshots: [],
    description: 'Short description of the first EXOPY product and the problem it solves.',
    features: ['Key feature one', 'Key feature two', 'Key feature three'] },
  { name: 'Product Name', category: 'Business Tool', status: 'Coming Soon', placeholder: true, screenshots: [],
    description: 'Short description of the second EXOPY product and who it is for.',
    features: ['Key feature one', 'Key feature two', 'Key feature three'] },
]

export type Project = {
  name: string
  client: string
  category: 'Web' | 'SaaS' | 'Design' | 'Mobile'
  description: string
  tech: string[]
  image: string
  url?: string
  placeholder?: boolean
}

export const projectsIntro = {
  heading: 'SELECTED',
  accent: 'WORK.',
  text: 'Some ideas deserve to become something extraordinary.',
}

// placeholder: layout demonstration only, not real client work
export const projects: Project[] = [
  { name: 'Project Name', client: 'Client Name', category: 'Web', placeholder: true, image: '/img/projects/project-1.webp',
    description: 'A modern web platform. Replace with a real project summary.', tech: ['React', 'Node.js'] },
  { name: 'Project Name', client: 'Client Name', category: 'SaaS', placeholder: true, image: '/img/projects/project-2.webp',
    description: 'A scalable SaaS solution. Replace with a real project summary.', tech: ['Laravel', 'MySQL'] },
  { name: 'Project Name', client: 'Client Name', category: 'Design', placeholder: true, image: '/img/projects/project-3.webp',
    description: 'A product design system. Replace with a real project summary.', tech: ['Figma'] },
  { name: 'Project Name', client: 'Client Name', category: 'SaaS', placeholder: true, image: '/img/projects/project-4.webp',
    description: 'An analytics dashboard. Replace with a real project summary.', tech: ['Next.js', 'PostgreSQL'] },
  { name: 'Project Name', client: 'Client Name', category: 'Web', placeholder: true, image: '/img/projects/project-5.webp',
    description: 'A business management platform. Replace with a real project summary.', tech: ['PHP', 'CodeIgniter'] },
]

export const process: { n: string; icon: IconName; title: string; text: string }[] = [
  { n: '01', icon: 'search', title: 'Discover', text: 'Understand the idea, requirements and business objectives.' },
  { n: '02', icon: 'pen', title: 'Design', text: 'Create the experience, architecture and product direction.' },
  { n: '03', icon: 'code', title: 'Develop', text: 'Engineer the solution with scalable, maintainable technology.' },
  { n: '04', icon: 'rocket', title: 'Launch', text: 'Deploy, test and deliver the product.' },
  { n: '05', icon: 'growth', title: 'Evolve', text: 'Improve, optimize and grow the product over time.' },
]

export const why = {
  heading: 'WHY BUILD WITH',
  accent: 'EXOPY?',
  principles: [
    { title: 'Product-first thinking', text: 'Every decision starts with the people using it.' },
    { title: 'Scalable engineering', text: 'Foundations that hold up as you grow.' },
    { title: 'Thoughtful experiences', text: 'Interfaces that feel obvious and calm.' },
    { title: 'Modern technology', text: 'Proven, current tools chosen for the job.' },
    { title: 'Collaborative development', text: 'Open communication, shared ownership.' },
    { title: 'Continuous improvement', text: 'Measure, learn, refine after launch.' },
  ],
}

// placeholder: confirm which technologies EXOPY actually uses
export const tech: Record<string, string[]> = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript'],
  Backend: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js'],
  Database: ['MySQL', 'PostgreSQL', 'MongoDB'],
  Infrastructure: ['Cloudflare', 'Docker', 'Git', 'CI/CD'],
  Design: ['Figma', 'Spline', 'GSAP'],
}

export type Testimonial = {
  name: string; position: string; company: string; quote: string; image?: string; placeholder?: boolean
}

// The section renders only when there is at least one non-placeholder testimonial,
// or when showDemoTestimonials is true (then it is labelled as demo content).
export const showDemoTestimonials = false
export const testimonials: Testimonial[] = [
  { name: 'Client Name', position: 'Position', company: 'Company', placeholder: true,
    quote: 'Demo testimonial. Replace with a real quote from a client once approved.' },
  { name: 'Client Name', position: 'Position', company: 'Company', placeholder: true,
    quote: 'Demo testimonial. Replace with a real quote from a client once approved.' },
]

export const faq = [
  { q: 'What does EXOPY do?',
    a: 'EXOPY designs and develops SaaS products, web applications and custom software for businesses.' },
  { q: 'What types of software does EXOPY develop?',
    a: 'SaaS platforms, business web applications, internal tools, APIs and backend systems, and complete digital products.' },
  { q: 'Can EXOPY build custom SaaS products?',
    a: 'Yes. We can take a SaaS idea from discovery and design through development, launch and ongoing improvement.' },
  { q: 'Can EXOPY work on existing projects?',
    a: 'Yes. We can review an existing codebase, then improve, extend or modernise it.' },
  { q: 'How does the development process work?',
    a: 'We follow five stages: Discover, Design, Develop, Launch and Evolve, with regular check-ins at each step.' },
  { q: 'How can I discuss a project with EXOPY?',
    a: 'Use the contact form below to tell us about your idea and we will get back to you.' },
]

export const contact = {
  eyebrow: 'Get in touch',
  heading: 'HAVE AN IDEA?',
  accent: "LET'S BUILD IT.",
  text: "Whether you're starting something new or improving an existing product, we'd love to hear about it.",
  cta: 'Start a Conversation',
  // Set to a form endpoint (Formspree, Cloudflare Worker, etc.) that accepts JSON POST.
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  email: '', // placeholder: e.g. hello@yourdomain.com
  location: '', // placeholder: city, country
  projectTypes: ['SaaS Product', 'Web Application', 'Custom Software', 'UI/UX Design', 'API & Backend', 'Other'],
  budgets: ['Not sure yet', 'Under $5k', '$5k – $15k', '$15k – $50k', '$50k+'],
}

export type Social = { label: string; icon: 'github' | 'x' | 'linkedin' | 'youtube' | 'discord'; href: string }
// placeholder: empty href hides nothing but links to '#'; fill with real profiles
export const socials: Social[] = [
  { label: 'GitHub', icon: 'github', href: '' },
  { label: 'X', icon: 'x', href: '' },
  { label: 'LinkedIn', icon: 'linkedin', href: '' },
  { label: 'YouTube', icon: 'youtube', href: '' },
]

export const legal = [
  { label: 'Privacy Policy', href: '#' }, // placeholder
  { label: 'Terms of Service', href: '#' }, // placeholder
]
