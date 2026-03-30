const milestones = [
  { year: "2022", title: "The Beginning", desc: "RPN was founded in a small house in Bandung, West Java, by a group of passionate developers who believed Indonesia could produce world-class digital products." },
  { year: "2023", title: "First Launch", desc: "Released Realm of Valor, our debut 2D RPG that quickly gained traction across Southeast Asia, surpassing 500K downloads within six months." },
  { year: "2024", title: "Rapid Growth", desc: "Launched MetroForge and Nova Strike, expanded the team to 50+ members, and opened B2B service lines in web development, app development, and cybersecurity. Total game downloads crossed 3 million." },
  { year: "2025", title: "Going Global", desc: "Established our Bandung headquarters and Jakarta branch office. GemQuest became our most downloaded title at 1.8M+. Services expanded to clients in Asia, Europe, and the Americas." },
];

const values = [
  { title: "Craftsmanship", desc: "Every line of code, every pixel, every interaction is deliberate. We don't ship anything we wouldn't use ourselves." },
  { title: "Integrity", desc: "We communicate honestly, deliver on promises, and treat our clients' businesses as our own." },
  { title: "Curiosity", desc: "We stay at the frontier of technology, constantly exploring new tools, frameworks, and creative approaches." },
  { title: "Community", desc: "From our roots in Bandung to our global reach, we believe in lifting others up and contributing to the ecosystem." },
];

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">About RPN</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From a small house in Bandung to offices across Indonesia, we've been building games and software that reach millions worldwide. This is our story.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl font-heading font-bold mb-12">Our Journey</h2>
          <div className="space-y-0">
            {milestones.map((m) => (
              <div key={m.year} className="grid grid-cols-1 md:grid-cols-[120px_1fr] border-t border-border">
                <div className="py-8 md:sticky md:top-20 self-start">
                  <span className="text-3xl font-heading font-bold text-primary">{m.year}</span>
                </div>
                <div className="pb-8 md:py-8 md:pl-8 md:border-l md:border-border">
                  <h3 className="text-xl font-heading font-semibold mb-2">{m.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Culture */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl font-heading font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground mb-12 max-w-xl">The principles that guide everything we build and every relationship we form.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {values.map((v) => (
              <div key={v.title} className="bg-background p-8">
                <h3 className="text-lg font-heading font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section>
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-heading font-bold mb-6">Our Culture</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At RPN, we foster an environment where creativity and technical excellence coexist. Our hybrid work culture blends the energy of our Bandung headquarters with the flexibility remote work provides.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We run weekly game jams, host monthly tech talks, and encourage every team member to dedicate 10% of their time to personal projects. Many of our best product ideas have come from these explorations.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a developer, designer, or strategist, you'll find a place at RPN where your work matters and your growth is supported.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
