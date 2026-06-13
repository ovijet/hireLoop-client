import React from "react";
import Link from "next/link";
import { FaBriefcase } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0B1120] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Logo */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center">
              <FaBriefcase className="text-white text-lg" />
            </div>

            <h2 className="text-2xl font-bold">
              Hire<span className="text-orange-500">Loop</span>
            </h2>
          </div>

          <p className="text-slate-400 leading-relaxed">
            Connecting talented professionals with their dream jobs.
            Explore thousands of opportunities from top companies worldwide.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>

          <div className="space-y-3 text-slate-400">
            <Link href="/" className="block hover:text-orange-500 transition">
              About Us
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Careers
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Blog
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Contact
            </Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Resources</h3>

          <div className="space-y-3 text-slate-400">
            <Link href="/" className="block hover:text-orange-500 transition">
              Browse Jobs
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Companies
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Career Advice
            </Link>

            <Link href="/" className="block hover:text-orange-500 transition">
              Help Center
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>

          <div className="space-y-3 text-slate-400">
            <p>hello@hireloop.com</p>
            <p>+880 1234-567890</p>
            <p>Dhaka, Bangladesh</p>
          </div>

          <div className="flex gap-4 mt-6 text-xl">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
            >
              <FaFacebook />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} HireLoop. All rights reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Connecting Talent with Opportunity 🚀
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;