import { motion } from "framer-motion";
import { benchmarkData } from "@/lib/mockData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, Cell } from "recharts";

export default function CompetitiveBenchmark() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Competitive Benchmarking</h1>
        <p className="text-sm text-muted-foreground mt-1">How you stack up against peers in {benchmarkData.domain}</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl gradient-primary p-8 mb-8 text-center">
        <p className="text-sm text-primary-foreground/70 mb-2">Your Ranking</p>
        <p className="font-display text-5xl font-bold text-primary-foreground mb-2">Top {benchmarkData.percentile}%</p>
        <p className="text-sm text-primary-foreground/70">among {benchmarkData.domain} {benchmarkData.level}s</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
        <h3 className="font-display text-sm font-semibold text-foreground mb-4">You vs. Average</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={benchmarkData.comparison} margin={{ left: 20 }}>
            <XAxis dataKey="metric" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="user" name="You" fill="hsl(205 36% 33%)" radius={[6, 6, 0, 0]} barSize={24} />
            <Bar dataKey="avg" name="Average" fill="hsl(210 20% 85%)" radius={[6, 6, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
