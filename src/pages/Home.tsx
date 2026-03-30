import { Link } from "react-router-dom";
import MaterialIcon from "../components/MaterialIcon";
import heroBg from "../assets/hero-bg.jpg";
import rpgImg from "../assets/product-rpg.jpg";
import cityImg from "../assets/product-citybuilder.jpg";
import spaceImg from "../assets/product-spaceshooter.jpg";
import puzzleImg from "../assets/product-puzzle.jpg";

const products = [
  {
    name: "Realm of Valor",
    desc: "An epic 2D RPG adventure with deep storytelling, turn-based combat, and a vast fantasy world to explore.",
    img: rpgImg,
    downloads: "1.2M+",
  },
  {
    name: "MetroForge",
    desc: "Build and manage your dream city. Balance economy, infrastructure, and citizen happiness in this deep strategy game.",
    img: cityImg,
    downloads: "1.5M+",
  },
  {
    name: "Nova Strike",
    desc: "Fast-paced space shooter with roguelite progression. Defend the galaxy across procedurally generated missions.",
    img: spaceImg,
    downloads: "1.1M+",
  },
  {
    name: "GemQuest",
    desc: "A colorful puzzle adventure combining match-3 mechanics with RPG elements and an enchanting storyline.",
    img: puzzleImg,
    downloads: "1.8M+",
  },
];

const services = [
  {
    icon: "code",
    title: "Web Development",
    desc: "Modern, performant web applications built with cutting-edge frameworks.",
  },
  {
    icon: "smartphone",
    title: "App Development",
    desc: "Native and cross-platform mobile apps that delight millions of users.",
  },
  {
    icon: "shield",
    title: "Cybersecurity",
    desc: "Enterprise-grade security audits, penetration testing, and compliance consulting.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechVentures",
    quote:
      "RPN delivered our platform ahead of schedule with exceptional quality. Their security expertise gave us complete confidence.",
  },
  {
    name: "Marcus Rivera",
    role: "Founder, GameStack",
    quote:
      "Working with RPN on our mobile app was seamless. They understood our vision from day one and executed flawlessly.",
  },
  {
    name: "Yuki Tanaka",
    role: "Director, AsiaConnect",
    quote:
      "RPN's cybersecurity team identified critical vulnerabilities we'd missed. Professional, thorough, and highly recommended.",
  },
  {
    name: "David Okonkwo",
    role: "PM, NexGen Studios",
    quote:
      "The team's game development expertise is world-class. Realm of Valor exceeded our expectations in every metric.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="RPN Studio workspace"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8 py-32 lg:py-48">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-card mb-6 leading-tight">
              Crafting Digital Worlds That Matter
            </h1>
            <p className="text-lg text-card/80 font-body mb-8 leading-relaxed">
              RPN is an Indonesian game and software company building products
              loved by millions across Southeast Asia and beyond.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Our Services
                <MaterialIcon name="arrow_forward" size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-card/30 text-card px-6 py-3 text-sm font-medium hover:bg-card/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "4", label: "Games Published" },
              { value: "5M+", label: "Total Downloads" },
              { value: "3", label: "Service Lines" },
              { value: "4+", label: "Continents Served" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl lg:text-4xl font-heading font-bold text-primary">
                  {s.value}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">
              Who We Are
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Founded in 2022 from a small house in Bandung, West Java, RPN has
              grown into a leading game and software development company. With
              our headquarters in Bandung and a branch office in Jakarta, we now
              serve clients across Southeast Asia, Europe, and the Americas.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team combines deep technical expertise with creative vision,
              delivering products that have been downloaded over 5 million times
              worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            Our Products
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl">
            Each of our games has been downloaded over 1 million times, loved by
            players across the globe.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {products.map((p) => (
              <div key={p.name} className="bg-background p-8 flex flex-col">
                <div className="aspect-video overflow-hidden mb-6 border border-border">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-xl font-heading font-semibold">
                    {p.name}
                  </h3>
                  <span className="text-primary font-heading font-bold text-sm">
                    {p.downloads} downloads
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl">
            Professional technology services trusted by businesses across Asia,
            Europe, and the Americas.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {services.map((s) => (
              <div key={s.title} className="bg-background p-8">
                <MaterialIcon
                  name={s.icon}
                  size={32}
                  className="text-primary mb-4"
                />
                <h3 className="text-lg font-heading font-semibold mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all services <MaterialIcon name="arrow_forward" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-12">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-background p-8">
                <p className="text-foreground leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            Ready to Build Something Great?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Whether you need a game, a web app, or enterprise security — we're
            here to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Get in Touch
            <MaterialIcon name="arrow_forward" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
