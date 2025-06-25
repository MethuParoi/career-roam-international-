// components/courses/CourseHeader.jsx
import { Users, Star, Globe, ArrowLeft } from 'lucide-react';

export default function CourseHeader({ title, type, description, students, rating, coverImage, onBack }) {
  return (
    <div className="relative bg-gradient-to-br from-primary via-secondary to-accent">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-8 left-16 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute top-20 right-24 w-8 h-8 bg-white rounded-full"></div>
        <div className="absolute bottom-16 left-32 w-12 h-12 bg-white rounded-full"></div>
        <div className="absolute bottom-20 right-16 w-6 h-6 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Course Info */}
          <div className="lg:col-span-2">
            <div className="inline-flex items-center px-3 py-1 bg-white/20 text-white text-sm rounded-full mb-4">
              {type}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {title}
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-6">
              {description}
            </p>

            <div className="flex flex-wrap gap-6 text-white">
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                <span>{students || 0} students</span>
              </div>
              <div className="flex items-center">
                <Star className="h-5 w-5 mr-2" />
                <span>{rating || 0}/5 rating</span>
              </div>
              <div className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                <span>Online</span>
              </div>
            </div>
          </div>

            {/* Course Cover Image */}
            <div className=" lg:col-span-2">
                <img
                    src={coverImage}
                    alt={title}
                    className="w-full h-auto rounded-lg shadow-lg object-cover mt-6"
                />
            </div>
        </div>
      </div>
    </div>
  );
}
