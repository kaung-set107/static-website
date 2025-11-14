// /components/layout/Footer.tsx
import React from "react";
import Link from "next/link";
import {
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Define your navigation links
  const companyLinks = [
    { name: "Home", href: "#home" },
    { name: "Courses", href: "#courses" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const courseLinks = [
    { name: "All Courses", href: "/courses" },
    { name: "Top Rated", href: "/courses/top" },
    { name: "New Releases", href: "/courses/new" },
    { name: "Certifications", href: "/certifications" },
  ];

  const legalLinks = [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cookie Settings", href: "/cookies" },
  ];

  return (
    // Creative Base: Use a dark background with a subtle linear gradient for depth and modernity
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Top Section: Logo, Mission & Newsletter (2/3 + 1/3 layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-b border-gray-800 pb-10 mb-10">
          {/* Company Info & Logo */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-2xl font-bold text-primary transition-colors hover:text-primary/80"
            >
              🚀 LearnCo
            </Link>
            <p className="mt-4 text-gray-400 max-w-sm">
              Empowering global learners with high-quality, practical skills for
              the future of work.
            </p>
          </div>

          {/* Newsletter / Subscription */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-4">
              Stay Ahead of the Curve
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest course updates and
              exclusive discounts.
            </p>
            <form className="flex w-full max-w-lg space-x-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white"
              >
                Subscribe <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Middle Section: Navigation Links (Grid of 3) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Placeholder for future column or simplified layout */}
          <div className="col-span-2 md:col-span-1 hidden md:block">
            {/* Can be used for a callout or large logo */}
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Course Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Explore</h4>
            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal Links & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Support</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-white transition-colors font-semibold"
                >
                  FAQ & Help Center
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Social Media */}
      <div className="bg-gray-950 py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          {/* Copyright */}
          <p className="order-2 md:order-1 mt-4 md:mt-0">
            &copy; {currentYear} LearnCo. All rights reserved.
          </p>

          {/* Social Media Icons */}
          <div className="order-1 md:order-2 flex space-x-6">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-primary transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-primary transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-primary transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Email"
              className="hover:text-primary transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
