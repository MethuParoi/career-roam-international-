"use client";

import React, { useRef, useState, useEffect } from "react";
import { Mail, MapPin, Phone, MessageSquare, CheckCircle, X } from "lucide-react";
import { fetchAllAdmins } from '@/lib/teamManagement';

export default function QueryForm() {
  const formRef = useRef(null);
  const [formStatus, setFormStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch team members
  const fetchTeamMembers = async () => {
    try {
      setLoading(true);
      const allTeamMembers = await fetchAllAdmins();
      // Show only first 3 members
      setTeamMembers(allTeamMembers.slice(0, 3));
      setLoading(false);
    } catch (error) {
      setLoading(false);
      // Fallback to static data if fetch fails
      setTeamMembers([
        { name: "Sarah Johnson", role: "Lead Consultant" },
        { name: "Michael Chen", role: "Student Advisor" },
        { name: "Emma Davis", role: "Visa Specialist" }
      ]);
      console.error('Error fetching team members:', error);
    }
  }

  useEffect(() => {
    fetchTeamMembers();
  }, []);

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
        toast.success("Your message has been sent successfully.");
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
      <div id="query_form" className="group relative">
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
          className={`w-full px-4 ${isTextarea ? "py-4 pt-6" : "py-4 pt-6"} border-2 bg-slate-800/70 ${
            error
              ? "border-red-500 focus:border-red-400"
              : "focus:border-secondary-400 border-white/20 hover:border-white/40"
          } rounded-xl text-white placeholder-transparent backdrop-blur-md transition-all duration-300 focus:outline-none ${
            isTextarea ? "min-h-[100px] resize-none" : "h-14"
          } ${error ? "bg-red-900/20" : "hover:bg-slate-700/70"}`}
          placeholder=" "
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 font-medium transition-all duration-300 ${
            isFloating
              ? "text-secondary-300 -top-2 rounded bg-slate-800/90 px-2 text-xs"
              : `${isTextarea ? "top-4" : "top-4"} text-base text-white/70`
          } ${error && !isFloating ? "text-red-300" : ""}`}
        >
          {placeholder}
        </label>
        {error && (
          <p className="mt-1 flex items-center text-sm text-red-400">
            <svg
              className="mr-1 h-4 w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}
        {children}
      </div>
    );
  };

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="bg-gradient-to-r from-secondary-400 to-accent-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-white/80 mb-6 max-w-3xl mx-auto leading-relaxed">
            Ready to take the next step in your international career journey? Connect with our expert team and let's turn your aspirations into achievements.
          </p>
        </div>

        {/* Team Members Section - Full Width at Top */}
        <div className="mb-8">
          <div className="bg-slate-800/40 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl shadow-black/30">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Meet Our Team
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {loading ? (
                // Loading placeholder
                Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-slate-700/30 border border-white/10 animate-pulse">
                    <div className="w-12 h-12 bg-slate-600/50 rounded-full flex-shrink-0"></div>
                    <div>
                      <div className="h-4 bg-slate-600/50 rounded mb-1"></div>
                      <div className="h-3 bg-slate-600/50 rounded w-20"></div>
                    </div>
                  </div>
                ))
              ) : (
                teamMembers.map((member, index) => (
                  <div key={member.id || index} className="flex items-center space-x-3 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-white/10 group">
                    {member.img ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 group-hover:scale-110 transition-all duration-300 shadow-lg flex-shrink-0 relative">
                        <img 
                          src={member.img} 
                          alt={member.name || 'Team Member'} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to initials if image fails to load
                            const fallback = e.target.parentElement.querySelector('.fallback-initials');
                            e.target.style.display = 'none';
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                        <div className="fallback-initials absolute inset-0 w-full h-full bg-gradient-to-br from-secondary-500 to-accent-500 rounded-full items-center justify-center text-white font-bold text-base hidden">
                          {(member.name || 'N A').split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-base border-2 border-white/20 group-hover:scale-110 transition-all duration-300 shadow-lg flex-shrink-0">
                        {(member.name || 'N A').split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <p className="text-white font-semibold text-base">{member.name || 'Team Member'}</p>
                      <p className="text-white/70 text-xs">{member.designation || member.role || 'Team Member'}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-secondary-900/30 to-accent-900/30 rounded-2xl border border-secondary-500/20">
              <p className="text-white/80 text-lg leading-relaxed text-center">
                Our experienced team is dedicated to helping you achieve your international career goals.
                <br />
                We provide personalized guidance every step of the way.
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Layout Container - Contact Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Left Column - Contact Information (35% width) */}
          <div className="lg:col-span-4">
            <div className="bg-slate-800/40 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl shadow-black/30 h-full">
              <h3 className="text-2xl font-bold text-white mb-6 text-center lg:text-left">
                Connect with Us
              </h3>

              <div className="space-y-6">
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium">Call Us</p>
                    <p className="text-white font-semibold text-sm">+4915560894017</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium">Email Us</p>
                    <p className="text-white font-semibold text-sm">info@careerroam.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium">Location</p>
                    <p className="text-white font-semibold text-sm">Germany</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium">Response Time</p>
                    <p className="text-white font-semibold text-sm">Within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form (65% width) */}
          <div className="lg:col-span-8">
            <div className="bg-slate-800/30 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl shadow-black/30 h-full">
              {showSuccess ? (
                <SuccessMessage />
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 h-full flex flex-col">
                  <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY} />

                  <div className="mb-3">
                    <h3 className="text-3xl font-bold text-white mb-2">
                      Send us a <span className="bg-gradient-to-r from-secondary-400 to-accent-400 bg-clip-text text-transparent">Message</span>
                    </h3>
                    <p className="text-white/70 text-sm">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </p>
                  </div>

                  {/* Form Fields */}
                  <div className="flex-1 space-y-4">
                    {/* Row 1: Name and Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    {/* Row 2: Contact and Subject on same row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    {/* Row 3: Message textarea (full width but reduced height) */}
                    <FloatingLabelInput
                      type="textarea"
                      name="message"
                      id="message"
                      required
                      rows={4}
                      placeholder="Tell us about your goals and how we can help you..."
                      error={formErrors.message}
                    />
                  </div>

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

                  {/* Submit Button */}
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
          </div>
        </div>
      </div>
    </section >
  );
}
