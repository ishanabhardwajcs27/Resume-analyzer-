import { motion } from "framer-motion";
import { portfolioData } from "@/lib/mockData";
import { GitBranch, Star, GitCommit } from "lucide-react";

export default function PortfolioIntelligence() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Portfolio Intelligence</h1>
        <p className="text-sm text-muted-foreground mt-1">GitHub-integrated analysis of your code contributions</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Overall Score", value: `${portfolioData.overallScore}/100` },
          { label: "Commit Consistency", value: `${portfolioData.commitConsistency}%` },
          { label: "Repo Diversity", value: `${portfolioData.repoDiversity}%` },
          { label: "Tech Breadth", value: `${portfolioData.techStackBreadth}%` },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl bg-card p-5 shadow-card border border-border/50 text-center">
            <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
            <p className="font-display text-3xl font-bold text-foreground">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="rounded-2xl bg-card p-6 shadow-card border border-border/50">
        <h3 className="font-display text-sm font-semibold text-foreground mb-4">Repository Analysis</h3>
        <div className="space-y-3">
          {portfolioData.repos.map((repo, i) => (
            <motion.div key={repo.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.05 }}
              className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <GitBranch className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{repo.name}</p>
                  <p className="text-xs text-muted-foreground">{repo.language}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="h-3 w-3" />{repo.stars}</span>
                <span className="flex items-center gap-1"><GitCommit className="h-3 w-3" />{repo.commits}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
