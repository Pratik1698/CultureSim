import { motion } from "framer-motion";

interface ScoreMeterProps {
  label: string;
  value: number;
  color: "cultural" | "confidence" | "politeness" | "pace";
}

const barColorMap = {
  cultural: "bg-cultural",
  confidence: "bg-confidence",
  politeness: "bg-politeness",
  pace: "bg-pace",
};

const textColorMap = {
  cultural: "score-cultural",
  confidence: "score-confidence",
  politeness: "score-politeness",
  pace: "score-pace",
};

const ScoreMeter = ({ label, value, color }: ScoreMeterProps) => (
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-display font-semibold ${textColorMap[color]}`}>{value}</span>
    </div>
    <div className="h-2 bg-secondary rounded-full overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${barColorMap[color]}`}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </div>
  </div>
);

export default ScoreMeter;
