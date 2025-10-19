import React, { useState } from 'react'
import { Menu, X } from 'lucide-react' // clean icons
import Logo from '../assets/logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-[#D9EFDE] flex items-center justify-between p-4 rounded-b-[20px] md:rounded-b-[40px] lg:rounded-b-[50px] sticky top-0 z-50 transition-all duration-300">
      <div className="w-full max-w-[1200px] flex items-center justify-between mx-auto">
        <img src={Logo} alt="TrailHive" className=" z-50 " />
        <ul className="hidden md:flex gap-[35px] items-center">
          <li className="text-[#232E26] text-[16px] font-normal cursor-pointer hover:opacity-70 transition">
            Features
          </li>
          <li className="text-[#232E26] text-[16px] font-normal cursor-pointer hover:opacity-70 transition">
            Pricing
          </li>
          <li className="text-[#232E26] text-[16px] font-normal cursor-pointer hover:opacity-70 transition">
            Blog
          </li>
          <li className="text-[#232E26] text-[16px] font-normal cursor-pointer hover:opacity-70 transition">
            About us
          </li>
          <div className="flex gap-[16px]">
            <button className="py-[8px] px-[20px] border border-[#232E26] rounded-[50px] hover:bg-[#232E26]/10 transition">
              Contact Us
            </button>
            <button className="py-[8px] px-[20px] bg-[#232E26] rounded-[50px] text-[#D9EFDE] hover:opacity-80 transition">
              Download the app
            </button>
          </div>
        </ul>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden z-50 text-[#232E26] focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-full bg-[#D9EFDE] flex flex-col items-center justify-center gap-8 text-[#232E26] text-lg font-medium transition-all duration-500 ease-in-out ${
          menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
        }`}
      >
        <li
          className="list-none cursor-pointer hover:opacity-70 transition"
          onClick={() => setMenuOpen(false)}
        >
          Features
        </li>
        <li
          className="list-none cursor-pointer hover:opacity-70 transition"
          onClick={() => setMenuOpen(false)}
        >
          Pricing
        </li>
        <li
          className="list-none cursor-pointer hover:opacity-70 transition"
          onClick={() => setMenuOpen(false)}
        >
          Blog
        </li>
        <li
          className="list-none cursor-pointer hover:opacity-70 transition"
          onClick={() => setMenuOpen(false)}
        >
          About us
        </li>
        <div className="flex flex-col gap-4 mt-4">
          <button className="py-[10px] px-[30px] border border-[#232E26] rounded-[50px] hover:bg-[#232E26]/10 transition">
            Contact Us
          </button>
          <button className="py-[10px] px-[30px] bg-[#232E26] rounded-[50px] text-[#D9EFDE] hover:opacity-80 transition">
            Download the app
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
