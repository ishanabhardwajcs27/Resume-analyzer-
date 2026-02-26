import { motion } from "framer-motion";
import { industryTrends } from "@/lib/mockData";
import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

const riskColors: Record<string, string> = {
  low: "text-green-600 bg-green-50",
  medium: "text-amber-600 bg-amber-50",
  high: "text-red-600 bg-red-50",
};

export default function IndustryAlignment() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Industry Trend Alignment</h1>
        <p className="text-sm text-muted-foreground mt-1">Compare your skills to current market trends</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-card shadow-card border border-border/50 overflow-hidden">
        <div className="grid grid-cols-5 gap-4 p-4 border-b border-border text-xs font-medium text-muted-foreground">
          <span>Skill</span><span>Your Level</span><span>Market Trend</span><span>Growth</span><span>Risk</span>
        </div>
        {industryTrends.map((s, i) => (
          <motion.div key={s.skill} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            className="grid grid-cols-5 gap-4 p-4 border-b border-border/50 items-center hover:bg-muted/30 transition-colors">
            <span className="font-medium text-sm text-foreground">{s.skill}</span>
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full gradient-primary" style={{ width: `${s.current}%` }} />
              </div>
              <span className="text-xs text-muted-foreground w-8">{s.current}%</span>
            </div>
            <div className="flex items-center gap-1">
              {s.trend > 0 ? <TrendingUp className="h-4 w-4 text-green-600" /> : <TrendingDown className="h-4 w-4 text-red-500" />}
              <span className={`text-sm font-medium ${s.trend > 0 ? "text-green-600" : "text-red-500"}`}>{s.trend > 0 ? "+" : ""}{s.trend}%</span>
            </div>
            <div className="flex items-center gap-1">
              {s.trend > 0 ? <TrendingUp className="h-3 w-3 text-green-600" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
              <span className="text-xs text-muted-foreground">{s.trend > 0 ? "Growing" : "Declining"}</span>
            </div>
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${riskColors[s.risk]}`}>
              {s.risk === "high" && <AlertTriangle className="h-3 w-3" />}
              {s.risk}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
