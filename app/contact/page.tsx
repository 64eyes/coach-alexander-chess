"use client";

import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic will be added later
    console.log("Form submitted:", formData);
  };

  return (
    <main className="w-full bg-gradient-to-b from-[var(--color-bg-light)] to-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-700">
            Whether you are a parent, school, or organization, I'm here to help develop strategic thinkers and confident learners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-6">
                Contact Details
              </h2>
              
              {/* Phone/WhatsApp */}
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <Phone className="w-6 h-6 text-[var(--color-gold)] mr-3" />
                  <span className="font-semibold text-gray-700">Phone / WhatsApp</span>
                </div>
                <a
                  href="tel:09014387043"
                  className="text-2xl md:text-3xl font-bold text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors block"
                >
                  09014387043
                </a>
              </div>

              {/* Email */}
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <Mail className="w-6 h-6 text-[var(--color-gold)] mr-3" />
                  <span className="font-semibold text-gray-700">Email</span>
                </div>
                <a
                  href="mailto:contact@coachalexander.com"
                  className="text-2xl md:text-3xl font-bold text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors break-all"
                >
                  contact@coachalexander.com
                </a>
              </div>

              {/* Location */}
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <MapPin className="w-6 h-6 text-[var(--color-gold)] mr-3" />
                  <span className="font-semibold text-gray-700">Location</span>
                </div>
                <p className="text-2xl md:text-3xl font-bold text-[var(--color-charcoal)]">
                  Nigeria
                </p>
                <p className="text-lg text-gray-600 mt-2">
                  Open to International Projects
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-6">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-[var(--color-charcoal)] mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[var(--color-gold)] focus:outline-none transition-colors text-[var(--color-charcoal)] text-lg"
                  placeholder="Your name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[var(--color-charcoal)] mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[var(--color-gold)] focus:outline-none transition-colors text-[var(--color-charcoal)] text-lg"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[var(--color-charcoal)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[var(--color-gold)] focus:outline-none transition-colors text-[var(--color-charcoal)] text-lg resize-none"
                  placeholder="Tell me about your chess coaching needs, school program, or partnership opportunity..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

