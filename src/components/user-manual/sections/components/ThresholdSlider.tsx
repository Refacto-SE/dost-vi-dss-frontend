interface ThresholdSliderProps {
  color: "green" | "yellow" | "orange" | "rose";
  title: string;
  description: string;
  value: string;
  barWidth: string;
  minLabel: string;
  maxLabel: string;
  isAutomatic?: boolean;
}

const colorMap = {
  green: {
    bg: "bg-green-100",
    text: "text-green-800",
    border: "border-green-200",
    icon: "bg-green-500",
  },
  yellow: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    border: "border-yellow-200",
    icon: "bg-yellow-400",
  },
  orange: {
    bg: "bg-orange-100",
    text: "text-orange-800",
    border: "border-orange-200",
    icon: "bg-orange-500",
  },
  rose: {
    bg: "bg-rose-100",
    text: "text-rose-800",
    border: "border-rose-200",
    icon: "bg-rose-500",
  },
};

export function ThresholdSlider({
  color,
  title,
  description,
  value,
  barWidth,
  minLabel,
  maxLabel,
  isAutomatic,
}: ThresholdSliderProps) {
  const colors = colorMap[color];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="font-medium text-gray-800 flex items-center gap-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-full ${colors.icon} inline-block`}
            />
            {title}
          </p>
          <p className="text-xs text-gray-600">{description}</p>
        </div>
        <span
          className={`text-sm font-bold ${colors.text} ${colors.bg} px-3 py-1 rounded border ${colors.border}`}
        >
          {value}
        </span>
      </div>
      {!isAutomatic && (
        <>
          <div className="relative h-2 rounded-full bg-gray-200">
            <div
              className={`absolute left-0 h-full ${barWidth} rounded-full bg-blue-500`}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
          </div>
        </>
      )}
      {isAutomatic && (
        <div className="text-[11px] text-gray-500">
          Range automatically follows the At Risk minimum.
        </div>
      )}
    </div>
  );
}
