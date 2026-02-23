import { Swords, Move, Zap } from 'lucide-react';

interface GameInstructionsProps {
  onStart: () => void;
}

export default function GameInstructions({ onStart }: GameInstructionsProps) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-b from-[oklch(0.1_0.08_280)] to-[oklch(0.05_0.1_280)]">
      <div className="max-w-2xl mx-auto p-8">
        <div className="bg-[oklch(0.15_0.08_280)] border-4 border-[oklch(0.5_0.2_280)] rounded-2xl p-12 shadow-2xl">
          <h1 className="text-6xl font-bold text-center text-[oklch(0.85_0.25_280)] mb-4 drop-shadow-lg">
            NINJA SHADOW
          </h1>
          <p className="text-center text-[oklch(0.7_0.15_280)] mb-8 text-lg">
            Master the shadows and defeat your enemies
          </p>

          <div className="space-y-6 mb-10">
            <div className="flex items-start gap-4 bg-[oklch(0.2_0.05_280)] p-4 rounded-lg border border-[oklch(0.4_0.15_280)]">
              <Move className="w-8 h-8 text-[oklch(0.7_0.25_280)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[oklch(0.9_0.1_280)] mb-2">MOVEMENT</h3>
                <p className="text-[oklch(0.7_0.15_280)]">
                  <span className="font-semibold">Arrow Keys</span> or <span className="font-semibold">WASD</span> to move left/right
                  <br />
                  <span className="font-semibold">Space</span> or <span className="font-semibold">Up Arrow</span> to jump
                  <br />
                  Jump against walls to wall slide and wall jump!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-[oklch(0.2_0.05_280)] p-4 rounded-lg border border-[oklch(0.4_0.15_280)]">
              <Swords className="w-8 h-8 text-[oklch(0.7_0.25_280)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[oklch(0.9_0.1_280)] mb-2">COMBAT</h3>
                <p className="text-[oklch(0.7_0.15_280)]">
                  <span className="font-semibold">Z Key</span> or <span className="font-semibold">Left Click</span> to attack
                  <br />
                  Chain attacks together to build combos for more damage!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-[oklch(0.2_0.05_280)] p-4 rounded-lg border border-[oklch(0.4_0.15_280)]">
              <Zap className="w-8 h-8 text-[oklch(0.7_0.25_280)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[oklch(0.9_0.1_280)] mb-2">OBJECTIVE</h3>
                <p className="text-[oklch(0.7_0.15_280)]">
                  Defeat enemies, avoid hazards, and reach the glowing purple goal!
                  <br />
                  Watch out for spike traps and enemy guards!
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full px-8 py-5 bg-gradient-to-r from-[oklch(0.5_0.25_280)] to-[oklch(0.6_0.25_270)] text-white font-bold text-2xl rounded-lg hover:from-[oklch(0.6_0.25_280)] hover:to-[oklch(0.7_0.25_270)] transition-all duration-300 shadow-lg hover:shadow-[oklch(0.5_0.25_280)]/50 hover:scale-105"
          >
            START GAME
          </button>
        </div>

        <footer className="mt-8 text-center text-[oklch(0.6_0.1_280)] text-sm">
          <p>
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'ninja-shadow'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[oklch(0.7_0.2_280)] hover:text-[oklch(0.8_0.25_280)] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} Ninja Shadow</p>
        </footer>
      </div>
    </div>
  );
}
