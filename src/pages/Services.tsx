import { Link } from "react-router-dom";
import MaterialIcon from "../components/MaterialIcon";

const services = [
  {
    icon: "code",
    title: "Web Development",
    desc: "We build modern, performant web applications using React, TypeScript, and cutting-edge frameworks. From corporate sites to complex SaaS platforms, we deliver solutions that scale.",
    features: [
      "Single Page Applications",
      "Progressive Web Apps",
      "E-commerce Platforms",
      "Custom CMS Solutions",
    ],
    clients:
      "Trusted by 40+ companies across Southeast Asia, Europe, and the Americas.",
  },
  {
    icon: "smartphone",
    title: "App Development",
    desc: "Native and cross-platform mobile applications designed for millions of users. We specialize in high-performance apps with beautiful, intuitive interfaces.",
    features: [
      "iOS & Android Native",
      "Cross-Platform (React Native)",
      "IoT Companion Apps",
      "Enterprise Mobile Solutions",
    ],
    clients: "Apps serving 2M+ active users monthly.",
  },
  {
    icon: "shield",
    title: "Cybersecurity",
    desc: "Comprehensive security services to protect your business. From vulnerability assessments to compliance consulting, we keep your systems and data safe.",
    features: [
      "Penetration Testing",
      "Security Audits",
      "Compliance Consulting",
      "Incident Response",
    ],
    clients: "Securing enterprises across 12+ countries.",
  },
];

const clientTestimonials = [
  {
    name: "Anita Wijaya",
    role: "VP Engineering, FinTech Corp",
    service: "Web Development",
    quote:
      "RPN rebuilt our entire customer portal in 8 weeks. Performance improved 3x and user satisfaction scores jumped 40%.",
  },
  {
    name: "James Park",
    role: "CEO, HealthBridge",
    service: "App Development",
    quote:
      "Our patient management app now serves 500K+ healthcare workers. RPN's team delivered a reliable, HIPAA-compliant solution on time.",
  },
  {
    name: "Ravi Krishnan",
    role: "CISO, BankNet Asia",
    service: "Cybersecurity",
    quote:
      "RPN's penetration testing uncovered 14 critical vulnerabilities before our product launch. Their thoroughness saved us from potential disaster.",
  },
];

export default function Services() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Professional technology services trusted by businesses worldwide.
              We bring the same craft and precision from our game development to
              every B2B engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      {services.map((s, i) => (
        <section key={s.title} className="border-b border-border">
          <div className="container mx-auto px-4 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12">
              <div>
                <MaterialIcon
                  name={s.icon}
                  size={40}
                  className="text-primary mb-4"
                />
                <h2 className="text-2xl lg:text-3xl font-heading font-bold mb-4">
                  {s.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {s.desc}
                </p>
                <p className="text-sm text-primary font-medium">{s.clients}</p>
              </div>
              <div className="border border-border p-8">
                <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-muted-foreground mb-6">
                  What We Offer
                </h3>
                <ul className="space-y-4">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <MaterialIcon
                        name="check"
                        size={18}
                        className="text-primary"
                      />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Testimonials */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h2 className="text-3xl font-heading font-bold mb-12">
            Client Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {clientTestimonials.map((t) => (
              <div key={t.name} className="bg-background p-8">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {t.service}
                </span>
                <p className="text-foreground leading-relaxed my-4 italic">
                  "{t.quote}"
                </p>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Start Your Project
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Tell us about your challenge. We'll respond within 24 hours with a
            clear plan.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Contact Us
            <MaterialIcon name="arrow_forward" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
