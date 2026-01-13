import { LucideIcon } from "lucide-react";

interface AnalysisCardProps {
  icon: LucideIcon;
  title: string;
  text: string;
  color: "green" | "orange" | "blue";
}

export function AnalysisCard({
  icon: Icon,
  title,
  text,
  color,
}: AnalysisCardProps) {
  const styles = {
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      circle: "bg-green-500",
      title: "text-green-900",
      text: "text-green-800",
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      circle: "bg-orange-500",
      title: "text-orange-900",
      text: "text-orange-800",
    },
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      circle: "bg-blue-500",
      title: "text-blue-900",
      text: "text-blue-800",
    },
  }[color];

  return (
    <div
      className={`flex gap-3 p-4 rounded-lg border ${styles.bg} ${styles.border}`}
    >
      <div className="flex-shrink-0">
        <div
          className={`w-5 h-5 rounded-full flex items-center justify-center ${styles.circle}`}
        >
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
      <div className="flex-1">
        <h4 className={`font-medium mb-1 ${styles.title}`}>{title}</h4>
        <p className={`text-sm ${styles.text}`}>{text}</p>
      </div>
    </div>
  );
}
