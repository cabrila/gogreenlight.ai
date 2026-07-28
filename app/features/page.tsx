import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Users,
  Share2,
  Shield,
  Layers,
  GitBranch,
  FileCode,
  Workflow,
  Film,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Features | GoGreenlight",
  description:
    "Explore the features of GoGreenlight - clarity over chaos, powerful collaboration, smart organisation, and enterprise-grade security built on the MovieLabs OMC standard.",
};

const coreFeatures = [
  {
    icon: Eye,
    title: "Clarity over Chaos",
    description:
      "Replace fragmented workflows with one clear picture on one clear platform. See everything vividly, communicate precisely, and keep your vision intact.",
  },
  {
    icon: Users,
    title: "Powerful Collaboration",
    description:
      "Bring directors, producers, and casting teams together in a shared space where intent is clear and every decision moves the project forward.",
  },
  {
    icon: Share2,
    title: "Smart Organisation",
    description:
      "Organize talent by projects, roles, and characters. Streamlined and efficient workflows let you focus on the creative decisions that matter.",
  },
  {
    icon: Shield,
    title: "Security, Compliancy & GDPR",
    description:
      "GDPR compliant by design. Enterprise-grade security with EU data hosting. Talent consent management, data retention policies, and audit trails built in.",
  },
];

const platformFeatures = [
  {
    icon: Users,
    title: "Human Talent Curation",
    description:
      "Revolutionary casting system for managing actors, roles, and creative talent at scale.",
  },
  {
    icon: Layers,
    title: "MovieLabs OMC Integration",
    description:
      "Built on industry-standard Open Media Creation infrastructure for seamless studio integration.",
  },
  {
    icon: GitBranch,
    title: "AI-Native Architecture",
    description:
      "Auto-generated documentation that stays 100% synchronized with your actual product capabilities.",
  },
  {
    icon: FileCode,
    title: "skills.md Framework",
    description:
      "Machine-readable skill files that define capabilities, preconditions, and expected outcomes.",
  },
  {
    icon: Workflow,
    title: "Automated Pipelines",
    description:
      "CI/CD integration that regenerates AI knowledge on every GitHub or Figma change.",
  },
  {
    icon: Film,
    title: "Film & TV First",
    description:
      "Starting where humans have historically created and managed entire worlds.",
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 grid-pattern opacity-20" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
            Features
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
            <span className="text-foreground">Everything you need to go</span>{" "}
            <span className="gradient-text">from vision to screen</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            GoGreenlight gives film and television creators one clear platform to
            curate talent, collaborate with intent, and keep their creative
            vision intact from the first idea to the final cut.
          </p>
        </div>
      </section>

      {/* Core features */}
      <section className="relative pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group relative p-8 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform capabilities */}
      <section className="relative pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built on an <span className="gradient-text">AI-native</span>{" "}
              foundation
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We begin with the most complex creative asset of all: human talent.
              By solving casting today, we build the data engine for every
              creative asset tomorrow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative pb-20 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-primary/5 p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-2xl lg:text-3xl font-bold">
                  Ready to see it in action?
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Try the casting platform for free during our beta. No credit
                  card needed — your feedback shapes what we build next.
                </p>
              </div>
              <a
                href="https://app.gogreenlight.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all glow"
              >
                Go to the casting platform
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
