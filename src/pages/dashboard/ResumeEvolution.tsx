import { motion } from "framer-motion";
import { evolutionData } from "@/lib/mockData";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function ResumeEvolution() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Resume Evolution Timeline</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your professional growth across resume versions</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50 mb-8">
        <h3 className="font-display text-sm font-semibold text-foreground mb-4">Growth Trajectory</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={evolutionData}>
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="score" name="Resume Score" stroke="hsl(205 36% 33%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="maturity" name="Maturity" stroke="hsl(209 44% 64%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="skills" name="Skills Count" stroke="hsl(207 100% 81%)" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="space-y-3">
        {evolutionData.map((v, i) => (
          <motion.div key={v.version} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl bg-card p-5 shadow-card border border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/30 font-display text-sm font-bold text-primary">{v.version}</div>
              <div>
                <p className="text-sm font-medium text-foreground">{v.date}</p>
                <p className="text-xs text-muted-foreground">{v.skills} skills tracked</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-lg font-bold text-foreground">{v.score}/100</p>
              <p className="text-xs text-secondary">Maturity: {v.maturity}%</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
