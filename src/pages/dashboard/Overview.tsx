import { motion } from "framer-motion";
import { overviewStats } from "@/lib/mockData";
import { TrendingUp, Upload, Brain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { cognitiveSkills, evolutionData } from "@/lib/mockData";

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }) };

export default function Overview() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Your AI-powered resume intelligence overview</p>
      </div>

      {/* Upload CTA */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl gradient-primary p-6 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20">
            <Upload className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-primary-foreground">Upload Your Resume</h3>
            <p className="text-sm text-primary-foreground/70">PDF or DOCX format • AI analysis takes ~30 seconds</p>
          </div>
        </div>
        <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground rounded-xl">
          Upload Resume
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div initial="hidden" animate="visible" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {overviewStats.map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} custom={i} className="rounded-2xl bg-card p-5 shadow-card border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
            <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-secondary mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />{s.change}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">Cognitive Profile</h3>
              <p className="text-xs text-muted-foreground">AI-inferred skills</p>
            </div>
            <Link to="/dashboard/cognitive" className="text-xs text-secondary hover:underline flex items-center gap-1">View details <ArrowRight className="h-3 w-3" /></Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={cognitiveSkills}>
              <PolarGrid stroke="hsl(210 20% 90%)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar dataKey="value" stroke="hsl(205 36% 33%)" fill="hsl(209 44% 64%)" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">Resume Evolution</h3>
              <p className="text-xs text-muted-foreground">Score over time</p>
            </div>
            <Link to="/dashboard/evolution" className="text-xs text-secondary hover:underline flex items-center gap-1">View details <ArrowRight className="h-3 w-3" /></Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={evolutionData}>
              <defs>
                <linearGradient id="evoGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(209 44% 64%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(209 44% 64%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} domain={[40, 100]} />
              <Tooltip />
              <Area type="monotone" dataKey="score" stroke="hsl(205 36% 33%)" fill="url(#evoGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Quick Links */}
      <motion.div initial="hidden" animate="visible" className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: Brain, label: "Cognitive Skills", path: "/dashboard/cognitive" },
          { icon: Brain, label: "Interview Probability", path: "/dashboard/interview" },
          { icon: Brain, label: "Career DNA", path: "/dashboard/career-dna" },
        ].map((item, i) => (
          <motion.div key={item.label} variants={fadeUp} custom={i}>
            <Link to={item.path} className="rounded-2xl bg-card p-5 shadow-card border border-border/50 hover:shadow-elevated hover:border-secondary/30 transition-all block group">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/30 text-primary group-hover:bg-accent/50 transition-colors">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-display text-sm font-semibold text-foreground">{item.label}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
