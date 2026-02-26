import { motion } from "framer-motion";
import { cognitiveSkills } from "@/lib/mockData";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

export default function CognitiveSkills() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Cognitive Skill Inference</h1>
        <p className="text-sm text-muted-foreground mt-1">AI-inferred competency analysis from your resume</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">Skill Radar</h3>
          <p className="text-xs text-muted-foreground mb-4">Multi-dimensional competency profile</p>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={cognitiveSkills}>
              <PolarGrid stroke="hsl(210 20% 90%)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar dataKey="value" stroke="hsl(205 36% 33%)" fill="hsl(209 44% 64%)" fillOpacity={0.3} strokeWidth={2} />
              <Radar dataKey="confidence" stroke="hsl(207 100% 81%)" fill="hsl(207 100% 81%)" fillOpacity={0.15} strokeWidth={1} strokeDasharray="4 4" />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">Confidence Scores</h3>
          <p className="text-xs text-muted-foreground mb-4">Model confidence per skill dimension</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cognitiveSkills} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="skill" tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
                {cognitiveSkills.map((_, i) => (
                  <Cell key={i} fill={i % 2 === 0 ? "hsl(205 36% 33%)" : "hsl(209 44% 64%)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Detail cards */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cognitiveSkills.map((s) => (
          <div key={s.skill} className="rounded-2xl bg-card p-5 shadow-card border border-border/50 text-center">
            <p className="text-xs text-muted-foreground mb-1">{s.skill}</p>
            <p className="font-display text-3xl font-bold text-foreground">{s.value}%</p>
            <p className="text-xs text-secondary mt-1">±{100 - s.confidence}% CI</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
