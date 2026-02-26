import { motion } from "framer-motion";
import { interviewProbability } from "@/lib/mockData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

export default function InterviewProbability() {
  const { probability, margin, features } = interviewProbability;
  const gaugeRotation = (probability / 100) * 180 - 90;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Interview Call Probability</h1>
        <p className="text-sm text-muted-foreground mt-1">ML-predicted likelihood of receiving an interview callback</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-8 shadow-card border border-border/50 flex flex-col items-center">
          <h3 className="font-display text-sm font-semibold text-foreground mb-6">Probability Gauge</h3>
          {/* Simple gauge */}
          <div className="relative w-48 h-24 mb-4">
            <svg viewBox="0 0 200 100" className="w-full h-full">
              <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="hsl(210 20% 92%)" strokeWidth="16" strokeLinecap="round" />
              <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="url(#gaugeGrad)" strokeWidth="16" strokeLinecap="round"
                strokeDasharray={`${(probability / 100) * 283} 283`} />
              <defs>
                <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(205 36% 33%)" />
                  <stop offset="100%" stopColor="hsl(209 44% 64%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-end justify-center pb-0">
              <span className="font-display text-4xl font-bold text-foreground">{probability}%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Estimated Interview Call Probability</p>
          <p className="text-lg font-display font-semibold text-primary mt-2">{probability}% ± {margin}%</p>
          <p className="text-xs text-muted-foreground mt-1">95% Confidence Interval</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">Feature Importance</h3>
          <p className="text-xs text-muted-foreground mb-4">What drives your interview probability</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={features} layout="vertical" margin={{ left: 30 }}>
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} width={110} />
              <Tooltip />
              <Bar dataKey="importance" radius={[0, 6, 6, 0]} barSize={18}>
                {features.map((_, i) => (
                  <Cell key={i} fill={`hsl(${205 + i * 3} ${36 + i * 5}% ${33 + i * 6}%)`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
