import React from "react";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 px-8 bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10">What Our Students Say</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <p className="text-gray-300 mb-4">
            "Coding Ninjas changed my life! I landed a job at a top MNC within months."
          </p>
          <h4 className="font-semibold text-orange-400">– Riya Sharma</h4>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <p className="text-gray-300 mb-4">
            "The structured learning and mentors helped me become job-ready fast."
          </p>
          <h4 className="font-semibold text-orange-400">– Arjun Patel</h4>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <p className="text-gray-300 mb-4">
            "The projects and mock interviews were extremely helpful for placements."
          </p>
          <h4 className="font-semibold text-orange-400">– Sneha Verma</h4>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;