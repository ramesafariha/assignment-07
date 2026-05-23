import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  
  const activeClass = "bg-[#244d3f] text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition-all shadow-sm font-semibold text-sm";
  const inactiveClass = "bg-transparent text-[#44484b] hover:bg-gray-100 px-3 py-2 flex items-center gap-1.5 rounded-lg cursor-pointer transition-all font-semibold text-sm";

  return (
    <div className="navbar bg-white shadow-sm px-6">
      <div className="flex-1">
        <Link to="/" className="w-30 h-15 flex items-center justify-center hover:bg-gray-100 transition-colors p-0.2 cursor-pointer">
          <img src="/assets/logo.png" alt="Logo" className="w-full h-full object-contain" />
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {/* Home Button */}
        <NavLink 
          to="/" 
          end 
          className={({ isActive }) => isActive ? activeClass : inactiveClass}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M11.47 3.82a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 1-1.06 1.06l-.22-.22v7.42a1.75 1.75 0 0 1-1.75 1.75h-12a1.75 1.75 0 0 1-1.75-1.75v-7.42l-.22.22a.75.75 0 0 1-1.06-1.06l8.69-8.69Z" />
            <path d="M12 5.432 4.875 12.562v7.688H9.75V14.25a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v5.999h4.875v-7.687L12 5.431Z" />
          </svg>
          <span>Home</span>
        </NavLink>

        {/* Timeline Button */}
        <NavLink 
          to="/timeline" 
          className={({ isActive }) => isActive ? activeClass : inactiveClass}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span>Timeline</span>
        </NavLink>

        {/* Stats Button */}
        <NavLink 
          to="/stats" 
          className={({ isActive }) => isActive ? activeClass : inactiveClass}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
          </svg>
          <span>Stats</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;