import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, StopCircle } from "lucide-react";
import ScoreMeter from "@/components/ScoreMeter";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const mockResponses = [
  { reply: "Thank you for joining today's meeting. I appreciate you taking the time. Could you please share your thoughts on how we might approach this project?", cultural: 85, confidence: 70, politeness: 90 },
  { reply: "That is an interesting perspective. I would like to consider this further. Perhaps we could also hear from Tanaka-san on this matter?", cultural: 78, confidence: 75, politeness: 88 },
  { reply: "I see. Your suggestion has merit. However, I wonder if we might also consider the traditional approach? It has served us well in the past.", cultural: 92, confidence: 68, politeness: 95 },
  { reply: "Very well. Let us take a moment to reflect on what has been discussed. I believe we are making good progress toward a consensus.", cultural: 88, confidence: 80, politeness: 92 },
];

const SIMULATION_DURATION = 300; // 5 minutes

const Simulation = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(SIMULATION_DURATION);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Good morning. Thank you for joining this meeting. I am Yamamoto, Head of Strategic Partnerships. Shall we begin by discussing the quarterly objectives?" },
  ]);
  const [scores, setScores] = useState({ cultural: 0, confidence: 0, politeness: 0, pace: 120 });
  const [responseIndex, setResponseIndex] = useState(0);
  const [isSimulationActive, setIsSimulationActive] = useState(true);

  // Timer
  useEffect(() => {
    if (!isSimulationActive) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setIsSimulationActive(false);
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSimulationActive]);

  // Navigate to report when simulation ends
  useEffect(() => {
    if (!isSimulationActive && timeLeft === 0) {
      setTimeout(() => navigate("/report/new"), 1500);
    }
  }, [isSimulationActive, timeLeft, navigate]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const simulateUserSpeech = useCallback(() => {
    if (!isSimulationActive) return;
    const userPhrases = [
      "I believe our team can improve productivity by optimizing workflows.",
      "Thank you, Yamamoto-san. I would be happy to share my perspective.",
      "Perhaps we could explore a hybrid approach that respects both methods.",
      "I appreciate your guidance on this matter.",
    ];
    const phrase = userPhrases[responseIndex % userPhrases.length];
    setMessages((prev) => [...prev, { role: "user", content: phrase }]);

    // Simulate AI response after a delay
    setTimeout(() => {
      const resp = mockResponses[responseIndex % mockResponses.length];
      setMessages((prev) => [...prev, { role: "assistant", content: resp.reply }]);
      setScores({
        cultural: resp.cultural,
        confidence: resp.confidence,
        politeness: resp.politeness,
        pace: 110 + Math.floor(Math.random() * 30),
      });
      setResponseIndex((i) => i + 1);
    }, 2000);
  }, [responseIndex, isSimulationActive]);

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate speech after 2 seconds
      setTimeout(() => {
        setIsRecording(false);
        simulateUserSpeech();
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  const endSimulation = () => {
    setIsSimulationActive(false);
    navigate("/report/new");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <span className="text-xs font-display font-bold text-primary-foreground">言</span>
          </div>
          <span className="font-display text-sm text-foreground">Japanese Business Meeting</span>
        </div>
        <div className="flex items-center gap-4">
          <span className={`font-display font-semibold text-lg tabular-nums ${timeLeft < 60 ? "text-destructive" : "text-foreground"}`}>
            {formatTime(timeLeft)}
          </span>
          <Button variant="outline" size="sm" onClick={endSimulation} className="gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10">
            <StopCircle className="w-4 h-4" />
            End
          </Button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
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
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mic Controls */}
          <div className="border-t border-border p-6 flex justify-center">
            <div className="relative">
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
                  <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
                </>
              )}
              <button
                onClick={toggleRecording}
                disabled={!isSimulationActive}
                className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                  isRecording
                    ? "bg-primary shadow-glow"
                    : "bg-secondary hover:bg-secondary/80"
                } disabled:opacity-40`}
              >
                {isRecording ? (
                  <MicOff className="w-6 h-6 text-primary-foreground" />
                ) : (
                  <Mic className="w-6 h-6 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scores Panel */}
        <div className="w-72 border-l border-border p-6 space-y-6">
          <h3 className="font-display font-semibold text-sm text-foreground">Live Metrics</h3>
          <ScoreMeter label="Cultural Alignment" value={scores.cultural} color="cultural" />
          <ScoreMeter label="Confidence" value={scores.confidence} color="confidence" />
          <ScoreMeter label="Politeness" value={scores.politeness} color="politeness" />
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Speaking Pace</span>
              <span className="font-display font-semibold score-pace">{scores.pace} WPM</span>
            </div>
          </div>

          {/* Audio Visualizer Placeholder */}
          {isRecording && (
            <div className="flex items-end justify-center gap-1 h-12">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full animate-wave"
                  style={{
                    height: `${16 + Math.random() * 24}px`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulation;
