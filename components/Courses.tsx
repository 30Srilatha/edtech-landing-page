const courses = [
  {
    title: "Full Stack Development",
    desc: "Learn frontend and backend development."
  },
  {
    title: "Data Science",
    desc: "Analyze and visualize data using Python."
  },
  {
    title: "AI & Machine Learning",
    desc: "Build intelligent AI applications."
  }
];

export default function Courses() {
  return (
    <section className="bg-slate-950 text-white py-20 px-6">

      <h2 className="text-4xl font-bold text-center mb-12">
        Popular Courses
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-slate-800 p-6 rounded-2xl hover:-translate-y-2 transition-all"
          >

            <h3 className="text-2xl font-semibold mb-4">
              {course.title}
            </h3>

            <p className="text-gray-300">
              {course.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}