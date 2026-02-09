export default function Footer() {
  return (
    <footer className="py-20 px-4 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-2">Sukruta Nadkarni</h3>
            <p className="text-foreground/60 text-sm">
              Computer Science Engineering • VIT
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://linkedin.com/in/sukruta-nadkarni"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/SukrutaN"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a 
              href="mailto:sukrutnad1@gmail.com"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              Email
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-foreground/40 text-sm">
            © 2026 Sukruta Nadkarni. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}