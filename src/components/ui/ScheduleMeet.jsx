import React from 'react'
import { usePathname, useRouter } from "next/navigation";

const ScheduleMeet = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = () => {
    const isRoot = pathname === "/";
    if (isRoot) {
      const element = document.getElementById("query_form");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push("/");
      setTimeout(() => {
        const element = document.getElementById("query_form");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 1500);
    }
  };

  return (
    <div className="from-secondary-600 via-primary-600 to-accent-600 relative mx-4 mt-28 overflow-hidden rounded-xl bg-gradient-to-br p-6 text-center shadow-lg md:mx-0 md:rounded-2xl md:p-8">
      {/* World Map Background */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/countries/world.svg"
          alt="World Map"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20"></div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="mb-3 text-xl font-bold text-white drop-shadow-xl md:mb-4 md:text-2xl">
          Ready to
          <span className="text-yellow-200 drop-shadow-xl">
            {" "}
            Start Your Journey?
          </span>
        </h3>
        <p className="mx-auto mb-4 max-w-2xl px-2 text-sm text-white drop-shadow-lg md:mb-6 md:text-base">
          Our expert team is ready to provide personalized guidance for your
          study abroad goals. Schedule a free consultation today.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row md:gap-4">
          <button
            onClick={() =>
              window.open(
                "https://calendar.app.google/5yoj2E5Yuj9Jhzmt6",
                "_blank",
              )
            }
            className="inline-flex transform cursor-pointer items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-gray-100 hover:text-gray-900 hover:shadow-2xl md:px-8 md:py-4 md:text-base"
          >
            Schedule Free Consultation
            <svg
              className="ml-2 h-4 w-4 md:h-5 md:w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </button>
          <button
            onClick={handleClick}
            className="inline-flex transform cursor-pointer items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-gray-800 hover:shadow-2xl md:px-8 md:py-4 md:text-base"
          >
            Contact Our Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleMeet