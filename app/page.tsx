'use client';

import { useState, useRef, useEffect } from 'react';
import { GiftBox } from '@/components/GiftBox';
import { HeartsBackground } from '@/components/HeartsBackground';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();

  // Keep what you already like; 50 items is fine here
  const loveMessages = Array.from({ length: 50 }, (_, i) => (
    <div
      key={i}
      className="text-4xl md:text-5xl lg:text-6xl font-bold text-pink-600 py-4"
    >
      I LOVE YOU EWURAMA ❤️❤️
    </div>
  ));

  useEffect(() => {
    if (!isOpen || !scrollContainerRef.current) return;

    const scrollContainer = scrollContainerRef.current;

    // “Little speed comes in”:
    // start gently, ramp to a modest speed, then glide.
    const baseSpeed = 200; // px/sec target (was 100)
    const rampUpSeconds = 1.2; // gentle ease-in
    let startTime = performance.now();
    let lastTime = startTime;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
      handleScrollEnd();
      return;
    }

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      const elapsed = (currentTime - startTime) / 1000;
      lastTime = currentTime;

      const easeFactor = Math.min(1, elapsed / rampUpSeconds); // 0 → 1 over rampUpSeconds
      const currentScroll = scrollContainer.scrollTop;
      const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight;

      if (currentScroll >= maxScroll - 1) {
        handleScrollEnd();
        return;
      }

      scrollContainer.scrollTop = currentScroll + baseSpeed * easeFactor * deltaTime;
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isOpen]);

  const handleScrollEnd = () => {
    setFadeOut(true);
    setTimeout(() => setShowFinal(true), 1200);
  };

  const handleOpenGift = () => setIsOpen(true);

  return (
    // Lock the whole page to a single viewport and prevent body scroll
    <div className="relative h-screen overflow-hidden bg-gradient-radial from-pink-200 via-pink-300 to-pink-400">
      <HeartsBackground />

      {/* Grid ensures footer is always visible (row auto) on all screens */}
      <div className="relative z-10 grid h-screen grid-rows-[1fr_auto]">
        <main className="flex items-center justify-center px-4 py-4 overflow-hidden">
          {!isOpen && (
            <div className="flex flex-col items-center gap-6">
              <button
                onClick={handleOpenGift}
                aria-label="Open surprise gift"
                className="focus:outline-none focus:ring-4 focus:ring-pink-500 focus:ring-opacity-50 rounded-lg transition-all hover:scale-105"
              >
                <GiftBox isOpen={false} />
              </button>
              <p className="text-2xl md:text-3xl font-semibold text-pink-700 animate-pulse">
                Click to open the box
              </p>
            </div>
          )}

          {isOpen && !showFinal && (
            <div className="w-full max-w-4xl">
              <div className="mb-6 flex justify-center">
                <GiftBox isOpen />
              </div>

              {/* Self-contained scrolling box, centered vertically, sized so footer stays visible */}
              <div
                ref={scrollContainerRef}
                className={`h-[45vh] md:h-[46vh] lg:h-[48vh] overflow-y-auto scrollbar-thin scrollbar-thumb-pink-500 scrollbar-track-pink-200 bg-white/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 transition-opacity duration-1000 ${
                  fadeOut ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  {loveMessages}
                </div>
              </div>
            </div>
          )}

          {showFinal && (
            <div className="animate-popIn">
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl mx-auto border-4 border-pink-400">
                <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-pink-600 text-center leading-relaxed">
                  🌹 Remember Kwadwo loves you so much Ewurama Golden 🥰🥰 🌹
                </p>
              </div>
            </div>
          )}
        </main>

        <footer className="py-6 text-center">
          <p className="text-sm md:text-base text-pink-800 font-medium">
            Developed by your baby boy Kwadwo 🥰🥰
          </p>
        </footer>
      </div>
    </div>
  );
}
