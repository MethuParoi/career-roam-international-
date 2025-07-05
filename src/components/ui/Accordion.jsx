"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Accordion = ({ children, defaultOpen = null }) => {
    const [openIndex, setOpenIndex] = useState(defaultOpen);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-2">
            {React.Children.map(children, (child, index) =>
                React.cloneElement(child, {
                    index,
                    isOpen: openIndex === index,
                    onToggle: () => toggleAccordion(index)
                })
            )}
        </div>
    );
};

const AccordionItem = ({
    title,
    children,
    index,
    isOpen,
    onToggle,
    icon: Icon,
    className = ""
}) => {
    return (
        <div className={`border border-gray-200 rounded-lg overflow-hidden ${className}`}>
            <button
                onClick={onToggle}
                className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-left transition-colors duration-200"
            >
                <div className="flex items-center">
                    {Icon && <Icon className="w-5 h-5 mr-2 text-gray-600" />}
                    <span className="font-semibold text-gray-900">{title}</span>
                </div>
                <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                />
            </button>

            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                <div className="p-4 bg-white">
                    {children}
                </div>
            </div>
        </div>
    );
};

export { Accordion, AccordionItem };
