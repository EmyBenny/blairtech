import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, Check, Copy, Heart, Search } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/portfolioData';

type BlogCategory = 'All' | BlogPost['category'];
const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Engineering',
  'Creator Strategy',
  'Design Systems',
  'Social Analytics',
];

const INITIAL_LIKES: Record<string, number> = {
  'optimistic-mobile-feeds': 142,
  'technical-storytelling-audience': 218,
  'monochrome-contrast-math': 164,
  'retention-curves-first-three-seconds': 195,
};

export const BlogSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sienna-blog-bookmarks');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sienna-blog-likes');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('sienna-blog-bookmarks', JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem('sienna-blog-likes', JSON.stringify(likedIds));
    } catch {}
  }, [likedIds]);

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSaved = !savedOnly || bookmarks.includes(post.id);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesSaved && matchesQuery;
    });
  }, [selectedCategory, savedOnly, searchQuery, bookmarks]);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  if (activePost) {
    const isSaved = bookmarks.includes(activePost.id);
    const isLiked = likedIds.includes(activePost.id);
    const likeCount = (INITIAL_LIKES[activePost.id] || 100) + (isLiked ? 1 : 0);

    return (
      <article className="page-transition mx-auto max-w-3xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setActivePost(null)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Journal</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleLike(activePost.id)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                isLiked
                  ? 'border-blue-600 bg-blue-600/10 text-blue-600 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-400'
                  : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="tabular-nums">{likeCount}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(activePost.id)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isSaved
                  ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">{activePost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{activePost.readTime}</span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
            {activePost.title}
          </h1>

          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {activePost.excerpt}
          </p>
        </header>

        {activePost.coverImage && (
          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <img
              src={activePost.coverImage}
              alt={activePost.coverAlt}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-8">
          {activePost.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="max-w-[68ch] text-base leading-[1.7] text-zinc-700 dark:text-zinc-300"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {activePost.codeSnippet && (
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
              <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                <span className="font-mono text-xs text-zinc-400">
                  {activePost.codeSnippet.filename}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(activePost.codeSnippet!.code)}
                  className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                <code>{activePost.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          <div className="rounded-2xl border border-zinc-200 bg-zinc-100/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              Key Takeaways
            </h3>
            <ul className="mt-3 space-y-2">
              {activePost.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section aria-labelledby="journal-heading" className="space-y-10">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-zinc-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Editorial Journal & Engineering Notes
          </p>
          <h2
            id="journal-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance"
          >
            Writing on Code, Systems & Audience Craft
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Field notes from shipping fast web applications and building organic creator channels.
            Bookmark essays to revisit later.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search essays..."
            aria-label="Search blog essays"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-9 pr-3 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-blue-400"
          />
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter journal essays by topic"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            savedOnly
              ? 'border-blue-600 bg-blue-600/10 text-blue-600 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-400'
              : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
          <span>Saved ({bookmarks.length})</span>
        </button>
      </div>

      {/* Articles List */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center dark:border-zinc-800 dark:bg-zinc-900/60">
          <p className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
            No matching essays found.
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Adjust your category filter, clear search text, or toggle off Saved Only.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setSavedOnly(false);
            }}
            className="mt-4 rounded-lg border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            Show All Essays
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredPosts.map((post) => {
            const isSaved = bookmarks.includes(post.id);
            const isLiked = likedIds.includes(post.id);
            const likeCount = (INITIAL_LIKES[post.id] || 100) + (isLiked ? 1 : 0);

            return (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
              >
                <div>
                  {post.coverImage && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                      <img
                        src={post.coverImage}
                        alt={post.coverAlt}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{post.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                    Read Essay →
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => toggleLike(post.id, e)}
                      aria-label={`Like ${post.title}`}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                        isLiked
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      <span className="tabular-nums">{likeCount}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(post.id, e)}
                      aria-label={`Bookmark ${post.title}`}
                      className={`inline-flex min-h-[34px] items-center justify-center rounded-lg px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                        isSaved
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
