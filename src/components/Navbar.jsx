import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Menu", "About", "Reviews", "Contact"];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">Foodie</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-gray-700 hover:text-orange-500 font-medium"
            >
              {link}
            </a>
          ))}
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
            Order Now
          </button>
        </div>

        {/* Mobile Icon */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-3">
          {links.map((link) => (
            <a key={link} href="#" className="block text-gray-700">
              {link}
            </a>
          ))}
          <button className="w-full bg-orange-500 text-white py-2 rounded-full">
            Order Now
          </button>
        </div>
      )}
    </nav>
  );
}
