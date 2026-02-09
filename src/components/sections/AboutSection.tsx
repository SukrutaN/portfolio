export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">About</h2>
        <div className="text-center space-y-6">
          <p className="text-lg text-foreground/80">
            I’m a third-year Computer Science Engineering student at VIT passionate about building full-stack and AI-driven projects with real-world impact. 
          </p>
          <p className="text-lg text-foreground/80">
            I enjoy working on scalable systems, space-tech software, and open-source collaborations. Constantly learning and over-optimizing to build efficient, high-quality solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm">Backend</span>
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm">Java</span>
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm">Leadership</span>
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm">Space Tech</span>
          </div>
        </div>
      </div>
    </section>
  );
}