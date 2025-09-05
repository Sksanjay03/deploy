"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navigationItems = [
  { label: "Home", href: "/home" },
  { label: "Career Guidance", href: "/career" },
  { label: "Contact Us", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname(); 
   
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 border-b border-gray-800 shadow-md z-50 px-6 py-3">

      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        <Link href="/home" className="flex items-center gap-2">
          <Image src="/logs.png" alt="Company Logo" width={120} height={60} />
        </Link>

        <ul className="flex gap-4 md:gap-8">
          {navigationItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className={`text-sm md:text-lg transition-opacity ${
                  pathname === item.href
                    ? "text-green-500 font-bold"
                    : "text-white hover:opacity-80"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          
          <li>
            <Link
              href="/login"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm md:text-base hover:bg-blue-600 transition"
            >
              Login / Signup
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
