import { useState, type FormEvent } from "react";
import MaterialIcon from "../components/MaterialIcon";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    // In production, this would send to an API
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a project in mind or want to learn more? We'd love to hear
              from you.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="border border-primary/30 bg-primary/5 p-8">
                  <MaterialIcon
                    name="check_circle"
                    size={32}
                    className="text-primary mb-4"
                  />
                  <h2 className="text-xl font-heading font-bold mb-2">
                    Message Sent
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 text-sm text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={100}
                      required
                      className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={255}
                      required
                      className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      maxLength={1000}
                      required
                      className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors resize-y"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Send Message
                    <MaterialIcon name="send" size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Email
                </h3>
                <a
                  href="mailto:hello@rpn.dev"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  hello@rpn.dev
                </a>
              </div>
              <div>
                <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Headquarters
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  RPN Headquarters
                  <br />
                  Bandung, West Java
                  <br />
                  Indonesia
                </p>
              </div>
              <div>
                <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Branch Office
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  RPN Jakarta
                  <br />
                  Jakarta, Indonesia
                </p>
              </div>
              <div>
                <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Working Hours
                </h3>
                <p className="text-sm text-foreground">
                  Monday — Friday, 9:00 AM — 6:00 PM WIB
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
