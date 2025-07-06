"use client";
import React from 'react';
import { motion } from "framer-motion";
import { Target, Mail, Headset, Wrench, PhoneCall } from "lucide-react";
import joinUsImg from "../../../../public/join-us/join-us.jpg";
import Image from "next/image";
import {joinUsData} from "../../../data/joinUsData";

const JoinUsSection = () => {
  return (
    <div className="max-w-6xl mx-auto px-4">
        {/* About Section */}
        <motion.section
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Join
            <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent "> Our Team</span>
          </h2>
          {/* <p className="md:text-lg text-gray-700  max-w-3xl mx-auto">
            {joinUsData.sectionDesc}
          </p> */}
        </motion.section>

        {/* Vision Section */}
        <section className="flex flex-col-reverse lg:flex-row gap-10 items-start mb-12">
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-2xl md:text-4xl font-bold text-white  mb-4 flex items-center">
              <Target
                className="text-primary-600  dark:text-yellow-400 mr-2"
                size={30}
              />
              {joinUsData.subSection.title}
            </h3>
            <p className="md:text-lg text-white/80 ">
              {joinUsData.subSection.description}
            </p>
          </motion.div>
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={joinUsImg}
              alt="Mission Image"
              width={300}
                height={350}
              className="w-[95%] mx-auto lg:w-[600px] h-[275px] object-contain rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </section>
         
        

        {/* Contact Section */}
        {/* <motion.section
          className="text-center py-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className="text-3xl font-semibold text-gray-900  flex items-center justify-center">
            <Mail className="text-red-500  mr-2" size={30} />
            Contact Us
          </h3>
          <p className="text-lg text-gray-700  mb-6">
            Have questions? Reach out to us, and let's build the future of
            education together.
          </p>
          <p className="text-3xl font-bold bg-gradient-to-r from-[#e63946] via-[#6a0572] bg-clip-text text-transparent mb-6">
            +880 1703-394802
          </p>
          <button
            // href="mailto:hygieneplusbd.com"
            className=" transform -translate-x-1/2 bg-white shadow-[0_2px_15px_rgba(0,0,0,0.4)] px-5 sm:px-10 py-2 rounded-full text-black cursor-pointer transition-transform duration-300 text-xl hover:scale-105 ml-[10rem] sm:ml-[12rem]"
          >
            Get in Touch
          </button>
        </motion.section> */}
      </div>
  )
}

export default JoinUsSection;