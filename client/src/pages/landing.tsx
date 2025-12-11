import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Zap,
  Shield,
  Palette,
  Bot,
  Globe,
  Users,
  Check,
  ArrowRight,
  Sparkles,
  Layers,
  Code2,
  BarChart3,
  Mail,
} from "lucide-react";
import { SiGoogle, SiGithub, SiSlack, SiStripe, SiShopify, SiNotion, SiApple, SiX } from "react-icons/si";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Planning",
    description: "Describe your vision and let our AI architect generate comprehensive development plans instantly.",
  },
  {
    icon: Palette,
    title: "Custom Profiles",
    description: "Personalize your workspace with themes, layouts, and portfolio showcases that reflect your brand.",
  },
  {
    icon: Layers,
    title: "Multi-Tenant Sites",
    description: "Manage multiple websites from a single dashboard with isolated configurations and analytics.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Role-based access control, audit logs, and comprehensive security monitoring for peace of mind.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for individuals and small projects",
    features: [
      "Up to 3 websites",
      "Basic AI planning",
      "Standard support",
      "5GB storage",
      "Custom domain",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$99",
    description: "Ideal for growing businesses and teams",
    features: [
      "Up to 15 websites",
      "Advanced AI planning",
      "Priority support",
      "50GB storage",
      "Custom domains",
      "Team collaboration",
      "Analytics dashboard",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    description: "For large organizations with custom needs",
    features: [
      "Unlimited websites",
      "Full AI suite",
      "24/7 dedicated support",
      "Unlimited storage",
      "Custom integrations",
      "SLA guarantee",
      "On-premise option",
      "Admin dashboard",
    ],
    popular: false,
  },
];

const faqs = [
  {
    question: "How does the AI planning feature work?",
    answer: "Our AI analyzes your project requirements and generates a comprehensive architecture plan including technology stack recommendations, feature breakdowns, and development timelines. You can interactively edit and refine the plan before submitting for development.",
  },
  {
    question: "Can I migrate my existing website to your platform?",
    answer: "Yes, we support migration from most popular platforms. Our team can assist with the migration process to ensure a smooth transition with minimal downtime.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "We offer tiered support based on your plan. All plans include email support, while Professional and Enterprise plans include priority support, dedicated account managers, and 24/7 assistance for critical issues.",
  },
  {
    question: "Is my data secure on your platform?",
    answer: "Absolutely. We implement enterprise-grade security measures including encryption at rest and in transit, regular security audits, SOC 2 compliance, and comprehensive audit logging for all actions.",
  },
  {
    question: "Can I customize the look and feel of my dashboard?",
    answer: "Yes! Our platform offers extensive customization options including multiple themes (light, dark, gradient, minimal, enterprise), various layout options, custom banners, and the ability to reorganize dashboard sections to your preference.",
  },
];

const trustLogos = [
  { icon: SiGoogle, name: "Google" },
  { icon: SiGithub, name: "GitHub" },
  { icon: SiSlack, name: "Slack" },
  { icon: SiStripe, name: "Stripe" },
  { icon: SiShopify, name: "Shopify" },
  { icon: SiNotion, name: "Notion" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">WebForge</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" asChild data-testid="button-login">
              <a href="/login">Log in</a>
            </Button>
            <Button asChild data-testid="button-signup">
              <a href="/signup">
                Get Started Free
                <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="px-4 py-1.5">
                <Sparkles className="w-3 h-3 mr-2" />
                AI-Powered Website Builder
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                Build stunning websites with{" "}
                <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                  AI intelligence
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Transform your ideas into production-ready websites. Our AI-powered platform handles architecture, development, and deployment while you focus on your vision.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" className="h-12 px-8" asChild data-testid="button-hero-start">
                  <a href="/signup">
                    Start Building
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8" data-testid="button-hero-demo">
                  Watch Demo
                </Button>
              </div>
              
              {/* Auth Providers */}
              <div className="pt-2">
                <p className="text-sm text-muted-foreground mb-3">Sign up with</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm" asChild data-testid="button-auth-google">
                    <a href="/api/auth/google" className="flex items-center gap-2">
                      <SiGoogle className="w-4 h-4" />
                      Google
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild data-testid="button-auth-github">
                    <a href="/api/auth/github" className="flex items-center gap-2">
                      <SiGithub className="w-4 h-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild data-testid="button-auth-email">
                    <a href="/signup" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  </Button>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">Trusted by 500+ enterprises worldwide</p>
                <div className="flex flex-wrap items-center gap-8">
                  {trustLogos.map((logo) => (
                    <logo.icon
                      key={logo.name}
                      className="w-6 h-6 text-muted-foreground/50"
                      aria-label={logo.name}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-400/20 rounded-2xl blur-3xl" />
              <Card className="relative shadow-2xl">
                <CardHeader className="border-b bg-muted/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Code2 className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-3 bg-muted/60 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="h-20 bg-primary/5 rounded-lg border-2 border-dashed border-primary/20" />
                      <div className="h-3 bg-muted rounded w-2/3 mx-auto" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 bg-blue-500/5 rounded-lg border-2 border-dashed border-blue-500/20" />
                      <div className="h-3 bg-muted rounded w-2/3 mx-auto" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 bg-green-500/5 rounded-lg border-2 border-dashed border-green-500/20" />
                      <div className="h-3 bg-muted rounded w-2/3 mx-auto" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Dashboard Preview</span>
                    </div>
                    <Badge variant="outline">Live</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight">
                Everything you need to build and manage websites
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From initial concept to production deployment, our platform streamlines every step of the website development process.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">AI-Powered Architecture Planning</p>
                    <p className="text-sm text-muted-foreground">Get intelligent recommendations for your project structure</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Customizable User Profiles</p>
                    <p className="text-sm text-muted-foreground">Personalize your dashboard with themes and layouts</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Real-time Request Tracking</p>
                    <p className="text-sm text-muted-foreground">Monitor your project progress from submission to delivery</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-blue-400/10 rounded-2xl blur-2xl" />
              <Card className="relative">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">My Websites</p>
                          <p className="text-sm text-muted-foreground">3 active sites</p>
                        </div>
                      </div>
                      <Button size="sm">View All</Button>
                    </div>
                    <div className="space-y-3">
                      {["E-commerce Store", "Portfolio Site", "Blog Platform"].map((site, i) => (
                        <div key={site} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                              <Layers className="w-4 h-4 text-primary" />
                            </div>
                            <span className="font-medium text-sm">{site}</span>
                          </div>
                          <Badge variant={i === 0 ? "default" : "secondary"}>
                            {i === 0 ? "Live" : "Preview"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Powerful features for modern teams
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build, deploy, and manage enterprise-grade websites at scale.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="hover-elevate transition-all duration-200">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                  <a href="#" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                    Learn more
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs. All plans include a 14-day free trial.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative ${tier.popular ? "border-primary shadow-lg" : ""}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="px-4">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="pb-8">
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-5xl font-bold">{tier.price}</span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.popular ? "default" : "outline"}
                    size="lg"
                    data-testid={`button-pricing-${tier.name.toLowerCase()}`}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Frequently asked questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions? We have answers.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-lg py-6" data-testid={`accordion-faq-${index}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">WebForge</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Build stunning websites with AI-powered intelligence.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Features</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Changelog</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">API Reference</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Guides</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">About</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t">
            <p className="text-sm text-muted-foreground">
              2024 WebForge. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <SiGithub className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
