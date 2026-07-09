import Link from "next/link";
import Button from "../ui/button";

export function CTA() {
  return (
    <section className="py-24">

      <div className="max-w-5xl mx-auto rounded-3xl bg-blue-600 p-14 text-center">

        <h2 className="text-5xl font-bold text-white">
          Ready to Find Your Dream Home?
        </h2>

        <p className="mt-6 text-blue-100">
          Browse thousands of verified listings today.
        </p>

        <Link href="/properties">
          <Button className="mt-8 bg-white text-blue-600">
            Explore Properties
          </Button>
        </Link>

      </div>

    </section>
  );
}