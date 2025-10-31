import React from "react";

const courses = [
  { title: "Data Structures & Algorithms", desc: "Master problem-solving and coding interviews." },
  { title: "Full Stack Web Development", desc: "Become a complete web developer using MERN stack." },
  { title: "Machine Learning", desc: "Learn ML concepts, algorithms, and projects." },
  { title: "Competitive Programming", desc: "Sharpen your coding skills with contests and problems." },
];

const Courses = () => {
  return (
    <section id="courses" className="bg-gray-800 py-16 px-8">
      <h2 className="text-3xl font-bold text-center mb-10">Top Courses</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {courses.map((course, i) => (
          <div key={i} className="bg-gray-700 p-6 rounded-xl hover:shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-orange-400 mb-3">{course.title}</h3>
            <p className="text-gray-300">{course.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;