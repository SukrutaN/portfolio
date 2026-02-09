import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export default function PublicationsSection() {
  return (
    <section id="publications" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Publications</h2>
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">"Demarcation of Indian Private Space Industry"</h3>
              <p className="text-sm text-foreground/60 mb-4">STEP-2025 Research Symposium</p>
              <p className="text-foreground/80 mb-4">
                Research paper analyzing the landscape and boundaries of India's private space sector,
                presented at the STEP-2025 research symposium.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="glow">Research</Badge>
                <Badge variant="glow">Space Industry</Badge>
                <Badge variant="glow">STEP-2025</Badge>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">"Cosmic Lottery"</h3>
              <p className="text-sm text-foreground/60 mb-4">Medium Publication</p>
              <p className="text-foreground/80 mb-4">
                Article exploring the probabilistic nature of cosmic events and their implications
                for space exploration and discovery.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="glow">Space Science</Badge>
                <Badge variant="glow">Popular Science</Badge>
                <Badge variant="glow">Medium</Badge>
              </div>
              <div className="mt-4">
                <a 
                  href="https://sedsvit.medium.com/cosmic-lottery-4d58338efee4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors text-sm"
                >
                  Read on Medium →
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}