"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const trustMetrics = [
  { number: "15,000+", label: "Success Stories" },
  { number: "98%", label: "Visa Approval Rate" },
  { number: "100+", label: "University Partnerships" },
]

const stats = [
  { number: "300+", label: "Universities" },
  { number: "98%", label: "Visa Success" },
  { number: "20,000+", label: "Students Guided" },
  { number: "100+", label: "Global Partners" },
]

// Country flag patterns for BOLD letters
const countryFlags = {
  B: { country: "USA", colors: ["#002868", "#BF0A30", "#FFFFFF"] },
  O: { country: "UK", colors: ["#012169", "#C8102E", "#FFFFFF"] },
  L: { country: "Canada", colors: ["#FF0000", "#FFFFFF", "#FF0000"] },
  D: { country: "Australia", colors: ["#00008B", "#FFFFFF", "#FF0000"] },
}

export default function HeroSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen bg-white overflow-hidden pt-24 pb-16"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* World Map Background */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg viewBox="0 0 1200 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0B3B7A" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Simplified continents */}
            <g fill="#0B3B7A" opacity="0.3">
              <ellipse cx="200" cy="250" rx="120" ry="100" />
              <ellipse cx="500" cy="200" rx="80" ry="120" />
              <ellipse cx="700" cy="280" rx="150" ry="100" />
              <ellipse cx="950" cy="350" rx="80" ry="60" />
            </g>
          </svg>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-[15%] w-20 h-20 opacity-10"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-[#0B3B7A]">
            <path d="M12 14l9-5-9-5-9 5 9 5z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 14l6.16-3.422a12 12 0 01.665 6.479A12 12 0 0112 20.055a12 12 0 01-6.824-2.998 12 12 0 01.665-6.479L12 14z" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-48 left-[10%] w-16 h-16 opacity-10"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-[#1D4ED8]">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="currentColor" />
          </svg>
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-48 right-[20%] w-12 h-12 opacity-10"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#0B3B7A]">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </motion.div>

        {/* Gradient Orbs */}
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#0B3B7A]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-[#1D4ED8]/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B3B7A]/5 border border-[#0B3B7A]/10"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-[#0B3B7A]">Trusted by 15,000+ Students</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-[#0B3B7A]">
                Your Dream.
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-[#0B3B7A]">
                Our Guidance.
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1]">
                <span className="bg-gradient-to-r from-[#0B3B7A] via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                  Global Opportunities.
                </span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-lg lg:text-xl text-gray-600 max-w-xl leading-relaxed">
              Begin your global academic journey with expert guidance at every step. Bold Overseas helps students achieve international education goals through strategic planning, expert counselling, and end-to-end support.
            </p>

            {/* Trust Metrics */}
            <div className="flex flex-wrap gap-6 lg:gap-8">
              {trustMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl lg:text-3xl font-bold text-[#0B3B7A]">{metric.number}</div>
                  <div className="text-sm text-gray-500">{metric.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-shadow"
              >
                Book A Call With CEO
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-full border-2 border-[#0B3B7A]/20 text-[#0B3B7A] font-semibold hover:border-[#0B3B7A]/40 hover:bg-[#0B3B7A]/5 transition-all"
              >
                Start Free Assessment
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right - BOLD Typography Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg">
              {/* BOLD Letters with Country Flags */}
              <div className="flex justify-center items-end gap-2 sm:gap-4">
                {/* B - USA */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="relative">
                    <svg viewBox="0 0 100 140" className="w-20 sm:w-28 lg:w-32 h-auto">
                      <defs>
                        <clipPath id="clipB">
                          <text x="50" y="110" fontSize="120" fontWeight="900" fontFamily="Inter, sans-serif" textAnchor="middle">B</text>
                        </clipPath>
                        <linearGradient id="usaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#BF0A30" />
                          <stop offset="15%" stopColor="#FFFFFF" />
                          <stop offset="30%" stopColor="#BF0A30" />
                          <stop offset="45%" stopColor="#FFFFFF" />
                          <stop offset="60%" stopColor="#BF0A30" />
                          <stop offset="75%" stopColor="#FFFFFF" />
                          <stop offset="90%" stopColor="#BF0A30" />
                        </linearGradient>
                      </defs>
                      <g clipPath="url(#clipB)">
                        <rect width="100" height="140" fill="url(#usaGrad)" />
                        <rect width="40" height="75" fill="#002868" />
                        {/* Stars simplified */}
                        {[...Array(6)].map((_, i) => (
                          <circle key={i} cx={10 + (i % 3) * 10} cy={15 + Math.floor(i / 3) * 20} r="3" fill="white" />
                        ))}
                      </g>
                    </svg>
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0B3B7A] bg-white px-2 py-1 rounded-full shadow-md"
                    >
                      USA
                    </motion.div>
                  </div>
                </motion.div>

                {/* O - UK */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="relative">
                    <svg viewBox="0 0 100 140" className="w-20 sm:w-28 lg:w-32 h-auto">
                      <defs>
                        <clipPath id="clipO">
                          <text x="50" y="110" fontSize="120" fontWeight="900" fontFamily="Inter, sans-serif" textAnchor="middle">O</text>
                        </clipPath>
                      </defs>
                      <g clipPath="url(#clipO)">
                        <rect width="100" height="140" fill="#012169" />
                        {/* Union Jack simplified */}
                        <path d="M0,0 L100,140 M100,0 L0,140" stroke="white" strokeWidth="14" />
                        <path d="M0,0 L100,140 M100,0 L0,140" stroke="#C8102E" strokeWidth="8" />
                        <path d="M50,0 L50,140 M0,70 L100,70" stroke="white" strokeWidth="20" />
                        <path d="M50,0 L50,140 M0,70 L100,70" stroke="#C8102E" strokeWidth="12" />
                      </g>
                    </svg>
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0B3B7A] bg-white px-2 py-1 rounded-full shadow-md"
                    >
                      UK
                    </motion.div>
                  </div>
                </motion.div>

                {/* L - Canada */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="relative">
                    <svg viewBox="0 0 100 140" className="w-20 sm:w-28 lg:w-32 h-auto">
                      <defs>
                        <clipPath id="clipL">
                          <text x="50" y="110" fontSize="120" fontWeight="900" fontFamily="Inter, sans-serif" textAnchor="middle">L</text>
                        </clipPath>
                      </defs>
                      <g clipPath="url(#clipL)">
                        <rect width="25" height="140" fill="#FF0000" />
                        <rect x="25" width="50" height="140" fill="#FFFFFF" />
                        <rect x="75" width="25" height="140" fill="#FF0000" />
                        {/* Maple leaf simplified */}
                        <path d="M50,30 L55,50 L70,45 L60,60 L75,75 L55,70 L50,90 L45,70 L25,75 L40,60 L30,45 L45,50 Z" fill="#FF0000" />
                      </g>
                    </svg>
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0B3B7A] bg-white px-2 py-1 rounded-full shadow-md"
                    >
                      Canada
                    </motion.div>
                  </div>
                </motion.div>

                {/* D - Australia */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="relative">
                    <svg viewBox="0 0 100 140" className="w-20 sm:w-28 lg:w-32 h-auto">
                      <defs>
                        <clipPath id="clipD">
                          <text x="50" y="110" fontSize="120" fontWeight="900" fontFamily="Inter, sans-serif" textAnchor="middle">D</text>
                        </clipPath>
                      </defs>
                      <g clipPath="url(#clipD)">
                        <rect width="100" height="140" fill="#00008B" />
                        {/* Union Jack corner simplified */}
                        <rect width="40" height="55" fill="#012169" />
                        <path d="M0,0 L40,55 M40,0 L0,55" stroke="white" strokeWidth="6" />
                        <path d="M0,0 L40,55 M40,0 L0,55" stroke="#C8102E" strokeWidth="3" />
                        <path d="M20,0 L20,55 M0,27.5 L40,27.5" stroke="white" strokeWidth="8" />
                        <path d="M20,0 L20,55 M0,27.5 L40,27.5" stroke="#C8102E" strokeWidth="4" />
                        {/* Southern Cross stars */}
                        <circle cx="70" cy="100" r="5" fill="white" />
                        <circle cx="85" cy="80" r="4" fill="white" />
                        <circle cx="75" cy="60" r="4" fill="white" />
                        <circle cx="55" cy="75" r="3" fill="white" />
                        <circle cx="60" cy="95" r="3" fill="white" />
                      </g>
                    </svg>
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0B3B7A] bg-white px-2 py-1 rounded-full shadow-md"
                    >
                      Australia
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Flying planes animation */}
              <motion.div
                animate={{
                  x: [-200, 300],
                  y: [50, -50],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "linear",
                }}
                className="absolute top-10 left-0"
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#0B3B7A]/30" fill="currentColor">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-32 h-32 border border-dashed border-[#0B3B7A]/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-5 -left-5 w-24 h-24 border border-dashed border-[#1D4ED8]/10 rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16"
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all text-center"
            >
              <h3 className="text-3xl lg:text-4xl font-bold text-[#0B3B7A]">{item.number}</h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
