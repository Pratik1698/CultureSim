import { ReactNode } from "react";

interface ScoreCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  color: "cultural" | "confidence" | "politeness" | "pace";
}

const colorMap = {
  cultural: "bg-cultural/10 text-cultural",
  confidence: "bg-confidence/10 text-confidence",
  politeness: "bg-politeness/10 text-politeness",
  pace: "bg-pace/10 text-pace",
};

const ScoreCard = ({ icon, label, value, color }: ScoreCardProps) => (
  <div className="bg-gradient-card border border-border rounded-xl p-5">
    <div className="flex items-center gap-3 mb-3">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
        {icon}
      </div>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
    <p className="text-2xl font-display font-bold text-foreground">{value}</p>
  </div>
);

export default ScoreCard;
