"use client";
import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";
import data from "@/public/data.json";
import { useState } from "react";
const ContactForm = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };
  return (
    <div>
      {/* Contact Form & Info */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Send Us a Message
                </h2>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="form-label">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="form-input"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="form-label">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="form-input"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="form-input"
                        placeholder="Enter your email address"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="form-label">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="form-input"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="form-label">
                      Service Type
                    </label>
                    <select id="service" name="service" className="form-input">
                      <option value="">Select a service</option>
                      <option value="airport-transfers">
                        Airport Transfers
                      </option>
                      <option value="corporate-travel">Corporate Travel</option>
                      <option value="event-chauffeur">Event Chauffeur</option>
                      <option value="hourly-service">Hourly As-Directed</option>
                      <option value="city-to-city">City-to-City Rides</option>
                      <option value="vip-security">VIP & Security</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="form-label">
                      Travel Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="form-textarea"
                      placeholder="Tell us about your transportation needs..."
                    ></textarea>
                  </div>

                  <div>
                    <button
                      onClick={openPopup}
                      className="btn-primary w-full text-lg py-4"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Emergency Service */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
                <div className="flex items-center gap-3 mb-4">
                  <FaShieldAlt className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-bold text-red-900">
                    Emergency Service
                  </h3>
                </div>
                <p className="text-red-700 mb-4">
                  Need immediate assistance? Call our 24/7 emergency line:
                </p>
                <a
                  href={`tel:${data.company.tel}`}
                  className="text-2xl font-bold text-red-600 hover:text-red-700 transition-colors"
                >
                  {data.company.phone}
                </a>
              </div>

              {/* General Contact */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FaPhone className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-gray-600">Phone</div>
                      <div className="font-semibold text-gray-900">
                        {data.company.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaEnvelope className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-gray-600">Email</div>
                      <div className="font-semibold text-gray-900">
                        {data.company.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-gray-600">Address</div>
                      <div className="font-semibold text-gray-900">
                        {data.company.address}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaClock className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-gray-600">Hours</div>
                      <div className="font-semibold text-gray-900">
                        {data.company.hours}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                  >
                    <FaArrowRight className="w-4 h-4" />
                    View Our Services
                  </Link>
                  <Link
                    href="/fleet"
                    className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                  >
                    <FaArrowRight className="w-4 h-4" />
                    Explore Our Fleet
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                  >
                    <FaArrowRight className="w-4 h-4" />
                    Learn About Us
                  </Link>
                </div>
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="text-center">
              <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <FaPhone className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Request Booking
              </h3>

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
  );
};

export default ContactForm;
