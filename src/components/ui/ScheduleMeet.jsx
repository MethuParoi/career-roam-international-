import React from 'react'

const ScheduleMeet = () => {
  return (
    <div className="mt-28 text-center bg-white/70 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg mx-4 md:mx-0">
          <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3 md:mb-4">
            Ready to  
            <span className='bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent'> Start Your Journey?</span>
            
          </h3>
          <p className="text-sm md:text-base text-neutral-700 mb-4 md:mb-6 max-w-2xl mx-auto px-2">
            Our expert team is ready to provide personalized guidance for your study abroad goals. Schedule a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-200 rounded-lg  transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Schedule Free Consultation
              <svg className="ml-2 w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-accent-400 text-accent-600 hover:bg-accent-400 hover:text-white font-semibold rounded-lg transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Contact Our Team
            </button>
          </div>
        </div>
  )
}

export default ScheduleMeet