import { cn } from "@/lib/utils";

interface ATSScoreCardProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'azure' | 'admin';
}

export function ATSScoreCard({ score, label = "ATS Match Score", size = 'md', theme = 'azure' }: ATSScoreCardProps) {
  const radius = size === 'sm' ? 24 : size === 'md' ? 40 : 60;
  const stroke = size === 'sm' ? 4 : size === 'md' ? 6 : 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let colorClass = "";
  if (theme === 'admin') {
    colorClass = "text-primary stroke-primary drop-shadow-[0_0_8px_rgba(2,245,161,0.5)]";
  } else {
    if (score >= 75) colorClass = "text-emerald-500 stroke-emerald-500";
    else if (score >= 50) colorClass = "text-amber-500 stroke-amber-500";
    else colorClass = "text-destructive stroke-destructive";
  }

  const sizes = {
    sm: { wrapper: 'w-16 h-16', text: 'text-sm' },
    md: { wrapper: 'w-24 h-24', text: 'text-xl' },
    lg: { wrapper: 'w-36 h-36', text: 'text-4xl' },
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className={cn("relative flex items-center justify-center", sizes[size].wrapper)}>
        <svg
          height={radius * 2}
          width={radius * 2}
          className="absolute transform -rotate-90"
        >
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="text-muted/30"
          />
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className={cn("transition-all duration-1000 ease-out", colorClass)}
          />
        </svg>
        <div className={cn("absolute font-bold text-foreground", sizes[size].text)}>
          {score}%
        </div>
      </div>
      {label && (
        <span className="mt-3 text-sm font-medium text-muted-foreground text-center">
          {label}
        </span>
      )}
    </div>
  );
}
