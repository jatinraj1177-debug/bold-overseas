"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface CountryData {
  name: string
  code: string
  flag: string
  universities: string[]
  courses: string[]
  tuitionFees: string
  scholarships: string
  visa: string
  cities: string[]
  intakes: string[]
  coordinates: { x: number; y: number }
}

const countries: CountryData[] = [
  {
    name: 'United Kingdom',
    code: 'UK',
    flag: '🇬🇧',
    universities: ['Oxford University', 'Cambridge University', 'Imperial College London', 'UCL', 'LSE'],
    courses: ['Business & Management', 'Engineering', 'Law', 'Medicine', 'Arts & Design'],
    tuitionFees: '£12,000 - £38,000/year',
    scholarships: 'Chevening, Commonwealth, GREAT Scholarships',
    visa: 'Tier 4 Student Visa - 2-year post-study work',
    cities: ['London', 'Manchester', 'Edinburgh', 'Birmingham', 'Bristol'],
    intakes: ['September (Main)', 'January', 'May'],
    coordinates: { x: 48, y: 28 }
  },
  {
    name: 'United States',
    code: 'USA',
    flag: '🇺🇸',
    universities: ['Harvard', 'MIT', 'Stanford', 'Yale', 'Princeton'],
    courses: ['Computer Science', 'Business', 'Engineering', 'Medicine', 'Arts'],
    tuitionFees: '$25,000 - $60,000/year',
    scholarships: 'Fulbright, University Merit Scholarships',
    visa: 'F-1 Student Visa - OPT work authorization',
    cities: ['New York', 'Boston', 'Los Angeles', 'San Francisco', 'Chicago'],
    intakes: ['Fall (August)', 'Spring (January)', 'Summer (May)'],
    coordinates: { x: 22, y: 35 }
  },
  {
    name: 'Canada',
    code: 'Canada',
    flag: '🇨🇦',
    universities: ['University of Toronto', 'McGill', 'UBC', 'Waterloo', 'Alberta'],
    courses: ['Engineering', 'IT', 'Healthcare', 'Business', 'Environmental Sciences'],
    tuitionFees: 'CAD 15,000 - 35,000/year',
    scholarships: 'Vanier CGS, Ontario Trillium, University Awards',
    visa: 'Study Permit - 3-year PGWP',
    cities: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa', 'Calgary'],
    intakes: ['September (Main)', 'January', 'May'],
    coordinates: { x: 20, y: 25 }
  },
  {
    name: 'Germany',
    code: 'Germany',
    flag: '🇩🇪',
    universities: ['TU Munich', 'LMU Munich', 'Heidelberg', 'RWTH Aachen', 'Humboldt'],
    courses: ['Engineering', 'Automotive', 'Sciences', 'Medicine', 'Business'],
    tuitionFees: '€0 - 1,500/semester (Public)',
    scholarships: 'DAAD, Deutschlandstipendium, Erasmus+',
    visa: 'National Visa - 18-month job seeker visa',
    cities: ['Munich', 'Berlin', 'Frankfurt', 'Hamburg', 'Cologne'],
    intakes: ['October (Winter)', 'April (Summer)'],
    coordinates: { x: 50, y: 30 }
  },
  {
    name: 'Slovakia',
    code: 'Slovakia',
    flag: '🇸🇰',
    universities: ['Comenius University', 'Slovak University of Technology', 'Pavol Jozef Šafárik'],
    courses: ['Medicine', 'Engineering', 'IT', 'Business', 'Sciences'],
    tuitionFees: '€3,000 - 10,000/year',
    scholarships: 'Government Scholarships, University Grants',
    visa: 'National Visa D - Residence Permit',
    cities: ['Bratislava', 'Košice', 'Žilina', 'Banská Bystrica'],
    intakes: ['September', 'February'],
    coordinates: { x: 52, y: 32 }
  },
  {
    name: 'Russia',
    code: 'Russia',
    flag: '🇷🇺',
    universities: ['Moscow State', 'Saint Petersburg State', 'Novosibirsk State', 'ITMO'],
    courses: ['Medicine', 'Engineering', 'Sciences', 'Arts', 'Languages'],
    tuitionFees: '$2,000 - 8,000/year',
    scholarships: 'Russian Government Scholarships, University Grants',
    visa: 'Student Visa - Invitation required',
    cities: ['Moscow', 'Saint Petersburg', 'Novosibirsk', 'Kazan'],
    intakes: ['September', 'February'],
    coordinates: { x: 68, y: 25 }
  },
  {
    name: 'Georgia',
    code: 'Georgia',
    flag: '🇬🇪',
    universities: ['Tbilisi State University', 'Ilia State University', 'Caucasus University'],
    courses: ['Medicine', 'Business', 'IT', 'Tourism', 'Engineering'],
    tuitionFees: '$3,000 - 8,000/year',
    scholarships: 'Government Programs, University Scholarships',
    visa: 'Study Visa - Easy process',
    cities: ['Tbilisi', 'Batumi', 'Kutaisi'],
    intakes: ['September', 'February'],
    coordinates: { x: 58, y: 36 }
  },
  {
    name: 'Kyrgyzstan',
    code: 'Kyrgyzstan',
    flag: '🇰🇬',
    universities: ['KSMU', 'KRSU', 'Osh State University', 'International Medical University'],
    courses: ['Medicine (MBBS)', 'Engineering', 'Business', 'IT'],
    tuitionFees: '$2,500 - 5,000/year',
    scholarships: 'Government Scholarships, University Aid',
    visa: 'Student Visa - Simple process',
    cities: ['Bishkek', 'Osh', 'Jalal-Abad'],
    intakes: ['September', 'March'],
    coordinates: { x: 66, y: 38 }
  },
  {
    name: 'France',
    code: 'France',
    flag: '🇫🇷',
    universities: ['Sorbonne', 'École Polytechnique', 'HEC Paris', 'Sciences Po', 'ENS'],
    courses: ['Business', 'Arts', 'Engineering', 'Fashion', 'Culinary'],
    tuitionFees: '€200 - 15,000/year',
    scholarships: 'Eiffel, Campus France, Erasmus+',
    visa: 'Long-stay Student Visa - Work rights',
    cities: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice'],
    intakes: ['September', 'January'],
    coordinates: { x: 47, y: 32 }
  },
  {
    name: 'Ireland',
    code: 'Ireland',
    flag: '🇮🇪',
    universities: ['Trinity College Dublin', 'UCD', 'NUI Galway', 'University of Limerick'],
    courses: ['Technology', 'Business', 'Pharma', 'Engineering', 'Arts'],
    tuitionFees: '€10,000 - 25,000/year',
    scholarships: 'Government of Ireland, University Scholarships',
    visa: 'Study Visa - 2-year stay-back',
    cities: ['Dublin', 'Cork', 'Galway', 'Limerick'],
    intakes: ['September', 'January'],
    coordinates: { x: 44, y: 28 }
  },
  {
    name: 'Cyprus',
    code: 'Cyprus',
    flag: '🇨🇾',
    universities: ['University of Cyprus', 'Cyprus University of Technology', 'European University'],
    courses: ['Business', 'Hospitality', 'IT', 'Engineering', 'Marine'],
    tuitionFees: '€3,000 - 12,000/year',
    scholarships: 'Merit-based, Need-based Aid',
    visa: 'Student Visa - EU benefits',
    cities: ['Nicosia', 'Limassol', 'Larnaca', 'Paphos'],
    intakes: ['September', 'February'],
    coordinates: { x: 54, y: 40 }
  },
]

// India coordinates for flight path
const indiaCoords = { x: 64, y: 42 }

export default function StudyDestinations() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(countries[0])
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="destinations" ref={ref} className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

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
            Explore Destinations
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6 leading-tight">
            Your Gateway to{' '}
            <span className="bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] bg-clip-text text-transparent">
              World-Class Education
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Click on any country to explore universities, courses, and opportunities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* World Map - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 relative"
          >
            <div className="relative bg-white rounded-3xl p-4 sm:p-8 shadow-premium-lg border border-gray-100">
              {/* Interactive World Map */}
              <svg viewBox="0 0 100 60" className="w-full h-auto">
                <defs>
                  <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f1f5f9" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Simplified World Map Background */}
                <g fill="url(#mapGradient)" opacity="0.5">
                  {/* North America */}
                  <path d="M10,20 Q15,15 25,18 Q30,20 28,28 Q22,32 18,30 Q12,28 10,20" />
                  {/* Europe */}
                  <path d="M42,22 Q48,18 55,22 Q58,26 54,30 Q48,32 44,28 Q40,26 42,22" />
                  {/* Asia */}
                  <path d="M55,25 Q70,20 85,28 Q88,35 80,42 Q65,48 55,40 Q50,35 55,25" />
                  {/* Africa */}
                  <path d="M45,35 Q52,32 55,38 Q56,48 50,52 Q44,50 42,42 Q42,38 45,35" />
                  {/* Australia */}
                  <path d="M78,48 Q85,46 88,50 Q87,55 82,56 Q76,54 78,48" />
                </g>

                {/* Connection Lines - Grid */}
                <g stroke="#0B3B7A" strokeWidth="0.1" opacity="0.1">
                  {[...Array(7)].map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
                  ))}
                  {[...Array(11)].map((_, i) => (
                    <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="60" />
                  ))}
                </g>

                {/* India Marker */}
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <circle cx={indiaCoords.x} cy={indiaCoords.y} r="2" fill="#FF9933" stroke="#138808" strokeWidth="0.5" />
                  <text x={indiaCoords.x} y={indiaCoords.y + 5} fontSize="2.5" fill="#0B3B7A" textAnchor="middle" fontWeight="bold">INDIA</text>
                </motion.g>

                {/* Flight Path Animation */}
                <motion.path
                  d={`M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 10} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}`}
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="0.3"
                  strokeDasharray="2,1"
                  className="flight-path"
                  key={selectedCountry.code}
                />

                {/* Airplane on path */}
                <motion.g
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <motion.path
                    d="M0,-1 L2,0 L0,1 L0.5,0 Z"
                    fill="#1D4ED8"
                    style={{
                      offsetPath: `path("M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 10} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}")`,
                      offsetRotate: "auto"
                    }}
                  />
                </motion.g>

                {/* Country Markers */}
                {countries.map((country, index) => (
                  <motion.g
                    key={country.code}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="cursor-pointer"
                    onClick={() => setSelectedCountry(country)}
                  >
                    <motion.circle
                      cx={country.coordinates.x}
                      cy={country.coordinates.y}
                      r={selectedCountry.code === country.code ? 2.5 : 1.8}
                      fill={selectedCountry.code === country.code ? '#1D4ED8' : '#0B3B7A'}
                      filter={selectedCountry.code === country.code ? 'url(#glow)' : undefined}
                      whileHover={{ scale: 1.5 }}
                      transition={{ duration: 0.2 }}
                    />
                    {selectedCountry.code === country.code && (
                      <motion.circle
                        cx={country.coordinates.x}
                        cy={country.coordinates.y}
                        r="4"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="0.3"
                        initial={{ scale: 0.5, opacity: 1 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                    <text
                      x={country.coordinates.x}
                      y={country.coordinates.y - 3}
                      fontSize="2"
                      fill="#0B3B7A"
                      textAnchor="middle"
                      fontWeight={selectedCountry.code === country.code ? 'bold' : 'normal'}
                      opacity={selectedCountry.code === country.code ? 1 : 0.7}
                    >
                      {country.code}
                    </text>
                  </motion.g>
                ))}
              </svg>

              {/* Country Quick Select - Mobile */}
              <div className="lg:hidden mt-6 flex flex-wrap gap-2 justify-center">
                {countries.map((country) => (
                  <motion.button
                    key={country.code}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCountry(country)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      selectedCountry.code === country.code
                        ? 'bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span className="mr-1">{country.flag}</span>
                    {country.code}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Country Information - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCountry.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-3xl p-6 sm:p-8 shadow-premium-lg border border-gray-100/50"
              >
                {/* Country Header */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                  <span className="text-5xl">{selectedCountry.flag}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B3B7A]">{selectedCountry.name}</h3>
                    <p className="text-gray-500">Study Destination</p>
                  </div>
                </div>

                {/* Info Sections */}
                <div className="space-y-5">
                  {/* Top Universities */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      </svg>
                      Top Universities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCountry.universities.slice(0, 3).map((uni) => (
                        <span key={uni} className="px-3 py-1 bg-[#0B3B7A]/5 rounded-full text-xs text-[#0B3B7A]">
                          {uni}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Popular Courses */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      Popular Courses
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCountry.courses.slice(0, 4).map((course) => (
                        <span key={course} className="px-3 py-1 bg-[#1D4ED8]/5 rounded-full text-xs text-[#1D4ED8]">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tuition & Scholarships */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-4 bg-gradient-to-r from-[#0B3B7A]/5 to-transparent rounded-xl">
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Tuition Fees</h4>
                      <p className="text-sm font-semibold text-[#0B3B7A]">{selectedCountry.tuitionFees}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-[#1D4ED8]/5 to-transparent rounded-xl">
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Scholarships</h4>
                      <p className="text-sm font-semibold text-[#1D4ED8]">{selectedCountry.scholarships}</p>
                    </div>
                  </div>

                  {/* Visa Info */}
                  <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                    <h4 className="text-xs font-medium text-green-700 mb-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      Visa Information
                    </h4>
                    <p className="text-sm text-green-800">{selectedCountry.visa}</p>
                  </div>

                  {/* Cities & Intakes */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 mb-2">Popular Cities</h4>
                      <div className="space-y-1">
                        {selectedCountry.cities.slice(0, 3).map((city) => (
                          <div key={city} className="text-sm text-[#0B3B7A] flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-[#0B3B7A]" />
                            {city}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 mb-2">Intakes</h4>
                      <div className="space-y-1">
                        {selectedCountry.intakes.map((intake) => (
                          <div key={intake} className="text-sm text-[#1D4ED8] flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-[#1D4ED8]" />
                            {intake}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Explore {selectedCountry.name}
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
