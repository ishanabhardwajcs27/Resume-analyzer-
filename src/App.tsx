import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./components/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import CognitiveSkills from "./pages/dashboard/CognitiveSkills";
import InterviewProbability from "./pages/dashboard/InterviewProbability";
import IndustryAlignment from "./pages/dashboard/IndustryAlignment";
import CareerDNA from "./pages/dashboard/CareerDNA";
import RecruiterSimulation from "./pages/dashboard/RecruiterSimulation";
import CompetitiveBenchmark from "./pages/dashboard/CompetitiveBenchmark";
import RiskForecast from "./pages/dashboard/RiskForecast";
import ResumeEvolution from "./pages/dashboard/ResumeEvolution";
import PortfolioIntelligence from "./pages/dashboard/PortfolioIntelligence";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="cognitive" element={<CognitiveSkills />} />
            <Route path="interview" element={<InterviewProbability />} />
            <Route path="industry" element={<IndustryAlignment />} />
            <Route path="career-dna" element={<CareerDNA />} />
            <Route path="recruiter-sim" element={<RecruiterSimulation />} />
            <Route path="benchmark" element={<CompetitiveBenchmark />} />
            <Route path="risk" element={<RiskForecast />} />
            <Route path="evolution" element={<ResumeEvolution />} />
            <Route path="portfolio" element={<PortfolioIntelligence />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
