import { motion } from "framer-motion";
import { recruiterSim } from "@/lib/mockData";

export default function RecruiterSimulation() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Recruiter Attention Simulation</h1>
        <p className="text-sm text-muted-foreground mt-1">How recruiters scan your resume in {recruiterSim.scanTime} seconds</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50 text-center">
          <p className="text-xs text-muted-foreground mb-1">Avg Scan Time</p>
          <p className="font-display text-4xl font-bold text-foreground">{recruiterSim.scanTime}s</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50 text-center">
          <p className="text-xs text-muted-foreground mb-1">Drop-off Probability</p>
          <p className="font-display text-4xl font-bold text-foreground">{recruiterSim.dropoffProbability}%</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50 text-center">
          <p className="text-xs text-muted-foreground mb-1">Sections Analyzed</p>
          <p className="font-display text-4xl font-bold text-foreground">{recruiterSim.sections.length}</p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
        <h3 className="font-display text-sm font-semibold text-foreground mb-4">Attention Heatmap</h3>
        <div className="space-y-3">
          {recruiterSim.sections.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}
              className="flex items-center gap-4">
              <span className="text-sm text-foreground w-36 shrink-0">{s.name}</span>
              <div className="flex-1 h-8 rounded-xl bg-muted overflow-hidden relative">
                <motion.div initial={{ width: 0 }} animate={{ width: `${s.attention}%` }} transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                  className="h-full rounded-xl"
                  style={{
                    background: `linear-gradient(90deg, hsl(205 36% 33% / ${s.attention / 100}), hsl(209 44% 64% / ${s.attention / 100}))`,
                  }} />
                <div className="absolute inset-0 flex items-center px-3 justify-between">
                  <span className="text-xs font-medium text-foreground/70">{s.attention}% attention</span>
                  <span className="text-xs text-muted-foreground">{s.time}s</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
