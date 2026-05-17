export default function Navbar() {
  return (
    <nav className="bg-slate-800 text-white p-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        EduAI
      </h1>

<ul className="hidden md:flex gap-6">    
        <li>Home</li>
        <li>Courses</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="bg-blue-500 px-4 py-2 rounded-lg">
        Join Now
      </button>

    </nav>
  );
}