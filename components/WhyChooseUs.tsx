import { Award, Users, BookOpen, Briefcase } from "lucide-react";

export default function WhyChooseUs() {

  const features = [
    {
      icon: <Award size={40} />,
      title: "Certified Courses"
    },
    {
      icon: <Users size={40} />,
      title: "Expert Mentors"
    },
    {
      icon: <BookOpen size={40} />,
      title: "Live Projects"
    },
    {
      icon: <Briefcase size={40} />,
      title: "Placement Support"
    },
  ];

  return (
    <section className="bg-slate-900 text-white py-20 px-6">

      <h2 className="text-4xl font-bold text-center mb-12">
        Why Choose Us
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">

        {features.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 p-6 rounded-2xl text-center hover:scale-105 transition-all"
          >

            <div className="flex justify-center mb-4 text-blue-500">
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold">
              {item.title}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}