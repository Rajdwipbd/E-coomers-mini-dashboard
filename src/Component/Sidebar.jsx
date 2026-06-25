import { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:w-64 w-1/3 h-screen bg-gray-900 text-white md:p-5">

      {/* Dashboard Button */}
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer bg-gray-800 p-3 rounded-md hover:bg-gray-700 transition"
      >
        Dashboard
      </div>

      {/* Dropdown */}
      <div
        className={`ml-4 mt-3 space-y-2 overflow-hidden transition-all duration-400 ${
          open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-2 hover:bg-gray-800 rounded cursor-pointer">
          <Link to="totalSeles"> Total sells </Link>
        </div>
        <div className="p-2 hover:bg-gray-800 rounded cursor-pointer">
          <Link to='totalseles'>Total Sales List</Link>
        </div>
        <div className="p-2 hover:bg-gray-800 rounded cursor-pointer">
          Total Returns
        </div>
      </div>
    </div>
  );
}