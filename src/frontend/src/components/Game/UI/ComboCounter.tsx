interface ComboCounterProps {
  combo: number;
}

export default function ComboCounter({ combo }: ComboCounterProps) {
  if (combo === 0) return null;

  return (
    <div className="bg-[oklch(0.2_0.05_280)] rounded-lg p-3 border-2 border-[oklch(0.5_0.2_280)] shadow-lg animate-pulse">
      <div className="text-center">
        <div className="text-4xl font-bold text-[oklch(0.85_0.25_280)] mb-1">
          {combo}x
        </div>
        <div className="text-xs font-semibold text-[oklch(0.7_0.15_280)] uppercase tracking-wider">
          Combo
        </div>
      </div>
    </div>
  );
}
