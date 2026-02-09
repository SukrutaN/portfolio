# Sukruta Nadkarni - AI & Space Research Portfolio

A modern, space-inspired portfolio website built with Next.js, featuring interactive constellations, smooth animations, and a professional NASA/SpaceX aesthetic.

## 🚀 Features

- **Interactive Constellation Background**: Canvas-based starfield with mouse parallax and dynamic connections
- **Space-Inspired Design**: Dark theme with cyan accents and glassmorphism effects
- **Responsive & Accessible**: Mobile-first design with full accessibility support
- **Smooth Animations**: Framer Motion-powered micro-interactions and scroll animations
- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS, shadcn/ui
- **Terminal Interface**: Interactive terminal-style contact section
- **Optimized Performance**: Lighthouse 90+ score with lazy loading and bundle optimization

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom space theme
- **UI Components**: shadcn/ui component library
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Background**: Custom Canvas constellation system
- **Build Tool**: Turbopack

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sukruta-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Customization

### Personal Information

Update the following files with your personal information:

- **Contact Information**: `src/components/sections/ContactSection.tsx`
- **Social Links**: `src/components/sections/Footer.tsx`
- **Profile Details**: `src/components/sections/HeroSection.tsx`

### Project Information

Update project details in `src/components/sections/ProjectsSection.tsx`:

```typescript
const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Brief description",
    fullDescription: "Detailed description",
    technologies: ["React", "TypeScript", "Next.js"],
    githubUrl: "https://github.com/yourusername/project",
    demoUrl: "https://project-demo.com"
  }
];
```

### Education & Experience

Modify these components to match your background:
- `src/components/sections/EducationSection.tsx`
- `src/components/sections/ExperienceSection.tsx`
- `src/components/sections/LeadershipSection.tsx`

### Skills

Update your skills in `src/components/sections/SkillsSection.tsx`:

```typescript
const skillsData = {
  "Languages": ["Python", "JavaScript", "TypeScript"],
  "Frameworks": ["React", "Next.js", "Node.js"],
  // Add more categories...
};
```

### Color Theme

Customize the space theme in `src/app/globals.css`:

```css
.dark {
  --primary: #00d4ff;      /* Cyan accent */
  --background: #0a0a0f;   /* Deep space */
  --card: rgba(26, 26, 46, 0.6); /* Glass effect */
  /* Customize more variables... */
}
```

## 🚀 Build & Deployment

### Build for Production

```bash
npm run build
```

### Deployment Options

#### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

```bash
npm install -g vercel
vercel --prod
```

#### Netlify

```bash
npm run build
# Deploy the 'out' folder to Netlify
```

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Static Export

For static hosting (GitHub Pages, S3, etc.):

```bash
# In next.config.ts:
output: 'export'

# Then:
npm run build
```

## 📁 Project Structure

```
sukruta-portfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css        # Global styles and CSS variables
│   │   ├── layout.tsx         # Root layout with theme provider
│   │   └── page.tsx           # Main portfolio page
│   ├── components/
│   │   ├── common/            # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Badge.tsx
│   │   ├── sections/          # Portfolio sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   └── ... (other sections)
│   │   ├── effects/           # Canvas and animations
│   │   │   └── ConstellationBackground.tsx
│   │   └── ui/               # shadcn/ui components
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Design System

### Colors

- **Primary**: `#00d4ff` (Cyan)
- **Background**: `#0a0a0f` → `#1a1a2e` (Space gradient)
- **Foreground**: `#e2e8f0` (Light gray-blue)
- **Accent**: Glass morphism with backdrop blur

### Typography

- **Primary Font**: Inter (body text)
- **Secondary Font**: Space Grotesk (headings)
- **Code Font**: Geist Mono (terminal)

### Animations

- **Page Transitions**: Framer Motion variants
- **Scroll Animations**: Intersection Observer triggers
- **Hover Effects**: CSS transitions with glow effects
- **Background**: 60fps Canvas animations

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific settings:

```bash
# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact form (if using external service)
CONTACT_API_URL=https://api.example.com/contact
```

### Next.js Configuration

Key settings in `next.config.ts`:

```typescript
const nextConfig = {
  experimental: {
    turbopack: true,  // Enable Turbopack for faster builds
  },
  images: {
    domains: ['yourdomain.com'], // For external images
  },
};
```

## 📱 Responsive Design

- **Mobile**: 320px - 768px (single column, touch-friendly)
- **Tablet**: 768px - 1024px (adjusted layouts)
- **Desktop**: 1024px+ (full multi-column layout)

## ♿ Accessibility

- **Keyboard Navigation**: All interactive elements keyboard accessible
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant (4.5:1 ratio)
- **Focus Management**: Visible focus indicators

## ⚡ Performance Optimization

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with App Router
- **Lazy Loading**: Intersection Observer for offscreen content
- **Canvas Performance**: RequestAnimationFrame with throttling
- **Bundle Analysis**: Included build analyzer

### Performance Metrics

Target scores:
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 90+
- **SEO**: 95+

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**: Check TypeScript types in component interfaces
2. **Canvas Performance**: Reduce star count on lower-end devices
3. **Animation Jank**: Ensure all animations use `will-change` appropriately
4. **Memory Leaks**: Proper cleanup in useEffect hooks

### Debug Mode

Enable debug mode for constellation background:

```typescript
// In ConstellationBackground.tsx
const DEBUG = process.env.NODE_ENV === 'development';
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** - The React framework for production
- **Framer Motion** - Production-ready motion library
- **shadcn/ui** - Beautifully designed components
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide** - Beautiful & consistent icon toolkit

---

**Built with passion for space exploration and artificial intelligence 🚀**