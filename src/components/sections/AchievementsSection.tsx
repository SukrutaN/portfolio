import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Achievements</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Best Civil Project</h3>
                <p className="text-foreground/80 text-sm mb-2">Yantra Hackathon 2025</p>
                <p className="text-foreground/60 text-sm">Awarded for outstanding project in civil engineering category</p>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold mb-2">PRL Internship</h3>
                <p className="text-foreground/80 text-sm mb-2">Physical Research Laboratory</p>
                <p className="text-foreground/60 text-sm">Research internship in spectroscopic data analysis</p>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold mb-2">STEP-2025 Research Presentation</h3>
                <p className="text-foreground/80 text-sm mb-2">Research Symposium</p>
                <p className="text-foreground/60 text-sm">Presented research on Indian private space industry</p>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold mb-2">NSSC 2024 Quiz</h3>
                <p className="text-foreground/80 text-sm mb-2">National Space Science Competition</p>
                <p className="text-foreground/60 text-sm">Participated in national-level space science quiz</p>
              </div>
            </div>
          </Card>
          
          <Card variant="glass" className="p-6 md:col-span-2">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Academic Excellence</h3>
                <p className="text-foreground/80 text-sm mb-2">CGPA: 9.48</p>
                <p className="text-foreground/60 text-sm">Maintained exceptional academic performance throughout engineering program</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}