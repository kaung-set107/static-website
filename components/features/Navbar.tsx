"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "../../public/chris.png";
import Image from "next/image";
import ThemeToggle from "./Theme";
import { Menu, X } from "lucide-react"; // icons for mobile menu

export default function Navbar() {
  const [language, setLanguage] = useState("EN");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => setLanguage(language === "EN" ? "MY" : "EN");
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image
          src={logo}
          alt="chris"
          className="w-[50px] h-[50px] bg-amber-50 rounded-full"
        />
        <span className="text-xl font-bold text-gray-800 dark:text-white">
          Chris
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex gap-6 text-gray-700 dark:text-gray-300 font-medium">
        <li>
          <a href="#home" className="hover:text-blue-500">
            Home
          </a>
        </li>
        <li>
          <a href="#courses" className="hover:text-blue-500">
            Courses
          </a>
        </li>
        <li>
          <a href="#about" className="hover:text-blue-500">
            About Us
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-500">
            Contact
          </a>
        </li>
      </ul>

      {/* Controls (Desktop) */}
      <div className="hidden md:flex items-center gap-4">
        <ThemeToggle />
        <Button variant="outline" size="sm" onClick={toggleLanguage}>
          {language}
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden text-gray-800 dark:text-gray-100 focus:outline-none"
      >
        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col px-4  py-4 md:hidden">
          <ul className="flex flex-col gap-4 text-gray-700 hover:text-gray-900 dark:text-gray-300 font-medium">
            <li>
              <a
                href="#home"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#courses"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-500"
              >
                Courses
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-500"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-500"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 mt-4">
            <ThemeToggle />
            <Button variant="outline" size="sm" onClick={toggleLanguage}>
              {language}
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
