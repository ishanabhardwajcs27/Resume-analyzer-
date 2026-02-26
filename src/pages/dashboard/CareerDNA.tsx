import { motion } from "framer-motion";
import { careerDNA } from "@/lib/mockData";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

export default function CareerDNA() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Career DNA Mapping</h1>
        <p className="text-sm text-muted-foreground mt-1">Your unique professional genetic profile</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">DNA Radar</h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={careerDNA}>
              <PolarGrid stroke="hsl(210 20% 90%)" />
              <PolarAngleAxis dataKey="axis" tick={{ fontSize: 12, fill: "hsl(205 15% 50%)" }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar dataKey="value" stroke="hsl(205 36% 33%)" fill="hsl(209 44% 64%)" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
          {careerDNA.map((d, i) => (
            <motion.div key={d.axis} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl bg-card p-5 shadow-card border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-sm font-semibold text-foreground">{d.axis} DNA</span>
                <span className="font-display text-2xl font-bold text-foreground">{d.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${d.value}%` }} transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full rounded-full gradient-primary" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
