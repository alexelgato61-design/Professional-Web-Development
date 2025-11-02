# Copilot Instructions for Cosmic-Themed Landing Page

## Project Overview
This is a modern, immersive Next.js landing page featuring a dark cosmic theme with vibrant gradients, glassmorphism effects, and premium tech-forward design. Built with TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom gradients and glassmorphism
- **Animations**: Framer Motion for smooth interactions
- **Target**: Modern browsers with CSS Grid/Flexbox support

## Design System
### Color Palette
- **Background**: Deep navy/dark purple (#1a1333, #0f0b1f, #1e1537)
- **Primary Gradient**: Pink to orange (#ff1b6b → #ff8c42)
- **Secondary Gradient**: Purple to blue (#6c5ce7 → #00b4d8)
- **Accent**: Bright cyan (#00ffff, #00d4ff)
- **Text**: White (#ffffff) for headings, light gray (#b8b4cf) for body

### Components
- **Cards**: Glassmorphism with backdrop-blur(20px), rounded-2xl, semi-transparent backgrounds
- **Buttons**: Gradient backgrounds, hover lift effects, smooth transitions
- **Typography**: Bold headings (700-900 weight), tight letter spacing, gradient text effects

## File Structure
```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, etc.)
│   └── sections/       # Page sections (Hero, Features, etc.)
├── lib/                # Utility functions and constants
└── styles/             # Global styles and Tailwind config
```

## Key Components to Implement
- **Homepage**: Company overview, value proposition, call-to-action
- **Services**: Detailed service offerings with clear descriptions
- **Portfolio**: Showcase of projects and case studies
- **About/Team**: Company story and team member profiles
- **Contact**: Multiple contact methods and inquiry forms
- **Blog** (optional): Technical articles and company updates

## Performance & SEO Considerations
- Optimize images and assets for web delivery
- Implement proper meta tags and structured data
- Use semantic HTML for better accessibility and SEO
- Minimize bundle sizes and implement code splitting where appropriate
- Ensure fast loading times across all devices

## Content Strategy
- Professional tone that builds trust and credibility
- Clear value propositions for different service areas
- Technical expertise demonstrations without overwhelming non-technical visitors
- Strong calls-to-action throughout the site

## Integration Points
- Contact forms should integrate with email/CRM systems
- Portfolio items should be easily updatable
- Social media integration for company profiles
- Analytics tracking for performance monitoring

---

*Note: This file will be updated as the project structure and specific technologies are determined. Current instructions provide general guidance for a professional coding company website.*