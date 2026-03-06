import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, BarChart3, Clock, Target } from "lucide-react";
import ScoreCard from "@/components/ScoreCard";

const mockHistory = [
  { id: "1", date: "Mar 5, 2026", scenario: "Japanese Business Meeting", cultural: 85, confidence: 72, overall: 78 },
  { id: "2", date: "Mar 3, 2026", scenario: "Japanese Negotiation", cultural: 68, confidence: 65, overall: 66 },
  { id: "3", date: "Feb 28, 2026", scenario: "Japanese Client Presentation", cultural: 91, confidence: 80, overall: 85 },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-sm font-display font-bold text-primary-foreground">言</span>
            </div>
            <span className="font-display font-semibold text-foreground">CultureSim</span>
          </div>
          <Button variant="ghost" onClick={() => navigate("/login")} className="text-muted-foreground text-sm">
            Sign Out
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground">Ready to practice your cultural communication skills?</p>
        </motion.div>

        {/* Start Simulation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-card border border-border rounded-2xl p-8 mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-display font-semibold text-foreground mb-2">
                🇯🇵 Japanese Business Meeting
              </h2>
              <p className="text-muted-foreground text-sm max-w-md">
                Practice polite, high-context communication with a senior Japanese executive. 
                5-minute AI-powered simulation with real-time cultural scoring.
              </p>
            </div>
            <Button
              onClick={() => navigate("/simulation")}
              className="h-14 px-8 bg-gradient-primary text-primary-foreground font-display font-semibold shadow-glow hover:opacity-90 transition-opacity gap-2"
            >
              <Play className="w-5 h-5" />
              Start Simulation
            </Button>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
        >
          <ScoreCard icon={<Target className="w-5 h-5" />} label="Avg. Cultural Score" value="81" color="cultural" />
          <ScoreCard icon={<BarChart3 className="w-5 h-5" />} label="Sessions Completed" value="3" color="confidence" />
          <ScoreCard icon={<Clock className="w-5 h-5" />} label="Total Practice Time" value="15m" color="pace" />
        </motion.div>

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-display font-semibold text-foreground mb-4">Recent Sessions</h2>
          <div className="space-y-3">
            {mockHistory.map((session) => (
              <button
                key={session.id}
                onClick={() => navigate(`/report/${session.id}`)}
                className="w-full bg-gradient-card border border-border rounded-xl p-5 flex items-center justify-between hover:border-primary/30 transition-colors text-left"
              >
                <div>
                  <p className="font-display font-medium text-foreground text-sm">{session.scenario}</p>
                  <p className="text-xs text-muted-foreground mt-1">{session.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Cultural</p>
                    <p className="font-display font-semibold score-cultural">{session.cultural}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Confidence</p>
                    <p className="font-display font-semibold score-confidence">{session.confidence}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Overall</p>
                    <p className="font-display font-semibold text-gradient">{session.overall}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
