"use client";

import CountUp from "react-countup";

export function Statistics() {
  return (
    <section className="py-24">

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-5xl font-bold text-blue-500">
            <CountUp end={25000}/>
          </h2>

          <p>Properties</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-500">
            <CountUp end={8000}/>
          </h2>

          <p>Customers</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-500">
            <CountUp end={500}/>
          </h2>

          <p>Agents</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-500">
            <CountUp end={20}/>
          </h2>

          <p>Cities</p>
        </div>

      </div>
    </section>
  );
}