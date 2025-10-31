import React from "react";

const Hero = () => {
  return (
    <section className="bg-[#1c1d1f] text-white text-center py-24 px-6">
      <p className="text-orange-400 text-sm uppercase tracking-wide">
        Restricted by opportunities?
      </p>
      <h1 className="text-5xl font-bold mt-3 leading-snug">
        Get the tech career you deserve. <br /> Faster.
      </h1>
      <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
        Structured coding courses that help you learn faster with confidence.
      </p>

      <button className="mt-8 bg-orange-500 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-orange-600 transition">
        Explore Offerings ⬇️
      </button>
    </section>
  );
};

export default Hero;