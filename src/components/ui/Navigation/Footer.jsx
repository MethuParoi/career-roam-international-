"use client";

import Image from "next/image";
import { footerData } from "../../../data/footerData";
import { useState } from "react";
import logo from "../../../../public/logo/logo-2.png";

// Enhanced SVG icons with better styling
const icons = {
  facebook: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5 3.657 9.127 8.438 9.877v-6.987h-2.54V12h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.631.771-1.631 1.562V12h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12z" />
    </svg>
  ),
  twitter: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.3c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.3h-3v-4.5c0-1.07-.93-2-2-2s-2 .93-2 2v4.5h-3v-9h3v1.3c.41-.61 1.47-1.3 2.5-1.3 1.93 0 3.5 1.57 3.5 3.5v5.5z" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.97.24 2.427.415.59.22 1.012.484 1.456.929.444.445.709.866.929 1.456.175.457.359 1.257.415 2.427.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.415 2.427-.22.59-.484 1.012-.929 1.456-.445.444-.866.709-1.456.929-.457.175-1.257.359-2.427.415-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.427-.415-.59-.22-1.012-.484-1.456-.929-.444-.445-.709-.866-.929-1.456-.175-.457-.359-1.257-.415-2.427-.058-1.266-.07-1.65-.07-4.85s.012-3.584.07-4.85c.056-1.17.24-1.97.415-2.427.22-.59.484-1.012.929-1.456.445-.444.866-.709 1.456-.929.457-.175 1.257-.359 2.427-.415 1.266-.058 1.65-.07 4.85-.07zm0-2.2c-3.259 0-3.667.012-4.941.071-1.276.059-2.146.25-2.89.534-.782.299-1.445.7-2.108 1.363-.663.663-1.064 1.326-1.363 2.108-.284.744-.475 1.614-.534 2.89-.059 1.274-.071 1.682-.071 4.941s.012 3.667.071 4.941c.059 1.276.25 2.146.534 2.89.299.782.7 1.445 1.363 2.108.663.663 1.326 1.064 2.108 1.363.744.284 1.614.475 2.89.534 1.274.059 1.682.071 4.941.071s3.667-.012 4.941-.071c1.276-.059 2.146-.25 2.89-.534.782-.299 1.445-.7 2.108-1.363.663-.663 1.064-1.326 1.363-2.108.284-.744.475-1.614.534-2.89.059-1.274.071-1.682.071-4.941s-.012-3.667-.071-4.941c-.059-1.276-.25-2.146-.534-2.89-.299-.782-.7-1.445-1.363-2.108-.663-.663-1.326-1.064-2.108-1.363-.744-.284-1.614-.475-2.89-.534-1.274-.059-1.682-.071-4.941-.071zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.004 2.003c-5.523 0-10 4.477-10 10 0 1.771.464 3.467 1.345 4.97l-1.421 5.21 5.34-1.404c1.47.805 3.132 1.223 4.736 1.223 5.523 0 10-4.477 10-10s-4.477-10-10-10zm5.197 14.803c-.236.665-1.37 1.273-1.885 1.357-.479.078-1.093.111-1.755-.111-.404-.13-1.023-.334-1.768-.657-3.11-1.34-5.15-4.515-5.305-4.733-.153-.218-1.27-1.693-1.27-3.234 0-1.54.81-2.297 1.096-2.59.286-.292.62-.366.826-.366.206 0 .413.002.594.011.192.009.447-.072.7.531.253.603.857 2.087.934 2.237.077.15.128.329.026.547-.101.218-.152.352-.305.54-.153.188-.32.418-.456.561-.136.143-.278.299-.12.587.158.288.701 1.156 1.504 1.874.803.718 1.487.943 1.775 1.052.288.109.456.091.624-.054.168-.145.719-.837.911-1.124.192-.287.384-.239.65-.143.267.096 1.692.799 1.981.943.289.144.481.215.552.337.072.122.072.703-.164 1.368z" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  phone: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  email: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  mapPin: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  bell: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  // Enhanced data structure for the new footer
  const services = [
    { name: "Study Abroad", href: "/study-abroad" },
    { name: "Visa Guidance", href: "/visa-application-guidelines" },
    { name: "Scholarship Support", href: "/all-scholarships" },
    { name: "Career Counseling", href: "/career-counseling" },
  ];

  const company = [
    { name: "About Us", href: "/about-us" },
    { name: "Success Stories", href: "/success-stories" },
    { name: "Blog", href: "/all-blogs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-white">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="bg-secondary-500 absolute top-20 left-10 h-32 w-32 rounded-full blur-3xl"></div>
        <div className="bg-accent-500 absolute right-10 bottom-20 h-24 w-24 rounded-full blur-2xl"></div>
        <div className="bg-primary-500 absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 transform rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Header Section with CTA */}
        <div className="px-4 pt-16 pb-12 text-center">
          <h2 className="via-secondary-200 to-accent-300 mb-6 bg-gradient-to-r from-white bg-clip-text text-3xl leading-tight font-bold text-transparent md:text-4xl lg:text-5xl">
            Ready to Start Your International Career Journey?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-300">
            Connect with our expert team to explore study abroad opportunities,
            visa guidance, and career development programs tailored to your
            goals.
          </p>
          <button
            onClick={() =>
              window.open(
                "https://calendar.app.google/5yoj2E5Yuj9Jhzmt6",
                "_blank",
              )
            }
            className="from-secondary-600 to-accent-600 hover:from-secondary-700 hover:to-accent-700 hover:shadow-secondary-500/25 group inline-flex transform cursor-pointer items-center rounded-2xl bg-gradient-to-r px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <span className="mr-3">Book a Free Consultation</span>
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        {/* Divider */}
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>

        {/* Four Column Grid */}
        <div className="mx-auto max-w-7xl px-4 pb-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Column 1: Brand & Contact */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <div className="mb-[-80px] ml-[-15px] md:mt-[-120px]">
                  <Image src={logo} className="h-auto w-64" />
                </div>
                <p className="mb-6 text-sm leading-relaxed text-gray-300">
                  Empowering global careers through education and expert
                  guidance.
                </p>
              </div>

              <div className="space-y-4">
                <div className="hover:text-secondary-300 flex items-center space-x-3 text-gray-300 transition-colors">
                  <div className="rounded-lg bg-white/10 p-2">
                    {icons.phone}
                  </div>
                  <span className="text-sm">+49 155 608 94017</span>
                </div>
                <div className="hover:text-secondary-300 flex items-center space-x-3 text-gray-300 transition-colors">
                  <div className="rounded-lg bg-white/10 p-2">
                    {icons.email}
                  </div>
                  <span className="text-sm">info@careerroam.com</span>
                </div>
                <div className="hover:text-secondary-300 flex items-start space-x-3 text-gray-300 transition-colors">
                  <div className="mt-0.5 rounded-lg bg-white/10 p-2">
                    {icons.mapPin}
                  </div>
                  <div className="text-sm">
                    <div>CareerRoam International</div>
                    <div>Education & Career Services</div>
                    <div>Germany</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Services */}
            <div>
              <h4 className="relative mb-6 text-lg font-bold text-white">
                Services
                <div className="from-secondary-500 to-accent-500 absolute bottom-0 left-0 mt-2 h-0.5 w-12 bg-gradient-to-r"></div>
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href={service.href}
                      className="hover:text-secondary-300 block transform py-1 text-sm text-gray-300 transition-all duration-200 hover:translate-x-1"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="relative mb-6 text-lg font-bold text-white">
                Company
                <div className="from-secondary-500 to-accent-500 absolute bottom-0 left-0 mt-2 h-0.5 w-12 bg-gradient-to-r"></div>
              </h4>
              <ul className="space-y-3">
                {company.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className="hover:text-secondary-300 block transform py-1 text-sm text-gray-300 transition-all duration-200 hover:translate-x-1"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter Signup */}
            <div>
              <h4 className="relative mb-6 text-lg font-bold text-white">
                Stay Updated
                <div className="from-secondary-500 to-accent-500 absolute bottom-0 left-0 mt-2 h-0.5 w-12 bg-gradient-to-r"></div>
              </h4>
              <p className="mb-6 text-sm leading-relaxed text-gray-300">
                Get tips, news, and opportunities delivered directly to your
                inbox.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="focus:ring-secondary-500 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 focus:border-transparent focus:ring-2 focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubscribed}
                  className={`flex w-full transform items-center justify-center space-x-2 rounded-xl px-4 py-3 font-semibold transition-all duration-300 hover:scale-105 ${
                    isSubscribed
                      ? "cursor-default bg-green-600 text-white"
                      : "from-secondary-600 to-accent-600 hover:from-secondary-700 hover:to-accent-700 bg-gradient-to-r text-white hover:shadow-lg"
                  }`}
                >
                  {isSubscribed ? (
                    <span>✓ Subscribed!</span>
                  ) : (
                    <>
                      <span>{icons.bell}</span>
                      <span>Subscribe</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Sub-Footer */}
        <div className="border-t border-white/10 bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 py-8">
            <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
              {/* Copyright & Developer Credits */}
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-400">
                  © 2024 CareerRoam International. All rights reserved.
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  Developed by{" "}
                  <a
                    href="https://www.cosmicnodes.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-400 hover:text-secondary-300 font-medium transition-colors duration-200"
                  >
                    Cosmic Nodes
                  </a>
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center space-x-3">
                <span className="mr-3 text-sm text-gray-400">Follow Us:</span>
                {footerData.socialLinks.map((social, index) => (
                  <button
                    onClick={() => window.open(social.href, "_blank")}
                    className="hover:bg-secondary-600 group transform cursor-pointer rounded-xl bg-white/10 p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                    aria-label={social.label}
                  >
                    <div className="text-gray-300 transition-colors duration-300 group-hover:text-white">
                      {icons[social.icon]}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;