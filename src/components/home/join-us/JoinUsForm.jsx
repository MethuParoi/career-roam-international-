"use client";

import React, { useRef, useState } from "react";
import {Button} from "@/components/ui/Navigation/Button";
import { Mail, MapPinHouse, Phone } from "lucide-react";
import { toast } from "react-toastify";

export default function JoinUsForm() {
  const formRef = useRef(null);
  const [formStatus, setFormStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("idle");
    setFormMessage("");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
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
        setFormMessage("Your information has been sent successfully.");
        toast.success("Your information has been sent successfully.");
        formRef.current?.reset();
      } else {
        setFormStatus("error");
        setFormMessage(json.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      setFormStatus("error");
      setFormMessage("Network error. Please try again later.");
    }
  };

  return (
    <section id="ask-query" className="py-12 ">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
          Become A Part of <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent">Our Family</span> 
        </h2>

        <div className="grid grid-cols-1 ">
          {/* Left content */}
          {/* <div className="flex flex-col justify-start space-y-4 bg-cover bg-center bg-no-repeat rounded-t-lg md:rounded-l-lg  p-6 shadow-lg"
            style={{
                backgroundImage: "url('/contact-form/contact_form.jpg')",
            }}>
            <h3 className="text-xl font-semibold text-secondary-300">Get in Touch</h3>
            <p className="text-secondary-200">
              Fill out the form and our team will get back to you shortly. Whether you have
              questions about our services, need guidance on your application, or want to
              know more about scholarships, we’re here to help.
            </p>
            {/* contact, email, and address }
            <div className="mt-5 flex flex-col gap-y-8">
              <div className="flex items-center gap-x-5">
                <div className="bg-secondary-700 p-2 lg:p-4 rounded-xl">
                  <Phone className="text-white"/>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-secondary-700">Contact</h4>
                  <p className="text-secondary-700">+4915560894017</p>
                </div>
              </div>

              <div className="flex items-center gap-x-5">
                <div className="bg-secondary-700 p-2 lg:p-4 rounded-xl">
                  <Mail className="text-white"/>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-secondary-700">Email</h4>
                  <p className="text-secondary-700">info@careerroam.com</p>
                </div>
              </div>

              <div className="flex items-center gap-x-5">
                <div className="bg-secondary-700 p-2 lg:p-4 rounded-xl">
                  <MapPinHouse className="text-white"/>
                 
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-secondary-700">Address</h4>
                  <p className="text-secondary-700">Germany</p>
                </div>
              </div>

              
            </div>
            
          </div> */}

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6 bg-slate-800/40 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl shadow-black/30"
          >
            <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY} />

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-1">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1">
                Education Level
              </label>
              <input
                type="text"
                name="education_level"
                id="education_level"
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="E.g., Bachelor's, Master's, etc."
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-white/80 mb-1">
                Educational Institute
              </label>
              <input
                type="text"
                name="educational_institute"
                id="educational_institute"
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="E.g. University of XYZ"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-white/80 mb-1">
                CV* (Upload your CV in google drive, share public link here)
              </label>
              <input
                type="text"
                name="cv_link"
                id="cv_link"
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="https://drive.google.com/file/d/your-file-id/view?usp=sharing"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-1">
                Cover Letter
              </label>
              <textarea
                name="cover_letter"
                id="cover_letter"
                rows={6}
                required
                className="w-full px-4 py-2 border-2 border-secondary-500/50 rounded-lg focus:ring-secondary-500 focus:border-secondary-500/50 text-white/80"
                placeholder="Write cover letter here..."
              />
            </div>

            {formStatus && (
              <p
                className={`text-sm ${
                  formStatus === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {formMessage}
              </p>
            )}

            <div className="text-right">
              <Button className="bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-200" variant="default" size="lg">
                Submit
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
