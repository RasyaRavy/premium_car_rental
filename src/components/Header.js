"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Check if we're on a rent page
  const isRentPage = pathname?.startsWith('/rent');
  const isRentCarPage = pathname?.match(/^\/rent\/\d+$/);
  const isRentSuccessPage = pathname === '/rent/success';
  
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image
                  src="/assets/Logo.png"
                  alt="Logo Rentique"
                  width={48}
                  height={48}
                  quality={100}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-xl text-gray-900">Rentique</span>
            </Link>
            
            {/* Breadcrumb for rent pages */}
            {isRentPage && (
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="text-gray-400">/</span>
                <Link href="/" className="text-gray-500 hover:text-gray-700">
                  Home
                </Link>
                <span className="text-gray-400">/</span>
                {isRentCarPage && (
                  <>
                    <Link href="/#cars" className="text-gray-500 hover:text-gray-700">
                      Cars
                    </Link>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-900 font-medium">Rent Car</span>
                  </>
                )}
                {isRentSuccessPage && (
                  <>
                    <Link href="/#cars" className="text-gray-500 hover:text-gray-700">
                      Cars
                    </Link>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-900 font-medium">Success</span>
                  </>
                )}
                {pathname === '/rent' && (
                  <span className="text-gray-900 font-medium">Rent</span>
                )}
              </div>
            )}
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {isRentPage ? (
              <>
                {/* Back button for rent pages */}
                <button
                  onClick={() => window.history.back()}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Back</span>
                </button>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Home
                </Link>
                <Link
                  href="/#cars"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Cars
                </Link>
              </>
            ) : pathname === "/" ? (
              <>
                <a
                  href="#home"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Home
                </a>
                <a
                  href="#cars"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Cars
                </a>
                <a
                  href="#about"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  About
                </a>
                <a
                  href="#blog"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Blog
                </a>
              </>
            ) : (
              <>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Home
                </Link>
                <Link
                  href="/#cars"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Cars
                </Link>
                <Link
                  href="/#about"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  About
                </Link>
                <Link
                  href="/#blog"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Blog
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {pathname === "/" ? (
              <a
                href="#contact"
                className="hidden md:inline-block bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium"
              >
                Contact
              </a>
            ) : (
              <Link
                href="/#contact"
                className="hidden md:inline-block bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium"
              >
                Contact
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-6 py-4 space-y-3">
              {isRentPage ? (
                <>
                  {/* Back button for mobile rent pages */}
                  <button
                    onClick={() => {
                      window.history.back();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium w-full text-left"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Back</span>
                  </button>
                  <Link
                    href="/"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/#cars"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Cars
                  </Link>
                  <Link
                    href="/#contact"
                    className="block bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </>
              ) : pathname === "/" ? (
                <>
                  <a
                    href="#home"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </a>
                  <a
                    href="#cars"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Cars
                  </a>
                  <a
                    href="#about"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </a>
                  <a
                    href="#blog"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Blog
                  </a>
                  <a
                    href="#contact"
                    className="block bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </a>
                </>
              ) : (
                <>
                  <Link
                    href="/"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/#cars"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Cars
                  </Link>
                  <Link
                    href="/#about"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="/#blog"
                    className="block text-gray-600 hover:text-gray-900 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Blog
                  </Link>
                  <Link
                    href="/#contact"
                    className="block bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </> 
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
