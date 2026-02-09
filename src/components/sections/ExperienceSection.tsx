import { Card } from "@/components/common/Card";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Experience</h2>
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Research Intern</h3>
                <p className="text-foreground/80 mb-2">Physical Research Laboratory (PRL)</p>
                <p className="text-sm text-foreground/60">Ahmedabad • May 2025 – Aug 2025</p>
              </div>
            </div>
            <ul className="space-y-2 text-foreground/80">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Built Python GUI for spectroscopic data analysis
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Created cross-platform executable for broader accessibility
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Automated data preprocessing workflows
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}