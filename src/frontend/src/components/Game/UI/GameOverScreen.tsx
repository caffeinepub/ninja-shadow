interface GameOverScreenProps {
  onRestart: () => void;
}

export default function GameOverScreen({ onRestart }: GameOverScreenProps) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-[oklch(0.15_0.08_280)] border-4 border-[oklch(0.5_0.2_280)] rounded-2xl p-12 text-center shadow-2xl max-w-md">
        <h1 className="text-6xl font-bold text-[oklch(0.85_0.25_280)] mb-4 drop-shadow-lg">
          GAME OVER
        </h1>
        <p className="text-xl text-[oklch(0.7_0.15_280)] mb-8">
          The shadows have claimed you...
        </p>
        <button
          onClick={onRestart}
          className="px-8 py-4 bg-gradient-to-r from-[oklch(0.5_0.25_280)] to-[oklch(0.6_0.25_270)] text-white font-bold text-lg rounded-lg hover:from-[oklch(0.6_0.25_280)] hover:to-[oklch(0.7_0.25_270)] transition-all duration-300 shadow-lg hover:shadow-[oklch(0.5_0.25_280)]/50 hover:scale-105"
        >
          TRY AGAIN
        </button>
      </div>
    </div>
  );
}
