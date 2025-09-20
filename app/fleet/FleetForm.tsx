'use client'

import Link from "next/link";
import { IconType } from "react-icons";
import { 
  FaCarSide, 
  FaCheck, 
  FaArrowRight, 
  FaUsers,
  FaStar,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaClock,
  FaTools
} from "react-icons/fa";
import data from "@/public/data.json";
import { useState } from "react";


const FleetForm = () => {
       const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div>
       {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Need a Custom Quote?
              </h2>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Contact us to discuss your specific requirements and get a personalized quote for your luxury transportation needs.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/80">
                  <FaPhone className="w-5 h-5 text-primary" />
                  <span>{data.company.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-white/80">
                  <FaEnvelope className="w-5 h-5 text-primary" />
                  <span>{data.company.email}</span>
                </div>
                <div className="flex items-center gap-3 text-white/80">
                  <FaMapMarkerAlt className="w-5 h-5 text-primary" />
                  <span>{data.company.address}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Contact Form</h3>
              <div className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Message" 
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-primary resize-none"
                  ></textarea>
                </div>
                <button 
                  onClick={openPopup}
                  className="inline-flex items-center justify-center w-full rounded-xl bg-primary text-secondary px-6 py-3 font-semibold hover:bg-primary/90 transition-all duration-200"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="text-center">
              <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <FaPhone className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Request Booking</h3>
              
              <div className="space-y-4 mb-6">
                <p className="text-lg text-gray-700">
                  Your ride is just a call away – book now!
                </p>
                <p className="text-lg text-gray-700">
                  Tap to call & book your ride instantly!
                </p>
              </div>
              
              <a 
                href={`tel:${data.company.tel}`}
                className="inline-flex items-center justify-center w-full rounded-xl bg-primary text-secondary px-6 py-3 font-semibold hover:bg-primary/90 transition-all duration-200 mb-4"
              >
                <FaPhone className="mr-2" />
                Call Now: {data.company.phone}
              </a>
              
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center w-full rounded-xl border-2 border-primary text-primary px-6 py-3 font-semibold hover:bg-primary/10 transition-all duration-200"
              >
                Book Online
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FleetForm
