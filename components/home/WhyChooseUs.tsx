import {
  ShieldCheck,
  Award,
  Users,
} from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="py-20">

      <h2 className="text-4xl text-center font-bold">
        Why Choose EstateHub?
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 mt-14">

        <div>
          <ShieldCheck size={60}/>
          <h3>Secure Transactions</h3>
        </div>

        <div>
          <Award size={60}/>
          <h3>Trusted Agents</h3>
        </div>

        <div>
          <Users size={60}/>
          <h3>24/7 Support</h3>
        </div>

      </div>

    </section>
  );
}