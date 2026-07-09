import { Home } from "lucide-react";

export function PropertyCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl bg-white/10 border border-white/10">
      <div className="h-72 bg-white/10" />

      <div className="space-y-4 p-6">
        <div className="h-6 w-3/4 rounded bg-white/10" />
        <div className="h-4 w-1/2 rounded bg-white/10" />

        <div className="flex justify-between">
          <div className="h-4 w-20 rounded bg-white/10" />
          <div className="h-4 w-20 rounded bg-white/10" />
        </div>

        <div className="h-8 w-32 rounded bg-white/10" />
      </div>
    </div>
  );
}


export function EmptySection() {
  return (
    <section className="py-24">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="mb-6 rounded-full bg-white/10 p-6">
          <Home/>
        </div>

        <h3 className="text-3xl font-bold text-white">
          No Properties Found
        </h3>

        <p className="mt-3 max-w-md text-gray-400">
          We couldn t find any properties matching your search.
          Try changing the filters.
        </p>
      </div>
    </section>
  );
}
