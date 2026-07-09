import { HomeIcon, LocationEdit, MessageCircle, Search } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen border border-white/20 bg-white/10 backdrop-blur-xl text-white">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm text-blue-400">
            About EstateHub
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            Find Your Perfect Property with Confidence
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            EstateHub is a modern real estate platform designed to simplify the
            process of buying, selling, and renting properties. We connect
            property seekers with trusted agents through an intuitive, fast, and
            secure experience.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="mb-4 text-2xl font-semibold">Our Mission</h2>
          <p className="text-gray-300 leading-7">
            To make property searching easier by providing accurate listings,
            trusted agents, and seamless communication in one platform.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="mb-4 text-2xl font-semibold">Our Vision</h2>
          <p className="text-gray-300 leading-7">
            To become the leading real estate marketplace by delivering a
            transparent, reliable, and user-friendly experience for buyers,
            sellers, renters, and agents.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="mb-4 text-2xl font-semibold">Our Values</h2>
          <p className="text-gray-300 leading-7">
            Transparency, trust, innovation, and customer satisfaction are at
            the heart of everything we build.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
          <h2 className="text-3xl font-bold">Why Choose EstateHub?</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-3 text-4xl">
                <HomeIcon />
              </div>
              <h3 className="font-semibold">Verified Listings</h3>
              <p className="mt-2 text-sm text-gray-400">
                Browse quality properties with accurate information.
              </p>
            </div>

            <div>
              <div className="mb-3 text-4xl">
                <MessageCircle />
              </div>
              <h3 className="font-semibold">Instant Messaging</h3>
              <p className="mt-2 text-sm text-gray-400">
                Connect directly with property owners and agents.
              </p>
            </div>

            <div>
              <div className="mb-3 text-4xl">
                <Search />
              </div>
              <h3 className="font-semibold">Smart Search</h3>
              <p className="mt-2 text-sm text-gray-400">
                Find properties using powerful filters and search tools.
              </p>
            </div>

            <div>
              <div className="mb-3 text-4xl">
                <LocationEdit />
              </div>
              <h3 className="font-semibold">Location Insights</h3>
              <p className="mt-2 text-sm text-gray-400">
                Explore neighborhoods before making your decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Start Your Property Journey Today
          </h2>

          <p className="mt-6 text-gray-300 leading-8">
            Whether you re searching for your dream home, looking to rent, or
            selling your property, EstateHub provides everything you need in one
            place.
          </p>
        </div>
      </section>
    </main>
  );
}
