import { Card } from "@/components/common/Card";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Education</h2>
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h3 className="text-xl font-semibold mb-2">B.Tech in Computer Science</h3>
                <p className="text-foreground/80 mb-2">VIT, Vellore</p>
                <p className="text-sm text-foreground/60">2023 – 2027</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-lg font-semibold text-primary">CGPA: 9.48</p>
              </div>
            </div>
          </Card>
          
          {/* <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h3 className="text-xl font-semibold mb-2">Fravashi Academy</h3>
                <p className="text-foreground/80 mb-2">High School Education</p>
                <p className="text-sm text-foreground/60">Completed 2021</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-lg font-semibold text-primary">95.6%</p>
              </div>
            </div>
          </Card> */}
        </div>
      </div>
    </section>
  );
}