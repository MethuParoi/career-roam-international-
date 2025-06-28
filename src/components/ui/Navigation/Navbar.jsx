// "use client";
// import React, { useState } from "react";
// import Link from "next/link";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { name: "Home", href: "/" },
//     { name: "Scholarships", href: "/all-scholarships" },
//     { name: "Job Opportunities", href: "/job-opportunities" },
//     { name: "Resources and Trainings", href: "/all-courses" },
//     { name: "About Us", href: "/about-us" },
//     { name: "Our Services", href: "/our-services" },
//     { name: "Blogs", href: "/all-blogs" },
//   ];

//   return (
//     <header className="bg-gradient-to-r from-secondary-200 to-accent-200 sticky top-0 z-50">
//       <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           {/* Logo */}
//           <div className="bg-transparent text-white px-6 py-3 font-bold text-lg">
//             CAREER
//             <br />
//             ROAM
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-4">
//             {navItems.map((item, index) => (
//               <Link
//                 key={index}
//                 href={item.href}
//                 className={`text-md text-secondary-700 hover:text-secondary font-semibold transition-colors ${
//                   item.name === "Contact"
//                     ? "bg-primary hover:bg-primary-hover text-gray-900 px-4 py-2 rounded"
//                     : ""
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* Mobile menu button */}
//           <button
//             className="md:hidden p-2 bg-primary hover:bg-primary-hover rounded"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t">
//             {navItems.map((item, index) => (
//               <Link
//                 key={index}
//                 href={item.href}
//                 className="block py-3 text-gray-700 hover:text-secondary font-medium transition-colors"
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Navbar;

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); // Get the current route

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Scholarships", href: "/all-scholarships" },
    { name: "Job Opportunities", href: "/job-opportunities" },
    { name: "Resources and Trainings", href: "/all-courses" },
    { name: "About Us", href: "/about-us" },
    { name: "Our Services", href: "/our-services" },
    { name: "Blogs", href: "/all-blogs" },
  ];

  return (
    <header className="bg-gradient-to-r from-secondary-200 to-accent-200 sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="bg-transparent text-white px-6 py-3 font-bold text-lg">
            CAREER
            <br />
            ROAM
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`text-md font-semibold transition-colors ${
                  pathname === item.href
                    ? "text-primary-50 underline"
                    : "text-secondary-700 hover:text-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 bg-secondary-500 hover:bg-primary-hover rounded"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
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

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`block py-3 font-medium transition-colors ${
                  pathname === item.href
                    ? "text-primary-50  underline"
                    : "text-gray-700 hover:text-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;