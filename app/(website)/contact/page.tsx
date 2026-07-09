"use client";

import { useRouter } from "next/navigation";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function ContactPage() {
  const router = useRouter();

  return (
    <div className="container mx-auto px-6 py-16">
      {/* Hero */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-400">
          Contact EstateHub
        </span>

        <h1 className="mt-6 text-5xl font-bold text-white">
          Need Help Finding Your Dream Home?
        </h1>

        <p className="mt-5 text-lg text-gray-300">
          Whether you re buying, renting, or investing, our team is ready to
          answer your questions and help you find the perfect property.
        </p>
      </div>

      {/* Main CTA */}
      <div className="mb-12 rounded-3xl border border-blue-500/20 bg-linear-to-r from-blue-600/20 to-cyan-500/20 p-10 backdrop-blur-xl">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div>
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>

            <h2 className="text-3xl font-bold text-white">
              Chat with an Agent
            </h2>

            <p className="mt-3 max-w-xl text-gray-300">
              Get instant answers about properties, pricing, availability,
              bookings, and schedule property visits directly with our real
              estate agents.
            </p>
          </div>

          <Button
            onClick={() => router.push("/messages")}
            className="rounded-xl px-8 py-6 text-lg"
          >
            Start Chat
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-600/20">
            <Phone className="text-green-400" />
          </div>

          <h3 className="text-xl font-semibold text-white">Call Us</h3>

          <p className="mt-2 text-gray-300">
            Speak directly with our support team.
          </p>

          <p className="mt-6 text-lg font-semibold text-white">
            +20 100 000 0000
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/20">
            <Mail className="text-red-400" />
          </div>

          <h3 className="text-xl font-semibold text-white">Email</h3>

          <p className="mt-2 text-gray-300">
            Send us your questions anytime.
          </p>

          <p className="mt-6 text-lg font-semibold text-white">
            support@estatehub.com
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-600/20">
            <Clock className="text-yellow-400" />
          </div>

          <h3 className="text-xl font-semibold text-white">Working Hours</h3>

          <p className="mt-2 text-gray-300">
            Monday - Friday
          </p>

          <p className="mt-6 text-lg font-semibold text-white">
            9:00 AM - 6:00 PM
          </p>
        </div>
      </div>

      {/* Contact Form + Office */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">
          <h2 className="mb-6 text-2xl font-bold text-white">
            Send us a Message
          </h2>

          <form className="space-y-5">
            <Input
              label="Full Name"
              placeholder="Enter your name"
            />

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
            />

            <Input
              label="Subject"
              placeholder="Property inquiry"
            />

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-white/20 bg-white/10 p-4 text-white outline-none transition focus:border-blue-500"
              />
            </div>

            <Button className="w-full rounded-xl py-6">
              Send Message
            </Button>
          </form>
        </div>

        {/* Office */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20">
              <MapPin className="text-blue-400" />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Visit Our Office
            </h2>

            <p className="mt-4 text-gray-300">
              EstateHub Headquarters
            </p>

            <p className="text-gray-300">
              Cairo, Egypt
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/20">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Cairo,Egypt&output=embed"
              className="h-87.5 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-16 rounded-3xl border border-white/20 bg-white/10 p-10 backdrop-blur-xl">
        <h2 className="mb-8 text-center text-3xl font-bold text-white">
          Frequently Asked Questions
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-white">
              How can I schedule a property visit?
            </h3>

            <p className="mt-2 text-gray-300">
              Open the property page and click  Book a Visit  or chat directly
              with the listing agent.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">
              How do I contact an agent?
            </h3>

            <p className="mt-2 text-gray-300">
              Use the real-time chat feature to speak with an agent instantly.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Can I save my favorite properties?
            </h3>

            <p className="mt-2 text-gray-300">
              Yes, simply click the heart icon on any property after logging in.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Do you support property bookings?
            </h3>

            <p className="mt-2 text-gray-300">
              Yes, you can request a property visit directly from the property
              details page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}