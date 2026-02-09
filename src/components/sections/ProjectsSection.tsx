import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Projects</h2>
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">AI-Powered Traffic Control System</h3>
              <p className="text-sm text-foreground/60 mb-4">February 2025</p>
              <p className="text-foreground/80 mb-4">
                Intelligent traffic management system using AI to optimize traffic flow and reduce congestion.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="glow">AI</Badge>
                <Badge variant="glow">Python</Badge>
                <Badge variant="glow">Machine Learning</Badge>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">Arabella: ChatGraphBot</h3>
              <p className="text-sm text-foreground/60 mb-4">2025</p>
              <p className="text-foreground/80 mb-4">
                Conversational AI bot that integrates with graph databases for intelligent data retrieval and analysis.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="glow">Chatbot</Badge>
                <Badge variant="glow">Graph Database</Badge>
                <Badge variant="glow">NLP</Badge>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">GDoc: GitHub Documentation Generator</h3>
              <p className="text-sm text-foreground/60 mb-4">Ongoing</p>
              <p className="text-foreground/80 mb-4">
                Automated documentation generator that creates comprehensive docs from GitHub repositories and codebases.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="glow">GitHub</Badge>
                <Badge variant="glow">Documentation</Badge>
                <Badge variant="glow">Automation</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}