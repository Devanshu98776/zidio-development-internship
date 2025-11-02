import { Link } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  return (
    <aside
      className={`
        bg-gray-100 p-4 w-64 h-full
        absolute z-20 top-[64px] md:static md:block
        ${isOpen ? "block" : "hidden"}
      `}
    >
      <nav>
        <ul className="space-y-4">
          <li><Link to="/dashboard" className="block hover:text-blue-600">Dashboard</Link></li>
          <li><Link to="/dashboard/users" className="block hover:text-blue-600">Users</Link></li>
          <li><Link to="/dashboard/reports" className="block hover:text-blue-600">Reports</Link></li>
          <li><Link to="/dashboard/upload" className="block hover:text-blue-600 font-semibold text-green-700">Excel Upload</Link></li>
        </ul>
      </nav>
    </aside>
  );
}
