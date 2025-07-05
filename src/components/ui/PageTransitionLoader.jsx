"use client";

import { useState, useEffect } from 'react';
import { Plane, GraduationCap, MapPin } from 'lucide-react';

export default function PageTransitionLoader() {
    const [isVisible, setIsVisible] = useState(true);
    const [animationPhase, setAnimationPhase] = useState(0);

    useEffect(() => {
        const timer1 = setTimeout(() => setAnimationPhase(1), 500);
        const timer2 = setTimeout(() => setAnimationPhase(2), 1000);
        const timer3 = setTimeout(() => setAnimationPhase(3), 1500);
        const timer4 = setTimeout(() => setIsVisible(false), 2000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
            clearTimeout(timer4);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 flex items-center justify-center">
            {/* Background Animation */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] animate-shimmer"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 text-center">
                {/* Logo Animation */}
                <div className={`mb-8 transition-all duration-700 ${animationPhase >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-2xl">
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            CareerRoam
                        </h1>
                    </div>
                </div>

                {/* Icons Animation */}
                <div className="flex justify-center space-x-8 mb-8">
                    <div className={`transition-all duration-500 delay-300 ${animationPhase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <div className="bg-white/20 p-4 rounded-full">
                            <GraduationCap className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <div className={`transition-all duration-500 delay-500 ${animationPhase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <div className="bg-white/20 p-4 rounded-full">
                            <Plane className="w-8 h-8 text-white animate-bounce" />
                        </div>
                    </div>
                    <div className={`transition-all duration-500 delay-700 ${animationPhase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <div className="bg-white/20 p-4 rounded-full">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>

                {/* Loading Text */}
                <div className={`transition-all duration-500 delay-1000 ${animationPhase >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                    <p className="text-white text-xl font-medium mb-4">
                        Preparing your journey...
                    </p>

                    {/* Progress Bar */}
                    <div className="w-64 mx-auto bg-white/20 rounded-full h-2 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-white to-blue-200 rounded-full animate-pulse"></div>
                    </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60 animate-ping"></div>
                    <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white rounded-full opacity-30 animate-bounce"></div>
                </div>
            </div>
        </div>
    );
}
