import Navbar from "@/components/Navbar";
import Courses from "../components/Courses";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <div className="bg-slate-900 min-h-screen">

      <Navbar />

      <div className="text-white flex flex-col items-center justify-center mt-32">

        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
          Build Skills with EduAI
        </h1>

        <p className="text-gray-300 text-lg mb-6 text-center px-4">
          Learn Full Stack Development, Data Science and AI.
        </p>

        <button className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition-all">
          Get Started
        </button>

      </div>
<Courses/>
<WhyChooseUs/>
<Testimonials/>
<Footer/>
    </div>
  );
}