import { Card } from "@/components/common/Card";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Leadership</h2>
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Chairperson</h3>
                <p className="text-foreground/80 mb-2">SEDS-VIT</p>
                <p className="text-sm text-foreground/60">Jan 2026 – Present</p>
              </div>
            </div>
            <p className="text-foreground/80">
              Lead the university’s SEDS chapter, organizing technical workshops, speaker sessions, and space-focused initiatives. Drive collaborations with professionals and student teams while mentoring members to promote space education and innovation.
            </p>
          </Card>
          
          <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Chapter Affairs & Expansion Manager</h3>
                <p className="text-foreground/80 mb-2">SEDS-India</p>
                <p className="text-sm text-foreground/60">Jan 2025 – Present</p>
              </div>
            </div>
            <p className="text-foreground/80">
              Oversee chapter development and expansion across India, coordinating with regional teams to strengthen collaboration, streamline operations, and support national-level initiatives in space education and outreach.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}