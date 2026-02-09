import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Skills</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-semibold mb-4">Languages</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="glow">Java</Badge>
              <Badge variant="glow">Python</Badge>
              <Badge variant="glow">C</Badge>
              <Badge variant="glow">C++</Badge>
              <Badge variant="glow">JavaScript</Badge>
              <Badge variant="glow">SQL</Badge>
              <Badge variant="glow">HTML5</Badge>
              <Badge variant="glow">CSS</Badge>
              <Badge variant="glow">R</Badge>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-semibold mb-4">Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="glow">React</Badge>
              <Badge variant="glow">Node.js</Badge>
              <Badge variant="glow">shadcn</Badge>
              <Badge variant="glow">Flutter</Badge>
              <Badge variant="glow">Flask</Badge>
              <Badge variant="glow">Apache Maven</Badge>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6 md:col-span-2">
            <h3 className="text-xl font-semibold mb-4">Coursework</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="glow">Data Structures & Algorithms</Badge>
              <Badge variant="glow">Object-Oriented Programming</Badge>
              <Badge variant="glow">Machine Learning</Badge>
              <Badge variant="glow">Operating Systems</Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}