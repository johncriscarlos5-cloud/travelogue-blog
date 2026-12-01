import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import type { MediaItem } from '../data/mediaCollection';

interface LightboxModalProps {
  items: MediaItem[];
  activeItem: MediaItem | null;
  onClose: () => void;
  onSelect: (item: MediaItem) => void;
}

export function LightboxModal({ items, activeItem, onClose, onSelect }: LightboxModalProps) {
  const [mediaError, setMediaError] = useState(false);

  useEffect(() => {
    setMediaError(false);
  }, [activeItem?.id]);

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const currentIndex = items.findIndex((entry) => entry.id === activeItem.id);
        const nextIndex = (currentIndex + 1) % items.length;
        onSelect(items[nextIndex]);
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = items.findIndex((entry) => entry.id === activeItem.id);
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onSelect(items[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeItem, items, onClose, onSelect]);

  if (!activeItem) return null;

  const currentIndex = items.findIndex((entry) => entry.id === activeItem.id);
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <span className="font-mono tabular-nums text-white">
            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-white truncate">{activeItem.title}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline text-slate-400">{activeItem.location}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen viewer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Close</span>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous item"
          className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex max-h-full max-w-5xl flex-col items-center justify-center">
          {mediaError ? (
            <div className="flex h-80 w-96 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
              <ImageOff className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="text-base font-medium text-white">{activeItem.title}</p>
              <p className="text-xs text-slate-400">Unable to render this media frame in the current browser.</p>
            </div>
          ) : activeItem.kind === 'video' ? (
            <video
              key={activeItem.src}
              src={activeItem.src}
              poster={activeItem.posterSrc}
              controls
              autoPlay
              playsInline
              onError={() => setMediaError(true)}
              className="max-h-[70vh] w-auto max-w-full rounded-xl border border-white/10 bg-black shadow-2xl"
            />
          ) : (
            <img
              key={activeItem.src}
              src={activeItem.src}
              alt={`${activeItem.title} — ${activeItem.subtitle}`}
              referrerPolicy="no-referrer"
              onError={() => setMediaError(true)}
              className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
          )}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next item"
          className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="border-t border-white/10 bg-slate-950/80 px-6 py-4">
        <div className="mx-auto flex max-w-4xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-sm text-slate-200 leading-relaxed">{activeItem.notes}</p>
          <div className="flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap shrink-0">
            <span>{activeItem.lighting}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{activeItem.aspect}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
