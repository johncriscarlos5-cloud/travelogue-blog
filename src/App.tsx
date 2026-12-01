import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Expand, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BlogSection } from './components/BlogSection';
import { LightboxModal } from './components/LightboxModal';
import { MediaCard } from './components/MediaCard';
import { MEDIA_COLLECTION, type MediaCategory, type MediaItem } from './data/mediaCollection';

type FilterValue = 'all' | MediaCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Media' },
  { value: 'portraits', label: 'Portraits' },
  { value: 'landscapes', label: 'Landscapes' },
  { value: 'motion', label: 'Motion' },
];

const HERO_ITEM = MEDIA_COLLECTION[0];
const MOTION_ITEM = MEDIA_COLLECTION.find((item) => item.kind === 'video') ?? MEDIA_COLLECTION[3];

export default function App() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<MediaItem | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return MEDIA_COLLECTION;
    return MEDIA_COLLECTION.filter((item) => item.category === filter);
  }, [filter]);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Zone 3-part Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#overview"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Lakbay Archive
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#blog"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Blog
            </a>
            <a
              href="#gallery"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#motion"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Motion
            </a>
            <a
              href="#sequence"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sequence
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveLightboxItem(MEDIA_COLLECTION[0])}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Viewer</span>
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Split-Screen Hero */}
        <section id="overview" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-500">
                  Field Series · Lakefront &amp; Highland Valley
                </p>
                <h1
                  style={{ textWrap: 'balance' }}
                  className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-900"
                >
                  Sunlit Pines, Open Pastures &amp; Lakeside Air
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">
                  A curated sequence of five still frames and one road motion clip captured across open lakeside meadows,
                  shaded pine groves, and grazing valley pastures under clear midday skies.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#blog"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read the Blog</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse Gallery</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveLightboxItem(MOTION_ITEM)}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>Watch Ride Clip</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setActiveLightboxItem(HERO_ITEM)}
                aria-label="Inspect Lakeside Windbreaker portrait in fullscreen viewer"
                className="group relative block h-[460px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left lg:h-full lg:min-h-[540px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {heroImageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                    <span className="text-base font-semibold text-slate-800">{HERO_ITEM.title}</span>
                    <span className="mt-1 text-sm text-slate-500">{HERO_ITEM.location}</span>
                  </div>
                ) : (
                  <img
                    src={HERO_ITEM.src}
                    alt={`${HERO_ITEM.title} — ${HERO_ITEM.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <span className="font-mono tabular-nums">01 / 06</span>
                      <span aria-hidden="true">·</span>
                      <span>{HERO_ITEM.location}</span>
                    </div>
                    <p className="mt-1 text-lg font-semibold tracking-tight">{HERO_ITEM.title}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shrink-0">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* 4-column Summary Strip below hero split */}
          <div className="mt-12 grid grid-cols-2 border-y border-slate-200 md:grid-cols-4">
            <div className="py-5 pr-4 border-b border-r border-slate-200 md:border-b-0">
              <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">05</p>
              <p className="mt-1 text-xs text-slate-500">Still Photographs</p>
            </div>
            <div className="py-5 pl-4 md:px-6 border-b border-slate-200 md:border-b-0 md:border-r">
              <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">01</p>
              <p className="mt-1 text-xs text-slate-500">Road Motion Clip</p>
            </div>
            <div className="py-5 pr-4 md:px-6 border-r border-slate-200">
              <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">04</p>
              <p className="mt-1 text-xs text-slate-500">Terrain Vantage Points</p>
            </div>
            <div className="py-5 pl-4 md:pl-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">3:4 &amp; 16:9</p>
              <p className="mt-1 text-xs text-slate-500">Unaltered Natural Aspect</p>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-slate-200 bg-slate-50 py-3.5 text-xs font-medium tracking-wide text-slate-500"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            <span>Lakeside Windbreaker</span>
            <span>·</span>
            <span>Twin Pines Overlook</span>
            <span>·</span>
            <span>Open Meadow Pause</span>
            <span>·</span>
            <span>Valley Road &amp; Grazing Herd</span>
            <span>·</span>
            <span>Cumulus Over the Fence Line</span>
            <span>·</span>
            <span>Afternoon Through the Pines</span>
            <span>·</span>
            <span>Lakeside Windbreaker</span>
            <span>·</span>
            <span>Twin Pines Overlook</span>
            <span>·</span>
            <span>Open Meadow Pause</span>
            <span>·</span>
            <span>Valley Road &amp; Grazing Herd</span>
            <span>·</span>
            <span>Cumulus Over the Fence Line</span>
            <span>·</span>
            <span>Afternoon Through the Pines</span>
            <span>·</span>
          </div>
        </div>

        {/* Blog Journal Entries */}
        <BlogSection onSelectMedia={setActiveLightboxItem} />

        {/* Filterable Media Gallery */}
        <section id="gallery" className="border-t border-slate-200 mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Complete Contact Sheet</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
                Selected Frames &amp; Motion
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter media by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    aria-pressed={isActive}
                    className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MediaCard key={item.id} item={item} onSelect={setActiveLightboxItem} />
            ))}
          </div>
        </section>

        {/* Dedicated Motion Reel Feature */}
        <section id="motion" className="border-y border-slate-200 bg-slate-50/70">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
                  {videoError ? (
                    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-slate-900 p-8 text-center text-white">
                      <p className="text-base font-medium">{MOTION_ITEM.title}</p>
                      <p className="text-xs text-slate-400">
                        Video playback is unavailable in this environment. Open in viewer or inspect stills below.
                      </p>
                    </div>
                  ) : (
                    <video
                      ref={videoRef}
                      src={MOTION_ITEM.src}
                      poster={MOTION_ITEM.posterSrc}
                      muted={isMuted}
                      loop
                      playsInline
                      controls
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onError={() => setVideoError(true)}
                      className="aspect-video w-full object-cover"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums text-slate-700">04</span>
                  <span aria-hidden="true">·</span>
                  <span>Motion Study</span>
                  <span aria-hidden="true">·</span>
                  <span>{MOTION_ITEM.location}</span>
                </div>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900"
                >
                  {MOTION_ITEM.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{MOTION_ITEM.notes}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleVideoPlayback}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Pause Clip</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Play Clip</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleVideoMute}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        <span>Unmute Audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                        <span>Mute Audio</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveLightboxItem(MOTION_ITEM)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Expand className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sequence & Field Notes List */}
        <section id="sequence" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Frame Index</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
                Sequence &amp; Field Notes
              </h2>
            </div>
            <p className="text-sm text-slate-500">Select any entry to inspect the full uncropped frame.</p>
          </div>

          <div className="divide-y divide-slate-200">
            {MEDIA_COLLECTION.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-5">
                  <button
                    type="button"
                    onClick={() => setActiveLightboxItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {item.kind === 'video' ? (
                      <img
                        src={item.posterSrc}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${item.framingClass}`}
                      />
                    )}
                  </button>

                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums text-slate-800">{item.indexLabel}.</span>
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.lighting}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.notes}</p>
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveLightboxItem(item)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Frame</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p className="font-medium text-slate-800">Lakbay Archive · Lakeside &amp; Highland Visual Journal</p>
          <div className="flex items-center gap-6">
            <a href="#blog" className="hover:text-slate-900 transition-colors">
              Blog
            </a>
            <a href="#gallery" className="hover:text-slate-900 transition-colors">
              Gallery
            </a>
            <a href="#motion" className="hover:text-slate-900 transition-colors">
              Motion
            </a>
            <a href="#overview" className="hover:text-slate-900 transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        items={MEDIA_COLLECTION}
        activeItem={activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
        onSelect={(item) => setActiveLightboxItem(item)}
      />
    </div>
  );
}
