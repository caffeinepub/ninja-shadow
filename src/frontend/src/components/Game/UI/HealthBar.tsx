interface HealthBarProps {
  current: number;
  max: number;
}

export default function HealthBar({ current, max }: HealthBarProps) {
  const percentage = Math.max(0, Math.min(100, (current / max) * 100));

  return (
    <div className="w-64 bg-[oklch(0.2_0.05_280)] rounded-lg p-2 border-2 border-[oklch(0.4_0.15_280)] shadow-lg">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-bold text-[oklch(0.9_0.1_280)]">HEALTH</span>
        <span className="text-sm font-bold text-[oklch(0.9_0.1_280)]">
          {Math.round(current)}/{max}
        </span>
      </div>
      <div className="w-full h-4 bg-[oklch(0.15_0.05_280)] rounded-full overflow-hidden border border-[oklch(0.3_0.1_280)]">
        <div
          className="h-full transition-all duration-300 ease-out rounded-full"
          style={{
            width: `${percentage}%`,
            background: percentage > 50
              ? 'linear-gradient(90deg, oklch(0.65 0.25 150), oklch(0.75 0.25 140))'
              : percentage > 25
              ? 'linear-gradient(90deg, oklch(0.7 0.25 80), oklch(0.75 0.25 70))'
              : 'linear-gradient(90deg, oklch(0.6 0.25 25), oklch(0.7 0.25 20))',
          }}
        />
      </div>
    </div>
  );
}
