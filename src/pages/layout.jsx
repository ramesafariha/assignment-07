import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Navbar from './navbar'; 

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA]">
    
      <Navbar />

      {/* contentpage */}
      <main className="flex-grow">
        <Outlet /> 
      </main>

      {/* Footer*/}
      <footer className="bg-[#244d3f] text-white py-12 px-6 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          
          <Link to="/" className="w-48 h-24 justify-center">
            <img src="/assets/logo-xl.png" alt="logo" className="w-full h-full object-contain" />
          </Link>
          
          <p className="text-gray-300 text-xs max-w-xl leading-relaxed mb-6">
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>

          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-200 mb-3">Social Links</p>
            <div className="flex gap-4 justify-center">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors p-1.5 cursor-pointer">
                <img src="/assets/instagram.png" alt="Instagram" className="w-full h-full object-contain" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors p-1.5 cursor-pointer">
                <img src="/assets/facebook.png" alt="Facebook" className="w-full h-full object-contain" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors p-1.5 cursor-pointer">
                <img src="/assets/twitter.png" alt="Twitter" className="w-full h-full object-contain" />
              </a>
            </div>
          </div>

          <div className="w-full border-t border-emerald-800 my-4"></div>

          <div className="w-full flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4 pt-2">
            <p>© 2026 KeenKeeper. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Layout;