"use client";

import { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, ChevronDown } from 'lucide-react';

export default function StickyContactBanner() {
    const [isVisible, setIsVisible] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show banner after scrolling 300px
            const scrollY = window.scrollY;
            setIsVisible(scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isVisible) return null;

    return (
        <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isExpanded ? 'w-80' : 'w-16'}`}>
            {/* Expanded Contact Options */}
            {isExpanded && (
                <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 mb-3 transform transition-all duration-300 animate-in slide-in-from-right">
                    <div className="space-y-3">
                        <div className="text-center mb-3">
                            <h3 className="font-semibold text-gray-900 text-sm">Need Help?</h3>
                            <p className="text-xs text-gray-600">Connect with our experts</p>
                        </div>

                        <a
                            href="tel:+1234567890"
                            className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-300 group"
                        >
                            <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
                                <Phone className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">Call Us</div>
                                <div className="text-xs text-gray-600">Available 24/7</div>
                            </div>
                        </a>

                        <a
                            href="mailto:info@careerroam.com"
                            className="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 transition-all duration-300 group"
                        >
                            <div className="bg-green-600 p-2 rounded-lg group-hover:bg-green-700 transition-colors">
                                <Mail className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">Email Us</div>
                                <div className="text-xs text-gray-600">Quick response</div>
                            </div>
                        </a>

                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-3 p-3 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 group"
                        >
                            <div className="bg-emerald-600 p-2 rounded-lg group-hover:bg-emerald-700 transition-colors">
                                <MessageCircle className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">WhatsApp</div>
                                <div className="text-xs text-gray-600">Instant chat</div>
                            </div>
                        </a>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group ${isExpanded ? 'rotate-180' : ''
                    }`}
                aria-label={isExpanded ? 'Close contact menu' : 'Open contact menu'}
            >
                {isExpanded ? (
                    <ChevronDown className="w-6 h-6 transition-transform duration-300" />
                ) : (
                    <div className="relative">
                        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                    </div>
                )}
            </button>

            {/* Floating Animation Effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-ping"></div>
        </div>
    );
}
