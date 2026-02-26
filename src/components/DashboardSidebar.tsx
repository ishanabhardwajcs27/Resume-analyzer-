import { Link, useLocation } from "react-router-dom";
import { Brain, LayoutDashboard, Cpu, Target, Globe, Dna, Eye, Award, AlertTriangle, Clock, Code, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: Cpu, label: "Cognitive Skills", path: "/dashboard/cognitive" },
  { icon: Target, label: "Interview Probability", path: "/dashboard/interview" },
  { icon: Globe, label: "Industry Alignment", path: "/dashboard/industry" },
  { icon: Dna, label: "Career DNA", path: "/dashboard/career-dna" },
  { icon: Eye, label: "Recruiter Simulation", path: "/dashboard/recruiter-sim" },
  { icon: Award, label: "Competitive Benchmark", path: "/dashboard/benchmark" },
  { icon: AlertTriangle, label: "Risk Forecast", path: "/dashboard/risk" },
  { icon: Clock, label: "Resume Evolution", path: "/dashboard/evolution" },
  { icon: Code, label: "Portfolio Intel", path: "/dashboard/portfolio" },
];

export default function DashboardSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 z-40 w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold text-foreground">HireSense</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-accent/40 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <Link to="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
          <LogOut className="h-4 w-4" />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}
