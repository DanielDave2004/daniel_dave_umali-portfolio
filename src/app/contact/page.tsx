import { ContactEmailModalButton } from "@/components/contact-email-modal";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { InnerShell, PageSection } from "@/components/inner-shell";
export const metadata = {
  title: "Contact | Daniel Dave M. Umali",
  description:
    "Contact Daniel Dave Umali for OJT opportunities, software development projects, and collaborations.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <InnerShell
      title="Contact"
      eyebrow="LET'S CONNECT"
      description="Have a project idea, a role to discuss, or a question? Here's how to reach me."
    >
      <PageSection title="Get in Touch" label="CONTACT">
        <p className="inner-body-text">
          {portfolio.availability}. Feel free to get in touch about
          opportunities, collaborations, or technology.
        </p>
        <div className="contact-email-cta">
          <ContactEmailModalButton label="Send a Message" />
        </div>
        <div className="contact-link-list">
          <a href={`mailto:${portfolio.email}`}>
            <Mail size={20} />
            <span>
              <strong>Email</strong>
              <small>{portfolio.email}</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
          <a href={portfolio.github} target="_blank" rel="noreferrer">
            <Github size={20} />
            <span>
              <strong>GitHub</strong>
              <small>Projects and Source Code</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={20} />
            <span>
              <strong>LinkedIn</strong>
              <small>Professional Profile</small>
            </span>
            <ArrowUpRight size={17} />
          </a>
        </div>
        <a
          className="contact-phone"
          href={`tel:${portfolio.phone.replace(/\s/g, "")}`}
        >
          <Phone size={17} />
          {portfolio.phone}
        </a>
        <div className="about-facts">
          <div>
            <MapPin size={18} />
            {portfolio.location}
          </div>
        </div>
      </PageSection>
    </InnerShell>
  );
}
