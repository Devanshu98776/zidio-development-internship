import { useState } from "react";

export default function Header({ onMenuClick }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="flex items-center justify-between bg-white shadow px-4 py-3 w-full">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button onClick={onMenuClick} className="md:hidden text-xl">
          ☰
        </button>

        <div className="text-xl font-bold">Dashboard</div>
      </div>

      <div className="relative">
        <button
          className="flex items-center gap-2"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <img
            src="https://i.pravatar.cc/30"
            alt="user"
            className="w-8 h-8 rounded-full"
          />
          <span className="hidden sm:inline font-medium">Suraj</span>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow z-10">
            <a href="#" className="block px-4 py-2 hover:bg-gray-100">Profile</a>
            <a href="#" className="block px-4 py-2 hover:bg-gray-100">Settings</a>
            <button
              onClick={() => {
                localStorage.removeItem('token');
                window.location.href = '/';
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
