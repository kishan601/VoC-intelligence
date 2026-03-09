import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SentimentBadgeProps {
  sentiment?: string | null;
}

export function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  if (!sentiment) return <Badge variant="neutral">Unknown</Badge>;
  
  const normalized = sentiment.toLowerCase();
  if (normalized === 'positive') return <Badge variant="positive">Positive</Badge>;
  if (normalized === 'negative') return <Badge variant="negative">Negative</Badge>;
  return <Badge variant="neutral">Neutral</Badge>;
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "positive" | "negative" | "neutral" | "theme";
}

export function Badge({ children, variant = "neutral", className, ...props }: BadgeProps) {
  const variants = {
    positive: "bg-green-100 text-green-800 border-green-200",
    negative: "bg-red-100 text-red-800 border-red-200",
    neutral: "bg-slate-100 text-slate-800 border-slate-200",
    theme: "bg-blue-50 text-blue-700 border-blue-100",
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
