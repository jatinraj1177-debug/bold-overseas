"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSearchParams } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Ireland",
  "France",
  "Cyprus",
  "Germany",
  "Slovakia",
  "Russia",
  "Georgia",
  "Kyrgyzstan",
]

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
]

export default function BookConsultationPage() {
  const searchParams = useSearchParams()
  const preselectedCountry = searchParams.get("country") || ""
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    preferredCountry: preselectedCountry,
    preferredDate: "",
    preferredTime: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (preselectedCountry) {
      setFormData(prev => ({ ...prev, preferredCountry: preselectedCountry }))
    }
  }, [preselectedCountry])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required"
    } else if (!/^[0-9]{10}$/.test(formData.mobile.replace(/\s/g, ""))) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number"
    }
    if (!formData.preferredCountry) newErrors.preferredCountry = "Please select a country"
    if (!formData.preferredDate) newErrors.preferredDate = "Please select a date"
    if (!formData.preferredTime) newErrors.preferredTime = "Please select a time"
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  // Get maximum date (30 days from now)
  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 30)
    return maxDate.toISOString().split("T")[0]
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-[#1D4ED8]/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-[#0B3B7A]/5 rounded-full blur-[80px]" />
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0B3B7A]/10 to-[#1D4ED8]/10 text-[#0B3B7A] text-sm font-semibold mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for Consultation
            </motion.span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B3B7A] mb-6 leading-tight">
              Book A Call With{" "}
              <span className="bg-gradient-to-r from-[#0B3B7A] via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                Our CEO
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get personalized guidance for your international education journey directly from our CEO. 
              Schedule a one-on-one consultation to discuss your goals and create a roadmap to success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid lg:grid-cols-5 gap-10"
                >
                  {/* Left Side - Benefits */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 space-y-8"
                  >
                    {/* CEO Card */}
                    <div className="relative rounded-3xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8]" />
                      <div className="relative p-8">
                        <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Personal Consultation</h3>
                        <p className="text-white/80 text-sm leading-relaxed">
                          Connect directly with our CEO who has helped over 15,000+ students achieve their dreams of studying abroad.
                        </p>
                        
                        <div className="mt-8 space-y-4">
                          <div className="flex items-center gap-3 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-sm">30-minute personalized session</span>
                          </div>
                          <div className="flex items-center gap-3 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-sm">Expert university recommendations</span>
                          </div>
                          <div className="flex items-center gap-3 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                            </div>
                            <span className="text-sm">Customized roadmap & timeline</span>
                          </div>
                          <div className="flex items-center gap-3 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-sm">Scholarship & financial guidance</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100">
                        <div className="text-3xl font-bold text-[#0B3B7A] mb-1">98%</div>
                        <div className="text-sm text-gray-600">Visa Success Rate</div>
                      </div>
                      <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100">
                        <div className="text-3xl font-bold text-[#0B3B7A] mb-1">15K+</div>
                        <div className="text-sm text-gray-600">Students Placed</div>
                      </div>
                    </div>

                    {/* Trust Badge */}
                    <div className="p-6 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-green-800 mb-1">100% Free Consultation</h4>
                          <p className="text-sm text-green-700">
                            No charges for this consultation. We believe in helping students make informed decisions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Side - Form */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-3"
                  >
                    <div className="relative rounded-3xl overflow-hidden">
                      {/* Glassmorphism Background */}
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-xl" />
                      <div className="absolute inset-0 rounded-3xl border border-gray-200 shadow-xl" />
                      
                      <form onSubmit={handleSubmit} className="relative p-8 lg:p-10">
                        <h2 className="text-2xl font-bold text-[#0B3B7A] mb-8">Schedule Your Consultation</h2>
                        
                        <div className="space-y-6">
                          {/* Name */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="Enter your full name"
                              className={`w-full px-4 py-3.5 rounded-xl border ${
                                errors.name ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                              } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all`}
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                          </div>

                          {/* Email & Mobile */}
                          <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="your@email.com"
                                className={`w-full px-4 py-3.5 rounded-xl border ${
                                  errors.email ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                                } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all`}
                              />
                              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mobile Number <span className="text-red-500">*</span>
                              </label>
                              <div className="flex">
                                <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-600 text-sm">
                                  +91
                                </span>
                                <input
                                  type="tel"
                                  name="mobile"
                                  value={formData.mobile}
                                  onChange={handleInputChange}
                                  placeholder="9876543210"
                                  className={`w-full px-4 py-3.5 rounded-r-xl border ${
                                    errors.mobile ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                                  } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all`}
                                />
                              </div>
                              {errors.mobile && <p className="mt-1 text-xs text-red-500">{errors.mobile}</p>}
                            </div>
                          </div>

                          {/* Preferred Country */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Preferred Study Destination <span className="text-red-500">*</span>
                            </label>
                            <select
                              name="preferredCountry"
                              value={formData.preferredCountry}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3.5 rounded-xl border ${
                                errors.preferredCountry ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                              } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all appearance-none cursor-pointer`}
                            >
                              <option value="">Select a country</option>
                              {countries.map((country) => (
                                <option key={country} value={country}>
                                  {country}
                                </option>
                              ))}
                            </select>
                            {errors.preferredCountry && <p className="mt-1 text-xs text-red-500">{errors.preferredCountry}</p>}
                          </div>

                          {/* Date & Time */}
                          <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Preferred Date <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="date"
                                name="preferredDate"
                                value={formData.preferredDate}
                                onChange={handleInputChange}
                                min={getMinDate()}
                                max={getMaxDate()}
                                className={`w-full px-4 py-3.5 rounded-xl border ${
                                  errors.preferredDate ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                                } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all`}
                              />
                              {errors.preferredDate && <p className="mt-1 text-xs text-red-500">{errors.preferredDate}</p>}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Preferred Time <span className="text-red-500">*</span>
                              </label>
                              <select
                                name="preferredTime"
                                value={formData.preferredTime}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3.5 rounded-xl border ${
                                  errors.preferredTime ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"
                                } focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all appearance-none cursor-pointer`}
                              >
                                <option value="">Select a time</option>
                                {timeSlots.map((time) => (
                                  <option key={time} value={time}>
                                    {time} IST
                                  </option>
                                ))}
                              </select>
                              {errors.preferredTime && <p className="mt-1 text-xs text-red-500">{errors.preferredTime}</p>}
                            </div>
                          </div>

                          {/* Message */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Message (Optional)
                            </label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleInputChange}
                              rows={4}
                              placeholder="Tell us about your education goals, questions, or any specific topics you'd like to discuss..."
                              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:bg-white outline-none transition-all resize-none"
                            />
                          </div>

                          {/* Submit Button */}
                          <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? (
                              <>
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Scheduling...
                              </>
                            ) : (
                              <>
                                <span>Schedule Consultation</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </>
                            )}
                          </motion.button>

                          {/* Privacy Note */}
                          <p className="text-xs text-gray-500 text-center">
                            By submitting this form, you agree to our privacy policy. We will never share your information with third parties.
                          </p>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                /* Success Screen */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-2xl mx-auto"
                >
                  <div className="relative rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-green-50/50 to-white" />
                    <div className="absolute inset-0 rounded-3xl border border-green-100 shadow-xl" />
                    
                    <div className="relative p-10 lg:p-16 text-center">
                      {/* Success Icon */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 mx-auto mb-8 flex items-center justify-center shadow-lg shadow-green-500/30"
                      >
                        <motion.svg
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                          className="w-12 h-12 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <motion.path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </motion.svg>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h2 className="text-3xl font-bold text-[#0B3B7A] mb-4">
                          Consultation Scheduled!
                        </h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                          Thank you for booking a consultation with us. We have received your request and will send you a confirmation email shortly.
                        </p>

                        {/* Booking Details */}
                        <div className="bg-white rounded-2xl p-6 mb-8 text-left shadow-md border border-gray-100">
                          <h3 className="font-semibold text-[#0B3B7A] mb-4 text-center">Your Booking Details</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between py-2 border-b border-gray-100">
                              <span className="text-gray-500 text-sm">Name</span>
                              <span className="font-medium text-gray-800 text-sm">{formData.name}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                              <span className="text-gray-500 text-sm">Email</span>
                              <span className="font-medium text-gray-800 text-sm">{formData.email}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                              <span className="text-gray-500 text-sm">Country Interest</span>
                              <span className="font-medium text-gray-800 text-sm">{formData.preferredCountry}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                              <span className="text-gray-500 text-sm">Date</span>
                              <span className="font-medium text-gray-800 text-sm">
                                {new Date(formData.preferredDate).toLocaleDateString("en-IN", {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </span>
                            </div>
                            <div className="flex justify-between py-2">
                              <span className="text-gray-500 text-sm">Time</span>
                              <span className="font-medium text-gray-800 text-sm">{formData.preferredTime} IST</span>
                            </div>
                          </div>
                        </div>

                        {/* What Happens Next */}
                        <div className="bg-[#0B3B7A]/5 rounded-2xl p-6 mb-8 text-left">
                          <h4 className="font-semibold text-[#0B3B7A] mb-4">What Happens Next?</h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-[#0B3B7A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                              <p className="text-sm text-gray-700">You will receive a confirmation email with meeting details</p>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-[#0B3B7A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                              <p className="text-sm text-gray-700">Our team will send you a Google Meet/Zoom link</p>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-[#0B3B7A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</div>
                              <p className="text-sm text-gray-700">Join the call at the scheduled time and date</p>
                            </div>
                          </div>
                        </div>

                        {/* Contact Info */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                          <a
                            href="https://wa.me/919717114433"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp Us
                          </a>
                          <a
                            href="tel:+919717114433"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0B3B7A] hover:bg-[#0B3B7A]/90 text-white font-semibold rounded-xl transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Call Us Now
                          </a>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
