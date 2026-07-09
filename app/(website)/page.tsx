// import { Categories } from "@/components/home/Categories";
// import { CTA } from "@/components/home/CTA";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { Hero } from "@/components/home/hero";
// import { Statistics } from "@/components/home/Statistics";
// import { Testimonials } from "@/components/home/Testimonials";
// import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans ">
      <>
        <Hero />
        {/* <Categories />
        <FeaturedProperties />
        <WhyChooseUs />
        <Statistics />
        <Testimonials />
        <CTA /> */}
         <FeaturedProperties />
      </>
    </div>
  );
}
