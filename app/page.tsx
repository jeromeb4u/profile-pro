"use client";

import {
  Youtube,
  Twitter,
  Instagram,
  Zap,
  Layers,
  Palette,
  BarChart3,
  Magnet,
  Star,
  Check,
  ArrowRight,
  Play,
  Heart,
  MessageCircle,
  Users,
  TrendingUp,
  Link2,
  Sparkles,
} from "lucide-react";

// NavBar
function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-[var(--color-text)]">
          Profile<span className="text-[var(--color-primary)]">Pro</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-[var(--color-muted)]">
          <a href="#features" className="hover:text-[var(--color-text)] transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-[var(--color-text)] transition-colors">
            Templates
          </a>
          <a href="#pricing" className="hover:text-[var(--color-text)] transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-[var(--color-text)] transition-colors">
            Login
          </a>
        </div>
        <a
          href="#pricing"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
        >
          Create Free
        </a>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-[var(--color-secondary)]" />
          <span className="text-sm text-[var(--color-muted)]">
            Now with AI-powered content curation
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Your link in bio.
          <br />
          <span className="text-[var(--color-primary)]">Finally alive.</span>
        </h1>
        <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto mb-10">
          Linktree is static — it doesn't know you just posted a new YouTube video.
          ProfilePro auto-displays your latest content from every platform in real time.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#pricing"
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-medium px-8 py-3 rounded-md flex items-center gap-2 transition-colors"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <button className="text-[var(--color-muted)] hover:text-[var(--color-text)] font-medium px-4 py-3 flex items-center gap-2 transition-colors">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
}

// Profile Preview Section
function ProfilePreviewSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your page, always fresh</h2>
          <p className="text-[var(--color-muted)]">
            One link that updates itself — no manual work needed
          </p>
        </div>

        {/* Mock Profile Page */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8 max-w-md mx-auto">
          {/* Profile Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full w-16 h-16 flex items-center justify-center text-white font-bold text-xl">
              MK
            </div>
            <div>
              <h3 className="font-semibold text-lg">Maya Khan</h3>
              <p className="text-[var(--color-muted)] text-sm">Content Creator</p>
            </div>
          </div>
          <p className="text-[var(--color-muted)] text-sm mb-6">
            Gaming • Tech Reviews • Vlogs | Stream every week
          </p>

          {/* Content Cards */}
          <div className="space-y-4">
            {/* YouTube Card */}
            <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-primary)]/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="bg-red-500/10 p-2 rounded-lg">
                  <Youtube className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--color-muted)] mb-1">Latest Video</p>
                  <p className="font-medium text-sm truncate">
                    "I tested the RTX 5090 for 30 days — here's the truth"
                  </p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">2 hours ago</p>
                </div>
              </div>
            </div>

            {/* Twitter Card */}
            <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-secondary)]/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="bg-sky-500/10 p-2 rounded-lg">
                  <Twitter className="w-5 h-5 text-sky-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--color-muted)] mb-1">Trending Tweet</p>
                  <p className="font-medium text-sm">
                    "Gaming setup reveal incoming... 3 monitors, zero regrets.
                    <span className="text-[var(--color-secondary)]">#SetupGoals</span>"
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-[var(--color-muted)]">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" /> 2.4K
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" /> 189
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-primary)]/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="bg-pink-500/10 p-2 rounded-lg">
                  <Instagram className="w-5 h-5 text-pink-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--color-muted)] mb-1">Latest Post</p>
                  <p className="font-medium text-sm">
                    "Behind the scenes of my streaming setup — full tour coming Friday!"
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex -space-x-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-500"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[var(--color-muted)]">847 likes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Grid
function FeaturesSection() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Auto-Updating Content",
      description:
        "Your latest YouTube video, tweet, and Instagram post appear automatically. No manual updates ever.",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Multi-Platform Aggregation",
      description:
        "Connect YouTube, Twitter, Instagram, TikTok, and more. All your content in one link.",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Custom Bio & Theme",
      description:
        "Write your bio, pick your colors, and design a page that matches your brand perfectly.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics Dashboard",
      description:
        "Track clicks, views, and engagement. Know exactly what's working and what's not.",
    },
    {
      icon: <Magnet className="w-6 h-6" />,
      title: "Lead Magnet Integration",
      description:
        "Add email signup forms, downloadable content, and other lead magnets to grow your audience.",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Priority Links",
      description:
        "Pin your most important links to the top. Highlight announcements, releases, and campaigns.",
    },
  ];

  return (
    <section id="features" className="py-20 px-6 bg-[var(--color-surface)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything you need</h2>
          <p className="text-[var(--color-muted)]">
            Built for creators who want their link-in-bio to actually work for them
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-6 hover:border-[var(--color-primary)]/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[var(--color-primary)]/10 rounded-lg flex items-center justify-center text-[var(--color-primary)] mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-[var(--color-muted)] text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Connect Accounts",
      description: "Link your YouTube, Twitter, Instagram, and more in seconds.",
    },
    {
      number: "02",
      title: "AI Curates",
      description:
        "Our AI picks the best content from each platform automatically.",
    },
    {
      number: "03",
      title: "Your Page Updates",
      description:
        "Your profile page refreshes with fresh content — no manual work.",
    },
    {
      number: "04",
      title: "Share Everywhere",
      description:
        "Add your ProfilePro link to Bio, bios, bios everywhere.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">How it works</h2>
          <p className="text-[var(--color-muted)]">
            Up and running in under 5 minutes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[var(--color-primary)]/10 rounded-full text-[var(--color-primary)] font-bold text-xl mb-4">
                {step.number}
              </div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-[var(--color-muted)] text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stats Bar
function StatsBarSection() {
  const stats = [
    { value: "50K+", label: "Creators" },
    { value: "2.5M", label: "Links Clicked" },
    { value: "99.9%", label: "Uptime" },
  ];

  return (
    <section className="py-16 px-6 border-y border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-4xl font-bold text-[var(--color-primary)] mb-2">
                {stat.value}
              </div>
              <div className="text-[var(--color-muted)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Alex Rivera",
      handle: "@alexrivera",
      role: "Tech YouTuber",
      avatar: "AR",
      quote:
        "ProfilePro doubled my link clicks in a month. The auto-updating content keeps my bio fresh without any work.",
      followers: "180K",
      engagement: "4.2%",
    },
    {
      name: "Sarah Chen",
      handle: "@sarahchen",
      role: "Lifestyle Creator",
      avatar: "SC",
      quote:
        "I used to manually update my Linktree every time I posted. Now it just happens. Game changer.",
      followers: "95K",
      engagement: "5.8%",
    },
    {
      name: "Jordan Lee",
      handle: "@jordanlee",
      role: "Gaming Streamer",
      avatar: "JL",
      quote:
        "My viewers love that they can always see my latest video right in my bio. More views, more growth.",
      followers: "320K",
      engagement: "3.9%",
    },
  ];

  return (
    <section className="py-20 px-6 bg-[var(--color-surface)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Loved by creators</h2>
          <p className="text-[var(--color-muted)]">
            Join thousands of creators who trust ProfilePro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-[var(--color-muted)] text-sm">{t.handle}</p>
                </div>
              </div>
              <p className="text-[var(--color-text)] mb-4 text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4 text-xs text-[var(--color-muted)]">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" /> {t.followers}
                </span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {t.engagement} ER
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "For creators just getting started",
      features: [
        "3 platforms connected",
        "Basic theme",
        "1 custom link",
        "Standard analytics",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Starter",
      price: "$5",
      period: "/month",
      description: "For growing creators who want more",
      features: [
        "10 platforms connected",
        "Custom theme",
        "Unlimited links",
        "Advanced analytics",
        "Lead magnet integration",
        "Email support",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$12",
      period: "/month",
      description: "For professional creators who mean business",
      features: [
        "Unlimited platforms",
        "Priority links (pin important content)",
        "No ProfilePro branding",
        "Priority support",
        "Custom domain",
        "API access",
      ],
      cta: "Go Pro",
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Simple pricing</h2>
          <p className="text-[var(--color-muted)]">
            Start free, upgrade when you're ready
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`border rounded-xl p-8 ${
                tier.highlighted
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                  : "border-[var(--color-border)]"
              }`}
            >
              {tier.highlighted && (
                <div className="bg-[var(--color-primary)] text-white text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="font-semibold text-xl mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-[var(--color-muted)]">{tier.period}</span>
              </div>
              <p className="text-[var(--color-muted)] text-sm mb-6">
                {tier.description}
              </p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-[var(--color-success)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block text-center font-medium py-3 rounded-md transition-colors ${
                  tier.highlighted
                    ? "bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white"
                    : "bg-[var(--color-surface)] hover:bg-[var(--color-border)] text-[var(--color-text)]"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your audience is waiting
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Join 50,000+ creators who have upgraded their link-in-bio. It takes 5
            minutes to set up.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-white text-[var(--color-primary)] font-semibold px-8 py-4 rounded-md hover:bg-white/90 transition-colors"
          >
            Create Your Free Page
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-xl font-bold mb-4">
              Profile<span className="text-[var(--color-primary)]">Pro</span>
            </div>
            <p className="text-[var(--color-muted)] text-sm">
              Your link in bio. Finally alive.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>
                <a href="#features" className="hover:text-[var(--color-text)]">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[var(--color-text)]">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  Templates
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-text)]">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--color-muted)] text-sm">
            2026 ProfilePro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-text)]">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-text)]">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-text)]">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <ProfilePreviewSection />
        <FeaturesSection />
        <HowItWorksSection />
        <StatsBarSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}