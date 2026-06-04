"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const features = [
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Expert Counsellors",
    description: "Our certified counsellors bring decades of combined experience, providing personalized guidance tailored to your unique academic profile and career aspirations.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12 12 0 01.665 6.479A12 12 0 0112 20.055a12 12 0 01-6.824-2.998 12 12 0 01.665-6.479L12 14z" />
        <path d="M12 14v10" />
      </svg>
    ),
    title: "University Partnerships",
    description: "Direct partnerships with over 300 universities worldwide ensure priority applications, exclusive scholarships, and streamlined admission processes for our students.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: "Visa Expertise",
    description: "With a 98% visa approval rate, our documentation specialists and interview coaches prepare you thoroughly for every step of the visa application process.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: "Student Success",
    description: "Over 15,000 success stories and counting. Our track record speaks for itself - from application to arrival, we ensure your journey is smooth and successful.",
  },
]

const achievements = [
  { number: "10+", label: "Years of Excellence" },
  { number: "15000+", label: "Students Placed" },
  { number: "98%", label: "Visa Success Rate" },
  { number: "300+", label: "Partner Universities" },
]

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" ref={ref} className="relative py-24 bg-gradient-to-b from-white to-gray-50/50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-l from-[#0B3B7A]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-r from-[#1D4ED8]/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-block px-4 py-2 rounded-full bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-medium mb-4"
          >
            About Bold Overseas
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6 leading-tight">
            Your Trusted Partner In{" "}
            <span className="bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] bg-clip-text text-transparent">
              Global Education
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Bold Overseas has been transforming study abroad dreams into reality for over a decade. Our comprehensive approach combines industry expertise with personalized attention, ensuring every student receives the guidance they deserve on their path to global academic excellence.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8] flex items-center justify-center">
                  {/* Professional imagery placeholder */}
                  <div className="relative w-full h-full p-8 flex flex-col items-center justify-center">
                    {/* Globe and students visualization */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 flex items-center justify-center opacity-10"
                    >
                      <svg viewBox="0 0 200 200" className="w-full h-full">
                        <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="5,5" />
                        <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="3,3" />
                        <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2,2" />
                      </svg>
                    </motion.div>

                    {/* Text content */}
                    <div className="relative z-10 text-center text-white">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={inView ? { scale: 1, opacity: 1 } : {}}
                        transition={{ delay: 0.5 }}
                        className="mb-4"
                      >
                        <svg viewBox="0 0 24 24" className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" strokeWidth="1">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                          <path d="M2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />
                        </svg>
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2">Global Reach</h3>
                      <p className="text-white/80 text-sm max-w-xs mx-auto">
                        Connecting Indian students to world-class universities across 12+ countries
                      </p>
                    </div>

                    {/* Floating country badges */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-8 left-8 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium"
                    >
                      USA
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute top-12 right-8 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium"
                    >
                      UK
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                      className="absolute bottom-12 left-12 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium"
                    >
                      Canada
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                      className="absolute bottom-8 right-12 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium"
                    >
                      Australia
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Achievement Stats Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
              >
                <div className="grid grid-cols-2 gap-4">
                  {achievements.slice(0, 2).map((item) => (
                    <div key={item.label} className="text-center px-3 py-2">
                      <div className="text-2xl font-bold text-[#0B3B7A]">{item.number}</div>
                      <div className="text-xs text-gray-500">{item.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-dashed border-[#0B3B7A]/20 rounded-full" />
            </div>
          </motion.div>

          {/* Right - Features */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B3B7A] mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl lg:text-4xl font-bold text-[#0B3B7A] mb-2">{item.number}</div>
              <div className="text-gray-600 text-sm">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
