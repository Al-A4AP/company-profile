import { useEffect, useState } from "react";
import { fetchTeamMembers } from "../services/api";

interface TeamMember {
  name: { first: string; last: string };
  email: string;
  picture: { large: string; medium: string };
  location: { city: string; country: string };
  login: { uuid: string };
}

const roles = [
  "Lead Game Designer",
  "Senior Frontend Engineer",
  "Backend Architect",
  "UI/UX Designer",
  "Mobile Developer",
  "DevOps Engineer",
  "Security Analyst",
  "Product Manager",
  "QA Lead",
  "Game Artist",
  "Community Manager",
  "Data Engineer",
];

const bios = [
  "Passionate about creating immersive gameplay experiences. 8+ years in game design with a focus on narrative-driven mechanics.",
  "React & TypeScript specialist building performant web applications. Advocate for clean architecture and developer experience.",
  "Designs scalable distributed systems. Former infrastructure lead at a major cloud provider.",
  "Creates intuitive interfaces backed by research. Believes great design is invisible.",
  "Cross-platform mobile expert with apps serving millions. Kotlin and Swift enthusiast.",
  "Automates everything. Kubernetes, CI/CD, and infrastructure-as-code advocate.",
  "Certified ethical hacker with experience in enterprise security audits across 15+ countries.",
  "Bridges technical teams and business goals. Shipped 20+ products from concept to market.",
  "Ensures quality at every stage. Pioneered automated testing frameworks used across all RPN products.",
  "Brings worlds to life through pixel art and illustration. Lead artist on Realm of Valor.",
  "Connects RPN with players and clients worldwide. Manages communities of 500K+ members.",
  "Turns raw data into actionable insights. ML enthusiast driving data-informed product decisions.",
];

export default function Teams() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedMember, setSelectedMember] = useState<{
    member: TeamMember;
    index: number;
  } | null>(null);

  useEffect(() => {
    fetchTeamMembers(12)
      .then(setMembers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Our Team
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The talented people behind RPN's products and services. Hover over
              a portrait to learn more.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 lg:px-8 py-20">
          {loading ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-border">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-secondary aspect-square animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
              {/* Grid */}
              <div className="grid grid-cols-3 md:grid-cols-4 gap-px bg-border">
                {members.map((m, i) => {
                  const isHovered = hoveredId === m.login.uuid;
                  return (
                    <div
                      key={m.login.uuid}
                      className="relative bg-background aspect-square overflow-hidden cursor-pointer"
                      onMouseEnter={() => {
                        setHoveredId(m.login.uuid);
                        setSelectedMember({ member: m, index: i });
                      }}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => setSelectedMember({ member: m, index: i })}
                    >
                      <img
                        src={m.picture.large}
                        alt={`${m.name.first} ${m.name.last}`}
                        className={`w-full h-full object-cover transition-all duration-500 ${isHovered ? "" : "grayscale"}`}
                        loading="lazy"
                      />
                      <div
                        className={`absolute bottom-0 left-0 right-0 p-3 bg-foreground/70 transition-opacity duration-300 ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <p className="text-xs font-semibold text-card">
                          {m.name.first} {m.name.last}
                        </p>
                        <p className="text-[10px] text-card/70">
                          {roles[i % roles.length]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bio sidebar */}
              <div className="hidden lg:block border-l border-border pl-8">
                {selectedMember ? (
                  <div className="sticky top-24">
                    <img
                      src={selectedMember.member.picture.large}
                      alt={`${selectedMember.member.name.first} ${selectedMember.member.name.last}`}
                      className="w-full aspect-square object-cover mb-6"
                    />
                    <h3 className="text-xl font-heading font-bold">
                      {selectedMember.member.name.first}{" "}
                      {selectedMember.member.name.last}
                    </h3>
                    <p className="text-sm text-primary font-medium mt-1">
                      {roles[selectedMember.index % roles.length]}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedMember.member.location.city},{" "}
                      {selectedMember.member.location.country}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                      {bios[selectedMember.index % bios.length]}
                    </p>
                  </div>
                ) : (
                  <div className="sticky top-24 text-muted-foreground text-sm">
                    <p>Hover over a team member to see their profile.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
