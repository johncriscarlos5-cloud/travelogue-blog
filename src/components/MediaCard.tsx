import { useState } from 'react';
import { Expand, Film, ImageOff, Play } from 'lucide-react';
import type { MediaItem } from '../data/mediaCollection';

interface MediaCardProps {
  item: MediaItem;
  onSelect: (item: MediaItem) => void;
  featured?: boolean;
}

export function MediaCard({ item, onSelect, featured = false }: MediaCardProps) {
  const [hasError, setHasError] = useState(false);

  const aspectClass = featured
    ? 'aspect-[16/10]'
    : item.aspect === '4:3'
      ? 'aspect-[4/3]'
      : item.aspect === '16:9'
        ? 'aspect-[16/9]'
        : 'aspect-[3/4]';

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`Open ${item.title} in fullscreen viewer`}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-transform duration-200 ease-out group-hover:-translate-y-0.5`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-600">
            <ImageOff className="h-6 w-6 text-slate-400" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-800">{item.title}</span>
            <span className="text-xs text-slate-500">{item.location}</span>
          </div>
        ) : item.kind === 'video' ? (
          <>
            <video
              src={item.src}
              poster={item.posterSrc}
              muted
              loop
              playsInline
              autoPlay
              onError={() => setHasError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide">
                <Film className="h-4 w-4" aria-hidden="true" />
                Motion Clip
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm">
                <Play className="h-4 w-4 fill-slate-900 ml-0.5" aria-hidden="true" />
              </span>
            </div>
          </>
        ) : (
          <>
            <img
              src={item.src}
              alt={`${item.title} — ${item.subtitle}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setHasError(true)}
              className={`h-full w-full ${item.framingClass} transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </div>
          </>
        )}
      </button>

      <div className="mt-3.5 flex flex-col gap-1 px-0.5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-mono tabular-nums text-slate-700">{item.indexLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{item.location}</span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="text-left hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
            >
              {item.title}
            </button>
          </h3>
          <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0">{item.aspect}</span>
        </div>
        <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">{item.subtitle}</p>
      </div>
    </article>
  );
}
