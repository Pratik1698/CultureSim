import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2 } from "lucide-react";
import ScoreMeter from "@/components/ScoreMeter";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";

const radarData = [
  { metric: "Cultural", value: 82 },
  { metric: "Confidence", value: 74 },
  { metric: "Politeness", value: 89 },
  { metric: "Formality", value: 76 },
  { metric: "Pace", value: 85 },
];

const mockTranscript = [
  { role: "assistant" as const, content: "Good morning. Thank you for joining this meeting. I am Yamamoto, Head of Strategic Partnerships." },
  { role: "user" as const, content: "Thank you, Yamamoto-san. I would be happy to share my perspective." },
  { role: "assistant" as const, content: "That is an interesting suggestion. Could you elaborate further?" },
  { role: "user" as const, content: "I believe our team can improve productivity by optimizing workflows." },
  { role: "assistant" as const, content: "I see. Your suggestion has merit. However, I wonder if we might also consider the traditional approach?" },
  { role: "user" as const, content: "Perhaps we could explore a hybrid approach that respects both methods." },
];

const strengths = [
  "Used respectful honorifics consistently (Yamamoto-san)",
  "Maintained humble, non-assertive tone throughout",
  "Showed willingness to consider alternative approaches",
];

const improvements = [
  "Avoid starting sentences with 'I believe' — can seem self-promoting in Japanese business context",
  "Consider using more indirect language when proposing changes",
  "Allow more pauses between responses to show thoughtfulness",
];

const Report = () => {
  const navigate = useNavigate();
  const overallScore = 82;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="gap-2 text-muted-foreground">
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Button>
          <Button variant="outline" className="gap-2 text-muted-foreground">
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero Score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-muted-foreground mb-2 font-display">Communication Health Score</p>
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-cultural/30 mb-4">
            <span className="text-5xl font-display font-bold text-gradient">{overallScore}</span>
          </div>
          <p className="text-muted-foreground text-sm">Japanese Business Meeting · March 6, 2026</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-card border border-border rounded-2xl p-6"
          >
            <h3 className="font-display font-semibold text-foreground mb-4">Performance Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(220, 14%, 18%)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 12 }} />
                <Radar
                  dataKey="value"
                  stroke="hsl(0, 72%, 51%)"
                  fill="hsl(0, 72%, 51%)"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Score Details */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-card border border-border rounded-2xl p-6 space-y-5"
          >
            <h3 className="font-display font-semibold text-foreground">Detailed Scores</h3>
            <ScoreMeter label="Cultural Alignment" value={82} color="cultural" />
            <ScoreMeter label="Confidence" value={74} color="confidence" />
            <ScoreMeter label="Politeness" value={89} color="politeness" />
            <ScoreMeter label="Speaking Pace" value={85} color="pace" />
          </motion.div>
        </div>

        {/* Strengths & Improvements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-card border border-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 score-cultural" />
              <h3 className="font-display font-semibold text-foreground">Strengths</h3>
            </div>
            <ul className="space-y-3">
              {strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-cultural shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-card border border-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="w-5 h-5 text-accent" />
              <h3 className="font-display font-semibold text-foreground">Areas for Improvement</h3>
            </div>
            <ul className="space-y-3">
              {improvements.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Transcript */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-card border border-border rounded-2xl p-6 mb-8"
        >
          <h3 className="font-display font-semibold text-foreground mb-4">Conversation Transcript</h3>
          <div className="space-y-3">
            {mockTranscript.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary/15 text-foreground rounded-br-md"
                      : "bg-secondary text-foreground rounded-bl-md"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <p className="text-xs text-muted-foreground mb-1 font-display">Yamamoto-san</p>
                  )}
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Back CTA */}
        <div className="text-center">
          <Button
            onClick={() => navigate("/simulation")}
            className="h-12 px-8 bg-gradient-primary text-primary-foreground font-display font-semibold shadow-glow hover:opacity-90 transition-opacity"
          >
            Start New Simulation
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Report;
