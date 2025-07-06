"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Volume2 } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  // Handle scroll effect for navbar
  useEffect(() => {
    let lastScrollY = 0;
    let scrollSpeed = 0;
    let scrollDirection = '';

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = Math.abs(currentScrollY - lastScrollY);
      scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';

      setIsScrolled(currentScrollY > 10);

      // Add scrolling class to body for animated scrollbar
      document.body.classList.add('scrolling');

      // Add scroll direction classes
      document.body.classList.remove('scrolling-up', 'scrolling-down', 'fast-scrolling');
      document.body.classList.add(`scrolling-${scrollDirection}`);

      // Add fast scrolling class for high speed scrolling
      if (scrollSpeed > 15) {
        document.body.classList.add('fast-scrolling');
      }

      clearTimeout(window.scrollTimeout);
      window.scrollTimeout = setTimeout(() => {
        document.body.classList.remove('scrolling', 'scrolling-up', 'scrolling-down', 'fast-scrolling');
      }, 300);

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(window.scrollTimeout);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { name: "About", href: "/about-us" },
    {
      name: "Opportunities",
      href: "/opportunities",
      hasDropdown: true,
      submenu: [
        { name: "Scholarships", href: "/all-scholarships", description: "Find funding for your education" },
        { name: "Jobs & Internships", href: "/job-opportunities", description: "Explore career opportunities" },
        { name: "Visa Guidelines", href: "/visa-application-guidelines", description: "Get guidance for your visa application process" },
      ]
    },
    { name: "Courses", href: "/all-courses" },
    { name: "Services", href: "/our-services" },
    { name: "Join Us", href: "/join-us" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
      ? 'bg-slate-800/70 backdrop-blur-xl border-b border-white/20 shadow-xl shadow-black/20'
      : 'bg-slate-800/50 backdrop-blur-lg border-b border-white/10 shadow-lg shadow-black/10'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-14' : 'h-18'
          }`}>
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center group">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 via-secondary-600 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-secondary-500/25 group-hover:shadow-secondary-500/40 transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-bold text-lg">CR</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-white group-hover:text-secondary-300 transition-colors duration-300">
                  CareerRoam
                </span>
                <div className="text-xs text-white/80 -mt-1">International</div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2" ref={dropdownRef}>
            {navItems.map((item, index) => (
              <div key={index} className="relative">
                {item.hasDropdown ? (
                  <div className="relative">
                    <button
                      className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${pathname.startsWith(item.href)
                        ? 'text-white bg-secondary-600/40 shadow-md shadow-secondary-500/25 border border-secondary-400/40 hover:bg-secondary-600/50 hover:text-white hover:shadow-lg hover:shadow-secondary-500/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 hover:shadow-sm hover:shadow-white/10'
                        }`}
                      onMouseEnter={() => setOpenDropdown(item.name)}
                      onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                      aria-expanded={openDropdown === item.name}
                      aria-haspopup="true"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-all duration-300 ${openDropdown === item.name ? 'rotate-180 text-white' : pathname.startsWith(item.href) ? 'text-white' : 'text-white/70'
                          }`}
                      />
                    </button>

                    {/* Enhanced Dropdown Menu */}
                    {openDropdown === item.name && (
                      <div
                        className="absolute top-full left-0 mt-3 w-80 bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/25 border border-white/20 py-3 z-50 animate-in slide-in-from-top-2 duration-200"
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.submenu.map((subItem, subIndex) => (<Link
                          key={subIndex}
                          href={subItem.href}
                          className="flex flex-col px-5 py-4 hover:bg-white/10 transition-all duration-200 group mx-2 rounded-xl"
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span className="text-sm font-semibold text-white group-hover:text-yellow-200 transition-colors duration-200">
                            {subItem.name}
                          </span>
                          <span className="text-xs text-white/70 mt-1.5 group-hover:text-white/90 transition-colors duration-200">
                            {subItem.description}
                          </span>
                        </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${pathname === item.href
                      ? 'text-white bg-secondary-600/40 shadow-md shadow-secondary-500/25 border border-secondary-400/40 hover:bg-secondary-600/50 hover:text-white hover:shadow-lg hover:shadow-secondary-500/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 hover:shadow-sm hover:shadow-white/10'
                      }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right side - Announcements Button + Mobile menu */}
          <div className="flex items-center space-x-4">
            {/* Announcements Button */}
            <Link
              href="/all-blogs"
              className="hidden lg:inline-flex items-center space-x-2 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-secondary-600 via-secondary-700 to-secondary-800 hover:from-secondary-700 hover:via-secondary-800 hover:to-secondary-900 rounded-xl transition-all duration-500 shadow-lg shadow-secondary-500/30 hover:shadow-secondary-500/60 hover:shadow-2xl hover:scale-110 transform group relative overflow-hidden updates-button animate-float animate-glow"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out animate-shimmer"></div>
              <span className="relative z-10 group-hover:animate-bounce animation-delay-300">Updates</span>
              <Volume2 className="w-4 h-4 relative z-10 icon-sound animate-pulse group-hover:animate-wiggle" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full animate-ping"></div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-accent-300/30 rounded-full animate-ping animation-delay-600"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-400/10 to-transparent animate-pulse"></div>
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2.5 text-white/90 hover:text-secondary-300 hover:bg-white/10 rounded-xl transition-all duration-300 hover:shadow-sm hover:shadow-white/10"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              <div className="relative w-5 h-5">
                {isMenuOpen ? (
                  <X className="w-5 h-5 transition-transform duration-300 rotate-90" />
                ) : (
                  <Menu className="w-5 h-5 transition-transform duration-300 hover:scale-110" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/20 bg-slate-800/90 backdrop-blur-xl" id="mobile-menu">
            <div className="py-6 space-y-2">
              {navItems.map((item, index) => (
                <div key={index}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full px-4 py-3.5 text-left text-base font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 mx-2"
                        onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                        aria-expanded={openDropdown === item.name}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-5 h-5 transition-all duration-300 ${openDropdown === item.name ? 'rotate-180 text-secondary-300' : 'text-white/70'
                            }`}
                        />
                      </button>

                      {/* Mobile Submenu */}
                      {openDropdown === item.name && (
                        <div className="mt-2 ml-6 mr-2 space-y-1 animate-in slide-in-from-top-1 duration-200">
                          {item.submenu.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              className="flex flex-col px-4 py-3 text-sm text-white/80 hover:text-yellow-200 hover:bg-white/10 rounded-xl transition-all duration-300"
                              onClick={() => {
                                setIsMenuOpen(false);
                                setOpenDropdown(null);
                              }}
                            >
                              <span className="font-medium">{subItem.name}</span>
                              <span className="text-xs text-white/60 mt-1">{subItem.description}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-4 py-3.5 mx-2 text-base font-semibold rounded-xl transition-all duration-300 ${pathname === item.href
                        ? 'text-white bg-secondary-600/40 shadow-md shadow-secondary-500/25 border border-secondary-400/40'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Announcements Button */}
              <div className="pt-6 mt-6 border-t border-white/20 mx-2">
                <Link
                  href="/all-blogs"
                  className="flex items-center justify-center space-x-2 w-full px-4 py-4 text-base font-semibold text-white bg-gradient-to-r from-secondary-600 via-secondary-700 to-secondary-800 hover:from-secondary-700 hover:via-secondary-800 hover:to-secondary-900 rounded-xl transition-all duration-500 shadow-lg shadow-secondary-500/30 hover:shadow-secondary-500/60 hover:shadow-2xl hover:scale-105 transform group relative overflow-hidden updates-button animate-float animate-glow"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out animate-shimmer"></div>
                  <Volume2 className="w-5 h-5 relative z-10 icon-sound animate-pulse group-hover:animate-wiggle" />
                  <span className="relative z-10 group-hover:animate-bounce animation-delay-300">Updates</span>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full animate-ping"></div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-accent-300/30 rounded-full animate-ping animation-delay-600"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-400/10 to-transparent animate-pulse"></div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;