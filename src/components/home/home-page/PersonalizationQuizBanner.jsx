"use client";

import { useState } from 'react';
import { ArrowRight, Sparkles, Target, Globe, GraduationCap, X } from 'lucide-react';

export default function PersonalizationQuizBanner() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isDismissed, setIsDismissed] = useState(false);




    if (isDismissed) {
        return null;
    }

    return (
        <div className="relative bg-gradient-to-r from-secondary-600 via-accent-500 to-secondary-700 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-300 rounded-full opacity-30 animate-pulse"></div>
                <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-primary-400 rounded-full opacity-40 animate-ping"></div>
                <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-primary-200 rounded-full opacity-20 animate-bounce"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {!isExpanded ? (
                    /* Collapsed Banner */
                    <div className="py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="bg-primary-400 bg-opacity-30 rounded-full p-3 border border-primary-300 border-opacity-50">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-lg">
                                        Join Our Facebook Group
                                    </h3>
                                    <p className="text-primary-100 text-sm">
                                        Get personalized career guidance and connect with like-minded individuals.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => window.open('https://www.facebook.com/groups/708997525342711/?ref=share', '_blank')}
                                    className="bg-white text-secondary-600 hover:bg-primary-50 hover:text-secondary-700 font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                                >
                                    <span>Join Now</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>

                                <button
                                    onClick={() => setIsDismissed(true)}
                                    className="text-white hover:text-primary-200 p-2 rounded-full hover:bg-white hover:bg-opacity-10 transition-all duration-300"
                                    aria-label="Dismiss banner"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Expanded Quiz */
                    <div className="py-12">
                        <div className="max-w-2xl mx-auto">
                            {/* Progress Bar */}
                            <div className="mb-8">
                                <div className="flex justify-between text-white text-sm mb-2">
                                    <span>Step {currentStep + 1} of {questions.length}</span>
                                    <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% Complete</span>
                                </div>
                                <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-primary-400 to-primary-300 h-2 rounded-full transition-all duration-500"
                                        style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Question */}
                            <div className="text-center mb-8">
                                <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                                    {questions[currentStep].question}
                                </h2>
                            </div>

                            {/* Options */}
                            <div className="grid gap-4 md:grid-cols-2">
                                {questions[currentStep].options.map((option) => {
                                    const IconComponent = option.icon;
                                    return (
                                        <button
                                            key={option.value}
                                            onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                                            className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white p-6 rounded-xl transition-all duration-300 transform hover:scale-105 border border-primary-300 border-opacity-20 hover:border-primary-200 hover:border-opacity-40 text-left group"
                                        >
                                            <div className="flex items-center space-x-4">
                                                {IconComponent && (
                                                    <IconComponent className="w-8 h-8 text-primary-200 group-hover:text-white transition-colors duration-300" />
                                                )}
                                                <div>
                                                    <div className="font-semibold text-lg">{option.label}</div>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Back Button */}
                            {currentStep > 0 && (
                                <div className="mt-8 text-center">
                                    <button
                                        onClick={() => setCurrentStep(currentStep - 1)}
                                        className="text-white hover:text-primary-200 underline transition-colors duration-300"
                                    >
                                        ← Go Back
                                    </button>
                                </div>
                            )}

                            {/* Close Button */}
                            {/* <div className="mt-8 text-center">
                                <button
                                    onClick={() => setIsExpanded(false)}
                                    className="text-white hover:text-primary-200 text-sm transition-colors duration-300"
                                >
                                    Close Quiz
                                </button>
                            </div> */}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
