import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Heart } from 'lucide-react';
import CelebrationOverlay from './CelebrationOverlay';

export default function ValentineProposalPage() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showCelebration, setShowCelebration] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [hasPositioned, setHasPositioned] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoClick = () => {
    if (!noButtonRef.current || !containerRef.current) return;

    const button = noButtonRef.current;
    const container = containerRef.current;
    const buttonRect = button.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // Calculate available space
    const maxX = containerRect.width - buttonRect.width - 32; // 32px padding
    const maxY = containerRect.height - buttonRect.height - 32;

    // Generate random position
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
    setHasPositioned(true);
  };

  const handleYesClick = () => {
    setShowCelebration(true);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Keep celebration visible for a bit longer
    setTimeout(() => setShowCelebration(false), 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div
          ref={containerRef}
          className="relative w-full max-w-2xl min-h-[500px] flex flex-col items-center justify-center gap-12"
        >
          {/* Question */}
          <div className="text-center space-y-4 px-4">
            <div className="flex justify-center mb-6">
              <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
              Will u be my valentine
            </h1>
            <p className="text-lg md:text-xl text-rose-500/80 dark:text-rose-300/80">
              Choose wisely... 💕
            </p>
          </div>

          {/* Buttons Container */}
          <div className="relative w-full flex items-center justify-center gap-6 min-h-[80px]">
            {/* Yes Button - Static */}
            <Button
              onClick={handleYesClick}
              size="lg"
              className="bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              Yes! 💖
            </Button>

            {/* No Button - Floating */}
            <Button
              ref={noButtonRef}
              onClick={handleNoClick}
              variant="outline"
              size="lg"
              className={`font-semibold text-xl px-12 py-6 rounded-full border-2 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/50 shadow-md transition-all duration-500 ease-out ${
                hasPositioned ? 'absolute' : ''
              }`}
              style={
                hasPositioned
                  ? {
                      left: `${noButtonPosition.x}px`,
                      top: `${noButtonPosition.y}px`,
                    }
                  : {}
              }
            >
              No 😢
            </Button>
          </div>

          {/* Hint text */}
          <p className="text-sm text-rose-400/60 dark:text-rose-500/60 text-center italic">
            (Hint: The "No" button is shy... it might run away!)
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-rose-400/60 dark:text-rose-500/60">
        <p>
          © 2026. Built with <Heart className="inline w-4 h-4 fill-rose-400 text-rose-400" /> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-rose-500 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Celebration Overlay */}
      {showCelebration && <CelebrationOverlay />}

      {/* Success Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950 dark:to-pink-950 border-2 border-rose-200 dark:border-rose-800">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-rose-600 dark:text-rose-400 text-center flex items-center justify-center gap-2">
              <Heart className="w-8 h-8 fill-rose-500 text-rose-500 animate-pulse" />
              Yay! 🎉
              <Heart className="w-8 h-8 fill-rose-500 text-rose-500 animate-pulse" />
            </DialogTitle>
            <DialogDescription className="text-center text-lg pt-4 text-rose-700 dark:text-rose-300 leading-relaxed">
              love u my billu can't wait to celebrate with u
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button
              onClick={handleCloseModal}
              className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-2 rounded-full"
            >
              Close 💕
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
