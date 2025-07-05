import React from "react";
import { GraduationCap, Plane, MapPin, Globe } from "lucide-react";

function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 animate-shimmer" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 text-center">
        {/* Logo */}
        <div className="mb-8 animate-fade-in-up">
          <div className="bg-white rounded-2xl p-6 shadow-2xl hover-lift">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CareerRoam
            </h1>
          </div>
        </div>

        {/* Animated Icons */}
        <div className="flex justify-center space-x-8 mb-8">
          <div className="bg-white/20 p-4 rounded-full animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div className="bg-white/20 p-4 rounded-full animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Plane className="w-8 h-8 text-white animate-bounce" />
          </div>
          <div className="bg-white/20 p-4 rounded-full animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <div className="bg-white/20 p-4 rounded-full animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <Globe className="w-8 h-8 text-white animate-spin" />
          </div>
        </div>

        {/* Loading Text */}
        <div className="animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <p className="text-white text-xl font-medium mb-4">
            Loading your global opportunities...
          </p>

          {/* Animated Progress Dots */}
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-white rounded-full pulse-dot"></div>
            <div className="w-3 h-3 bg-white rounded-full pulse-dot"></div>
            <div className="w-3 h-3 bg-white rounded-full pulse-dot"></div>
          </div>
        </div>

        {/* Floating Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60 animate-ping"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white rounded-full opacity-30 animate-float"></div>
          <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-white rounded-full opacity-50 animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}

export default Loading;