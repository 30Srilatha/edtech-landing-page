export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 mt-20">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-white text-2xl font-bold mb-4">
            EduAI
          </h2>

          <p>
            Build your future with AI-powered learning and modern technologies.
          </p>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Courses</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-4">
            Contact
          </h3>

          <p>Email: support@eduai.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <div className="text-center mt-10 border-t border-gray-700 pt-6">
        © 2026 EduAI. All rights reserved.
      </div>

    </footer>
  );
}