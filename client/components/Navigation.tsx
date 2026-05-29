import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const firstLinks = [
    { href: "/home", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/get-a-house", label: "Get a House" },
  ];

  const lastLinks = [
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F7c87543a995b49799ee7d0cb44861d7c?format=webp&width=800&height=1200"
              alt="KejaZone"
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            {firstLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-light transition-colors ${
                  isActive(link.href)
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Landlords Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-light transition-colors cursor-pointer focus:outline-none ${
                  location.pathname.startsWith("/landlords")
                    ? "text-black font-normal"
                    : "text-gray-600 hover:text-black"
                }`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                Landlords
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                  <Link
                    to="/landlords?type=shops"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm font-light text-gray-600 hover:bg-slate-50 hover:text-black transition-colors"
                  >
                    🏪 Add Shop
                  </Link>
                  <Link
                    to="/landlords?type=tents"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm font-light text-gray-600 hover:bg-slate-50 hover:text-black transition-colors"
                  >
                    ⛺ Add Tent
                  </Link>
                  <Link
                    to="/landlords?type=homes"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm font-light text-gray-600 hover:bg-slate-50 hover:text-black transition-colors"
                  >
                    🏠 Add Home
                  </Link>
                </div>
              )}
            </div>

            {lastLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-light transition-colors ${
                  isActive(link.href)
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-black" />
            ) : (
              <Menu className="w-5 h-5 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {firstLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded text-sm font-light transition-colors ${
                  isActive(link.href)
                    ? "bg-gray-100 text-black"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Landlords Mobile Section */}
            <div className="border-t border-gray-100 pt-2 mt-2">
              <div className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Landlords Portal
              </div>
              <Link
                to="/landlords?type=shops"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-2 rounded text-sm font-light text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
              >
                🏪 Add Shop
              </Link>
              <Link
                to="/landlords?type=tents"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-2 rounded text-sm font-light text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
              >
                ⛺ Add Tent
              </Link>
              <Link
                to="/landlords?type=homes"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-2 rounded text-sm font-light text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
              >
                🏠 Add Home
              </Link>
            </div>

            {lastLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded text-sm font-light transition-colors ${
                  isActive(link.href)
                    ? "bg-gray-100 text-black"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
