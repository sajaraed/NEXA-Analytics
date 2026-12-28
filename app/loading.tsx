export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading workspace"
      className="flex min-h-screen items-center justify-center bg-[#080d18] px-6"
      dir="ltr"
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-[0.2em] text-white">
            NEXA<span className="text-blue-400">.</span>
          </h1>
          <p className="mt-2 text-xs tracking-widest text-gray-400">
            ANALYTICS
          </p>
        </div>

        {/* Spinner */}
        <div className="mb-8 flex justify-center" aria-hidden="true">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute h-14 w-14 animate-spin rounded-full border-[3px] border-white/10 border-t-blue-500 motion-reduce:animate-none" />
            <div className="h-2 w-2 rounded-full bg-blue-400" />
          </div>
        </div>

        {/* Loading skeleton */}
        <div className="space-y-4" aria-hidden="true">
          <div className="mx-auto h-4 w-2/5 animate-pulse rounded-md bg-[#233b63]/60 motion-reduce:animate-none" />

          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 animate-pulse rounded-xl border border-white/5 bg-[#12223c] motion-reduce:animate-none" />
            <div className="h-24 animate-pulse rounded-xl border border-white/5 bg-[#12223c] motion-reduce:animate-none" />
          </div>

          <div className="h-32 animate-pulse rounded-xl border border-white/5 bg-[#12223c] motion-reduce:animate-none" />

          <div className="space-y-3 pt-2">
            <div className="h-3 w-full animate-pulse rounded bg-[#233b63]/50 motion-reduce:animate-none" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-[#233b63]/50 motion-reduce:animate-none" />
            <div className="h-3 w-3/5 animate-pulse rounded bg-[#233b63]/50 motion-reduce:animate-none" />
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          Preparing your workspace...
        </p>
      </div>
    </main>
  );
}
