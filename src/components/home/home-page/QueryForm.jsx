"use client";

import React, { useRef, useState } from "react";
import { Mail, MapPin, Phone, MessageSquare, CheckCircle, X } from "lucide-react";

export default function QueryForm() {
  const formRef = useRef(null);
  const [formStatus, setFormStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  // Form validation
  const validateForm = (formData) => {
    const errors = {};

    if (!formData.get('name')?.trim()) {
      errors.name = 'Name is required';
    }

    const email = formData.get('email')?.trim();
    if (!email) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }

    const contact = formData.get('contact')?.trim();
    if (!contact) {
      errors.contact = 'Contact number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(contact)) {
      errors.contact = 'Please enter a valid contact number';
    }

    if (!formData.get('subject')) {
      errors.subject = 'Please select a subject';
    }

    const message = formData.get('message')?.trim();
    if (!message) {
      errors.message = 'Message is required';
    } else if (message.length < 10) {
      errors.message = 'Message should be at least 10 characters long';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("loading");
    setFormMessage("");
    setFormErrors({});

    const formData = new FormData(e.currentTarget);
    const errors = validateForm(formData);

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormStatus("error");
      setFormMessage("Please correct the errors below");
      return;
    }

    const data = Object.fromEntries(formData.entries());
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          ...data,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setFormStatus("success");
        setShowSuccess(true);
        setFormMessage("Your message has been sent successfully! We'll get back to you within 24 hours.");
        formRef.current?.reset();
      } else {
        setFormStatus("error");
        setFormMessage(json.message || "Something went wrong. Please try again or contact us directly.");
      }
    } catch (err) {
      setFormStatus("error");
      setFormMessage("Network error. Please check your connection and try again.");
    }
  };

  // Enhanced floating label component with better contrast and validation
  const FloatingLabelInput = ({ type = "text", name, id, required, placeholder, rows, error, children }) => {
    const [value, setValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const isTextarea = type === "textarea";
    const Component = isTextarea ? "textarea" : "input";
    const hasValue = value.length > 0;
    const isFloating = hasValue || isFocused;

    return (
      <div className="relative group">
        <Component
          type={isTextarea ? undefined : type}
          name={name}
          id={id}
          required={required}
          rows={isTextarea ? rows : undefined}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full px-4 ${isTextarea ? 'py-4 pt-6' : 'py-4 pt-6'} bg-slate-800/70 border-2 ${error
            ? 'border-red-500 focus:border-red-400'
            : 'border-white/20 focus:border-secondary-400 hover:border-white/40'
            } rounded-xl text-white placeholder-transparent focus:outline-none transition-all duration-300 backdrop-blur-md ${isTextarea ? 'resize-none min-h-[120px]' : 'h-14'
            } ${error ? 'bg-red-900/20' : 'hover:bg-slate-700/70'}`}
          placeholder=" "
        />
        <label
          htmlFor={id}
          className={`absolute left-4 transition-all duration-300 pointer-events-none font-medium ${isFloating
            ? "-top-2 text-xs bg-slate-800/90 px-2 rounded text-secondary-300"
            : `${isTextarea ? 'top-4' : 'top-4'} text-base text-white/70`
            } ${error && !isFloating ? 'text-red-300' : ''}`}
        >
          {placeholder}
        </label>
        {error && (
          <p className="mt-1 text-sm text-red-400 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
        {children}
      </div>
    );
  };

  const teamMembers = [
    { name: "Sarah Johnson", role: "Lead Consultant" },
    { name: "Michael Chen", role: "Student Advisor" },
    { name: "Emma Davis", role: "Visa Specialist" }
  ];

  // Success component
  const SuccessMessage = () => (
    <div className="text-center py-16">
      <div className="mb-8">
        <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4 animate-bounce" />
        <h3 className="text-3xl font-bold text-white mb-4">Thank You!</h3>
        <p className="text-xl text-white/80 mb-6 max-w-md mx-auto">
          Your message has been sent successfully. We'll get back to you within 24 hours.
        </p>
        <button
          onClick={() => {
            setShowSuccess(false);
            setFormStatus("idle");
            setFormErrors({});
          }}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 transform"
        >
          Send Another Message
        </button>
      </div>
    </div>
  );

  return (
    <section id="ask-query" className="py-20 bg-gradient-to-b from-slate-900/60 via-slate-800/40 to-slate-900/60 relative overflow-hidden">
      {/* Subtle overlay to blend with hero background while keeping it visible */}
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]"></div>

      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-secondary-400/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-accent-400/10 rounded-full blur-xl animate-bounce"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get in <span className="bg-gradient-to-r from-secondary-400 to-accent-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Our expert team is ready to help you turn your international career goals into reality.
          </p>

          {/* Team Photos with enhanced hover tooltips */}
          <div className="flex justify-center items-center space-x-4 mb-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="group relative">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold text-lg border-3 border-white/20 group-hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                  <div className="bg-slate-800/95 backdrop-blur-sm rounded-lg px-4 py-2 text-sm text-white whitespace-nowrap shadow-xl border border-white/20">
                    <div className="font-semibold">{member.name}</div>
                    <div className="text-xs text-white/70">{member.role}</div>
                    {/* Tooltip arrow */}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45 border-l border-t border-white/20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Container - More transparent to show hero background */}
        <div className="bg-slate-800/30 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/30">
          {showSuccess ? (
            <SuccessMessage />
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
              <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY} />

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FloatingLabelInput
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Your Name"
                  error={formErrors.name}
                />

                <FloatingLabelInput
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="Your Email"
                  error={formErrors.email}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FloatingLabelInput
                  type="tel"
                  name="contact"
                  id="contact"
                  required
                  placeholder="Your Contact Number"
                  error={formErrors.contact}
                />

                <div className="relative">
                  <select
                    name="subject"
                    id="subject"
                    required
                    className={`w-full px-4 py-4 h-14 bg-slate-800/70 border-2 ${formErrors.subject
                      ? 'border-red-500 focus:border-red-400'
                      : 'border-white/20 focus:border-secondary-400 hover:border-white/40'
                      } rounded-xl text-white focus:outline-none transition-all duration-300 backdrop-blur-md appearance-none ${formErrors.subject ? 'bg-red-900/20' : 'hover:bg-slate-700/70'
                      }`}
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-slate-900 text-white/50">Select Subject</option>
                    <option value="general" className="bg-slate-900 text-white">General Inquiry</option>
                    <option value="scholarship" className="bg-slate-900 text-white">Scholarship Support</option>
                    <option value="visa" className="bg-slate-900 text-white">Visa Application</option>
                    <option value="jobs" className="bg-slate-900 text-white">Job Opportunities</option>
                    <option value="consultation" className="bg-slate-900 text-white">Free Consultation</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {formErrors.subject && (
                    <p className="mt-1 text-sm text-red-400 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formErrors.subject}
                    </p>
                  )}
                </div>
              </div>

              <FloatingLabelInput
                type="textarea"
                name="message"
                id="message"
                required
                rows={8}
                placeholder="Tell us about your goals and how we can help you..."
                error={formErrors.message}
              />

              {/* Status Message */}
              {formStatus !== "idle" && formStatus !== "success" && (
                <div className={`p-4 rounded-xl border ${formStatus === "error"
                  ? "bg-red-900/50 border-red-500/50 text-red-300"
                  : "bg-secondary-900/50 border-secondary-500/50 text-secondary-300"
                  }`}>
                  <div className="flex items-center space-x-2">
                    {formStatus === "loading" && (
                      <div className="w-4 h-4 border-2 border-secondary-300 border-t-transparent rounded-full animate-spin"></div>
                    )}
                    <p className="text-sm font-medium">{formMessage}</p>
                  </div>
                </div>
              )}

              {/* Submit Button - Full Width */}
              <button
                type="submit"
                disabled={formStatus === "loading"}
                className="w-full py-4 px-8 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold text-lg rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-secondary-500/30 transform hover:-translate-y-1 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-white/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {formStatus === "loading" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-5 h-5" />
                      <span>Send Your Message</span>
                    </>
                  )}
                </span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Information */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-slate-800/30 backdrop-blur-lg border border-white/20 rounded-2xl px-8 py-6">
            <div className="flex items-center space-x-3 text-white/90 hover:text-white transition-colors duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">+4915560894017</span>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/20"></div>

            <div className="flex items-center space-x-3 text-white/90 hover:text-white transition-colors duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">info@careerroam.com</span>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/20"></div>

            <div className="flex items-center space-x-3 text-white/90 hover:text-white transition-colors duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">Germany</span>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}
