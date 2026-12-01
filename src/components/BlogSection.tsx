import { useState } from 'react';
import { Check, Expand, Link2, Play } from 'lucide-react';
import { BLOG_POSTS, getMediaById, type BlogPost } from '../data/blogPosts';
import type { MediaItem } from '../data/mediaCollection';

interface BlogSectionProps {
  onSelectMedia: (item: MediaItem) => void;
}

export function BlogSection({ onSelectMedia }: BlogSectionProps) {
  const [activePostId, setActivePostId] = useState<string>(BLOG_POSTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePost: BlogPost =
    BLOG_POSTS.find((post) => post.id === activePostId) ?? BLOG_POSTS[0];

  const handleCopyLink = async (postId: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#blog`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(postId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === postId ? null : current));
      }, 2000);
    } catch {
      setCopiedId(postId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === postId ? null : current));
      }, 2000);
    }
  };

  return (
    <section id="blog" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Field Journal</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
            Stories Behind the Frames
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Blog entries"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 self-start lg:self-auto"
        >
          {BLOG_POSTS.map((post) => {
            const isSelected = post.id === activePost.id;
            return (
              <button
                key={post.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePostId(post.id)}
                className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {post.entryNumber}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Sidebar: Entry Directory */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 flex flex-col gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500">All Journal Entries</p>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {BLOG_POSTS.map((post) => {
                  const isCurrent = post.id === activePost.id;
                  const cover = getMediaById(post.coverMediaId);
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => setActivePostId(post.id)}
                      className={`group flex w-full items-start gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        isCurrent ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        <img
                          src={cover.kind === 'video' ? cover.posterSrc : cover.src}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full ${cover.framingClass}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono tabular-nums text-slate-700">
                            {post.entryNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <p
                          className={`mt-1 text-sm font-semibold leading-snug ${
                            isCurrent ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'
                          }`}
                        >
                          {post.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-medium text-slate-500">Current Entry Details</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-2.5">
                  <dt className="text-slate-500">Location</dt>
                  <dd className="font-medium text-slate-900 text-right">{activePost.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-2.5">
                  <dt className="text-slate-500">Series</dt>
                  <dd className="font-medium text-slate-900 text-right">{activePost.publishedLabel}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500">Reading Time</dt>
                  <dd className="font-mono text-xs tabular-nums text-slate-900">{activePost.readTime}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => void handleCopyLink(activePost.id)}
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap"
              >
                {copiedId === activePost.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Copy Article Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Article Prose + Inline Media */}
        <article className="lg:col-span-8">
          <header className="border-b border-slate-200 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono tabular-nums text-slate-800">{activePost.entryNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.author}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
            </div>

            <h3
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-slate-900"
            >
              {activePost.title}
            </h3>

            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              {activePost.subtitle}
            </p>
          </header>

          <div className="mt-8 space-y-7">
            {activePost.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h4
                    key={`${activePost.id}-h-${index}`}
                    className="pt-3 font-display text-2xl font-semibold tracking-tight text-slate-900"
                  >
                    {block.text}
                  </h4>
                );
              }

              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={`${activePost.id}-q-${index}`}
                    className="my-8 border-y border-slate-200 py-6"
                  >
                    <p className="max-w-[62ch] text-lg font-medium leading-relaxed text-slate-900">
                      “{block.text}”
                    </p>
                    {block.attribution && (
                      <footer className="mt-3 text-xs text-slate-500">{block.attribution}</footer>
                    )}
                  </blockquote>
                );
              }

              if (block.type === 'media' && block.mediaId) {
                const media = getMediaById(block.mediaId);
                return (
                  <figure key={`${activePost.id}-m-${index}`} className="my-8">
                    <button
                      type="button"
                      onClick={() => onSelectMedia(media)}
                      aria-label={`Open ${media.title} in fullscreen viewer`}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      {media.kind === 'video' ? (
                        <div className="relative aspect-video w-full bg-slate-950">
                          <video
                            src={media.src}
                            poster={media.posterSrc}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="h-full w-full object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                          <div className="pointer-events-none absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm">
                            <Play className="h-4 w-4 fill-slate-900 ml-0.5" aria-hidden="true" />
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`relative w-full overflow-hidden ${
                            media.aspect === '4:3' ? 'aspect-[4/3]' : 'aspect-[4/5] max-h-[580px]'
                          }`}
                        >
                          <img
                            src={media.src}
                            alt={`${media.title} — ${block.caption ?? media.subtitle}`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className={`h-full w-full ${media.framingClass} transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
                          />
                          <div className="pointer-events-none absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </div>
                        </div>
                      )}
                    </button>
                    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500">
                      <span>{block.caption ?? media.subtitle}</span>
                      <span className="font-mono tabular-nums text-slate-400">
                        Frame {media.indexLabel} · {media.location}
                      </span>
                    </figcaption>
                  </figure>
                );
              }

              return (
                <p
                  key={`${activePost.id}-p-${index}`}
                  className="max-w-[68ch] text-base leading-[1.75] text-slate-700"
                >
                  {block.text}
                </p>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
