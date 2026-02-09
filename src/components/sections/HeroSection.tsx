export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4">
      <div className="max-w-4xl mx-auto text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-glow">
          Sukruta Nadkarni
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 mb-8">
          Computer Science Engineering Student
        </p>
        <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
          VIT • Vellore, India
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://linkedin.com/in/sukruta-nadkarni" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/SukrutaN" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            GitHub
          </a>
          <a 
            href="mailto:sukrutnad1@gmail.com" 
            className="text-primary hover:text-primary/80 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}