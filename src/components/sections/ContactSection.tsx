import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Contact</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-foreground/60 mb-1">Email</p>
                <a 
                  href="mailto:sukrutnad1@gmail.com" 
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  sukrutnad1@gmail.com
                </a>
              </div>
              <div>
                <p className="text-sm text-foreground/60 mb-1">Location</p>
                <p className="text-foreground/80">Vellore, India</p>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-semibold mb-4">Connect</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-foreground/60 mb-1">LinkedIn</p>
                <a 
                  href="https://linkedin.com/in/sukruta-nadkarni"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  linkedin.com/in/sukruta-nadkarni
                </a>
              </div>
              <div>
                <p className="text-sm text-foreground/60 mb-1">GitHub</p>
                <a 
                  href="https://github.com/SukrutaN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  github.com/SukrutaN
                </a>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-foreground/80 mb-4">
            Feel free to reach out for collaborations, research opportunities, or just to connect!
          </p>
          {/* TODO: Add resume file and update download functionality */}
          <Button variant="glow" disabled>
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  );
}