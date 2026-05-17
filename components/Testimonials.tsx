export default function Testimonials() {
  return (
    <section className="bg-slate-950 text-white py-20 px-6">

      <h2 className="text-4xl font-bold text-center mb-12">
        What Students Say
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        <div className="bg-slate-800 p-6 rounded-2xl hover:scale-105 transition-all">

          <p className="text-gray-300">
            "Amazing platform for learning modern technologies. The teaching style is very easy to understand, 
            and the projects helped me improve my practical skills. I gained confidence in web development and learned many industry-relevant tools. 
            Highly recommended for students who want to grow their careers."
          </p>

          <h3 className="mt-4 text-xl font-bold">
            Rahul
          </h3>

        </div>

        <div className="bg-slate-800 p-6 rounded-2xl hover:scale-105 transition-all">

          <p className="text-gray-300">
            "The courses are well-structured and very informative. The mentors are supportive and explain every concept clearly with practical examples. I improved my coding skills and gained hands-on experience through real-time projects. 
            It was a great learning experience overall."
          </p>

          <h3 className="mt-4 text-xl font-bold">
            Sneha
          </h3>

        </div>

        <div className="bg-slate-800 p-6 rounded-2xl hover:scale-105 transition-all">

          <p className="text-gray-300">
            "A perfect platform for beginners and students who want to learn modern technologies. The assignments and projects helped me understand concepts deeply and build confidence. 
            I also learned how to work on industry-level applications. Highly recommended for skill development."
          </p>

          <h3 className="mt-4 text-xl font-bold">
            Arjun
          </h3>

        </div>

      </div>

    </section>
  );
}