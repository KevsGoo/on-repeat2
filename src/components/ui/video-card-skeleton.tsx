"use client"

export function VideoCardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="aspect-[9/16] w-full overflow-hidden rounded-xl bg-white/5"
        >
          <div className="h-full w-full animate-shimmer bg-gradient-to-b from-white/[0.03] via-white/[0.06] to-white/[0.03] bg-[length:200%_100%]" />
        </div>
      ))}
    </div>
  )
}

export function VideoCardError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 rounded-full bg-white/5 p-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="h-10 w-10 text-white/30"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>
      <p className="font-archivo text-sm uppercase tracking-widest text-white/40 mb-6">
        Error loading videos
      </p>
      <button
        onClick={onRetry}
        className="group relative overflow-hidden rounded-full border border-white/20 px-8 py-3 font-archivo text-xs uppercase tracking-widest text-white/60 transition-all hover:border-white/40 hover:text-white"
      >
        <span className="relative z-10">Try again</span>
        <div className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-300 group-hover:translate-x-0" />
      </button>
    </div>
  )
}

export function VideoEmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 rounded-full bg-white/5 p-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="h-10 w-10 text-white/20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
          />
        </svg>
      </div>
      <p className="font-archivo text-sm uppercase tracking-widest text-white/30">
        No videos yet
      </p>
    </div>
  )
}
