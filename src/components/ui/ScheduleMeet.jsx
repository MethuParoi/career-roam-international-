import React from 'react'

const ScheduleMeet = () => {
  return (
    <div className="mt-28 relative text-center bg-gradient-to-br from-secondary-600 via-primary-600 to-accent-600 rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg mx-4 md:mx-0 overflow-hidden">
      {/* World Map Background */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/countries/world.svg"
          alt="World Map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20"></div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 drop-shadow-xl">
          Ready to
          <span className='text-yellow-200 drop-shadow-xl'> Start Your Journey?</span>

        </h3>
        <p className="text-sm md:text-base text-white mb-4 md:mb-6 max-w-2xl mx-auto px-2 drop-shadow-lg">
          Our expert team is ready to provide personalized guidance for your study abroad goals. Schedule a free consultation today.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
          <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white text-gray-800 font-semibold hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-all duration-300 text-sm md:text-base cursor-pointer shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Schedule Free Consultation
            <svg className="ml-2 w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-white text-white hover:bg-white hover:text-gray-800 font-semibold rounded-lg transition-all duration-300 text-sm md:text-base cursor-pointer shadow-xl hover:shadow-2xl transform hover:-translate-y-1 backdrop-blur-sm">
            Contact Our Team
          </button>
        </div>
      </div>
    </div>
  )
}

export default ScheduleMeet