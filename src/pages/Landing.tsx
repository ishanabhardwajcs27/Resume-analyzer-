import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Target, TrendingUp, Shield, Zap, BarChart3, ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip
} from "recharts";

const radarData = [
  { skill: "Analytical", value: 92 },
  { skill: "Creative", value: 78 },
  { skill: "Strategic", value: 85 },
  { skill: "Leadership", value: 71 },
  { skill: "Collaboration", value: 88 },
];

const trendData = [
  { month: "Jan", score: 62 },
  { month: "Feb", score: 65 },
  { month: "Mar", score: 71 },
  { month: "Apr", score: 68 },
  { month: "May", score: 76 },
  { month: "Jun", score: 82 },
  { month: "Jul", score: 88 },
];

const features = [
  { icon: Brain, title: "Cognitive Skill Inference", desc: "AI-powered analysis of analytical, creative, and strategic thinking patterns." },
  { icon: Target, title: "Interview Probability", desc: "ML model predicts your callback probability with confidence intervals." },
  { icon: TrendingUp, title: "Career DNA Mapping", desc: "Discover your unique professional DNA across technical, management, and research axes." },
  { icon: BarChart3, title: "Competitive Benchmarking", desc: "See how you rank against peers in your domain and experience level." },
  { icon: Shield, title: "Risk Forecast", desc: "5-year career risk projection covering automation, layoffs, and market saturation." },
  { icon: Zap, title: "Portfolio Intelligence", desc: "GitHub-integrated analysis of your code contributions and tech diversity." },
];

const testimonials = [
  { name: "Sarah Chen", role: "ML Engineer @ Google", quote: "HireSense predicted my interview probability at 78%. I got callbacks from 4 out of 5 companies." },
  { name: "Marcus Johnson", role: "Product Manager", quote: "The Career DNA mapping helped me understand I was 73% management-oriented. Pivoted successfully." },
  { name: "Priya Patel", role: "Data Scientist", quote: "The competitive benchmarking showed I was in the top 12% for NLP skills. Game changer for negotiations." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">HireSense AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#analytics" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Analytics</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button variant="hero" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm text-secondary mb-8">
                <Sparkles className="h-4 w-4" />
                AI-Powered Resume Intelligence
              </div>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
              Predict Your Career{" "}
              <span className="gradient-text">Before Recruiters Do.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              AI-powered resume intelligence for the modern workforce. Get cognitive skill analysis, interview probability predictions, and career DNA mapping.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button variant="hero" size="xl">
                  Analyze My Resume
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <a href="#analytics">
                <Button variant="hero-outline" size="xl">
                  See Demo
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              AI Capabilities
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-xl mx-auto">
              Nine specialized AI engines analyze your resume across every dimension that matters.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} custom={i} className="group relative rounded-2xl bg-card p-6 shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 hover:border-secondary/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/30 text-primary mb-4 group-hover:bg-accent/50 transition-colors">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section id="analytics" className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Intelligence Dashboard Preview
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-xl mx-auto">
              Real-time AI analytics that turn your resume into actionable career intelligence.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div variants={fadeUp} custom={0} className="rounded-2xl bg-background p-6 shadow-card border border-border/50">
              <h3 className="font-display text-base font-semibold text-foreground mb-1">Cognitive Skill Profile</h3>
              <p className="text-xs text-muted-foreground mb-4">AI-inferred competency radar</p>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(210 20% 90%)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} />
                  <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                  <Radar name="Skills" dataKey="value" stroke="hsl(205 36% 33%)" fill="hsl(209 44% 64%)" fillOpacity={0.3} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="rounded-2xl bg-background p-6 shadow-card border border-border/50">
              <h3 className="font-display text-base font-semibold text-foreground mb-1">Resume Score Evolution</h3>
              <p className="text-xs text-muted-foreground mb-4">Professional maturity over time</p>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(209 44% 64%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(209 44% 64%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} domain={[50, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="hsl(205 36% 33%)" fill="url(#scoreGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="container mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
            Trusted by Professionals
          </motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} variants={fadeUp} custom={i} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.quote}"</p>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-3xl gradient-primary p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover" }} />
            <div className="relative">
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to decode your career potential?
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                Join thousands of professionals using AI to make smarter career decisions.
              </motion.p>
              <motion.div variants={fadeUp} custom={2}>
                <Link to="/register">
                  <Button variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground rounded-xl">
                    Get Started Free
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <Brain className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold text-foreground">HireSense AI</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 HireSense AI. Resume Intelligence Platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
