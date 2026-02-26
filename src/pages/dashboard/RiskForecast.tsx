import { motion } from "framer-motion";
import { riskForecast } from "@/lib/mockData";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function RiskForecast() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Career Risk Forecast</h1>
        <p className="text-sm text-muted-foreground mt-1">5-year risk projection for your career path</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card p-6 shadow-card border border-border/50 mb-8">
        <h3 className="font-display text-sm font-semibold text-foreground mb-4">Risk Trajectory</h3>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={riskForecast}>
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "hsl(205 15% 50%)" }} axisLine={false} tickLine={false} domain={[0, 50]} unit="%" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="automation" name="Automation Risk" stroke="hsl(0 72% 51%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="layoff" name="Layoff Exposure" stroke="hsl(30 80% 55%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="saturation" name="Market Saturation" stroke="hsl(205 36% 33%)" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: "Automation Risk", value: "12%", desc: "Current exposure to AI automation", color: "text-red-500" },
          { label: "Layoff Exposure", value: "8%", desc: "Based on industry trends", color: "text-amber-500" },
          { label: "Market Saturation", value: "15%", desc: "Supply vs demand in your field", color: "text-primary" },
        ].map((r, i) => (
          <motion.div key={r.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}
            className="rounded-2xl bg-card p-5 shadow-card border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">{r.label}</p>
            <p className={`font-display text-3xl font-bold ${r.color}`}>{r.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
