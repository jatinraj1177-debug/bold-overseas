"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface CountryData {
  name: string
  code: string
  flag: string
  image: string
  overview: string
  universities: string[]
  courses: string[]
  scholarships: string[]
  workRights: string
  intakes: string[]
  careerOpportunities: string[]
  coordinates: { x: number; y: number }
}

const countries: CountryData[] = [
  {
    name: "United States",
    code: "USA",
    flag: "/flags/usa.svg",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&h=500&fit=crop",
    overview: "Home to world-renowned universities and cutting-edge research facilities. The USA offers diverse academic programs, vibrant campus life, and unparalleled career opportunities across all industries.",
    universities: ["Harvard University", "MIT", "Stanford University", "Yale University", "Columbia University"],
    courses: ["Computer Science", "Business Administration", "Engineering", "Medicine", "Data Science"],
    scholarships: ["Fulbright Program", "Hubert Humphrey Fellowship", "University Merit Awards", "Athletic Scholarships"],
    workRights: "OPT allows 12-36 months of work after graduation. CPT available during studies.",
    intakes: ["Fall (August)", "Spring (January)", "Summer (May)"],
    careerOpportunities: ["Silicon Valley Tech Jobs", "Wall Street Finance", "Healthcare", "Research & Academia"],
    coordinates: { x: 22, y: 35 },
  },
  {
    name: "United Kingdom",
    code: "UK",
    flag: "/flags/uk.svg",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=500&fit=crop",
    overview: "Rich academic heritage with prestigious institutions dating back centuries. The UK offers globally recognized degrees, diverse cultural experiences, and strong industry connections.",
    universities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL", "LSE"],
    courses: ["Business & Management", "Law", "Medicine", "Engineering", "Arts & Humanities"],
    scholarships: ["Chevening Scholarships", "Commonwealth Scholarships", "GREAT Scholarships", "Rhodes Scholarships"],
    workRights: "Graduate Route visa allows 2-3 years post-study work rights.",
    intakes: ["September (Main)", "January", "May"],
    careerOpportunities: ["Finance & Banking", "Healthcare NHS", "Tech Industry", "Creative Industries"],
    coordinates: { x: 48, y: 28 },
  },
  {
    name: "Canada",
    code: "Canada",
    flag: "/flags/canada.svg",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&h=500&fit=crop",
    overview: "Known for its welcoming immigration policies and high quality of life. Canada offers excellent education, multicultural environment, and clear pathways to permanent residency.",
    universities: ["University of Toronto", "McGill University", "UBC", "University of Waterloo", "University of Alberta"],
    courses: ["Engineering", "Information Technology", "Healthcare", "Business", "Environmental Sciences"],
    scholarships: ["Vanier Canada Graduate Scholarships", "Ontario Trillium Scholarship", "University Awards"],
    workRights: "PGWP offers up to 3 years of work permit. Easy PR pathways through Express Entry.",
    intakes: ["September (Main)", "January", "May"],
    careerOpportunities: ["Tech Sector", "Healthcare", "Natural Resources", "Finance"],
    coordinates: { x: 20, y: 25 },
  },
  {
    name: "Australia",
    code: "Australia",
    flag: "/flags/australia.svg",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&h=500&fit=crop",
    overview: "World-class education in a stunning natural environment. Australia offers innovative teaching methods, strong research focus, and excellent post-study work opportunities.",
    universities: ["University of Melbourne", "University of Sydney", "UNSW", "ANU", "University of Queensland"],
    courses: ["Engineering", "Healthcare", "Business", "IT & Computing", "Environmental Science"],
    scholarships: ["Australia Awards", "Destination Australia", "Research Training Program", "University Scholarships"],
    workRights: "Post-study work visa for 2-4 years depending on qualification level.",
    intakes: ["February (Main)", "July"],
    careerOpportunities: ["Mining & Resources", "Healthcare", "Technology", "Finance & Banking"],
    coordinates: { x: 82, y: 55 },
  },
  {
    name: "Ireland",
    code: "Ireland",
    flag: "/flags/ireland.svg",
    image: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=500&fit=crop",
    overview: "English-speaking European destination with a thriving tech sector. Ireland offers quality education, friendly culture, and access to global companies headquarters.",
    universities: ["Trinity College Dublin", "University College Dublin", "NUI Galway", "University of Limerick"],
    courses: ["Technology", "Business", "Pharmaceutical Sciences", "Engineering", "Arts"],
    scholarships: ["Government of Ireland Scholarships", "University Scholarships", "Industry Partnerships"],
    workRights: "Stay Back option allows 2 years post-study work for Masters graduates.",
    intakes: ["September", "January"],
    careerOpportunities: ["Tech Giants HQs", "Pharmaceutical Industry", "Financial Services", "Research"],
    coordinates: { x: 44, y: 28 },
  },
  {
    name: "France",
    code: "France",
    flag: "/flags/france.svg",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=500&fit=crop",
    overview: "Rich cultural heritage meets modern innovation. France offers affordable education, world-famous cuisine, and a strategic location in the heart of Europe.",
    universities: ["Sorbonne University", "Ecole Polytechnique", "HEC Paris", "Sciences Po", "ENS Paris"],
    courses: ["Business", "Fashion & Design", "Engineering", "Culinary Arts", "Arts & Culture"],
    scholarships: ["Eiffel Excellence Scholarship", "Campus France Grants", "Erasmus+", "Regional Scholarships"],
    workRights: "APS visa allows job search after graduation. Work permit for qualified employment.",
    intakes: ["September", "January"],
    careerOpportunities: ["Luxury Brands", "Aerospace", "Fashion Industry", "Tourism & Hospitality"],
    coordinates: { x: 47, y: 32 },
  },
  {
    name: "Cyprus",
    code: "Cyprus",
    flag: "/flags/cyprus.svg",
    image: "https://images.unsplash.com/photo-1580137189181-bf6ac171edee?w=800&h=500&fit=crop",
    overview: "Mediterranean island with growing education sector. Cyprus offers affordable living, beautiful weather, and a gateway to European and Middle Eastern markets.",
    universities: ["University of Cyprus", "Cyprus University of Technology", "European University Cyprus", "Frederick University"],
    courses: ["Business", "Hospitality Management", "IT", "Engineering", "Marine Sciences"],
    scholarships: ["Merit-based Scholarships", "Need-based Financial Aid", "Sports Scholarships"],
    workRights: "Part-time work during studies. Post-study work opportunities available.",
    intakes: ["September", "February"],
    careerOpportunities: ["Tourism & Hospitality", "Shipping Industry", "Financial Services", "Technology"],
    coordinates: { x: 54, y: 40 },
  },
  {
    name: "Germany",
    code: "Germany",
    flag: "/flags/germany.svg",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=500&fit=crop",
    overview: "Engineering powerhouse with tuition-free public universities. Germany offers world-class technical education, strong industry connections, and excellent job prospects.",
    universities: ["TU Munich", "LMU Munich", "Heidelberg University", "RWTH Aachen", "Humboldt University"],
    courses: ["Engineering", "Automotive", "Sciences", "Medicine", "Business"],
    scholarships: ["DAAD Scholarships", "Deutschlandstipendium", "Erasmus+", "Heinrich Boll Foundation"],
    workRights: "18-month job seeker visa. Blue Card for skilled workers.",
    intakes: ["October (Winter)", "April (Summer)"],
    careerOpportunities: ["Automotive Industry", "Engineering", "IT & Software", "Research"],
    coordinates: { x: 50, y: 30 },
  },
  {
    name: "Slovakia",
    code: "Slovakia",
    flag: "/flags/slovakia.svg",
    image: "https://images.unsplash.com/photo-1565711561500-49678a10a63f?w=800&h=500&fit=crop",
    overview: "Central European gem with affordable education. Slovakia offers EU-recognized degrees, rich history, and a strategic location in the heart of Europe.",
    universities: ["Comenius University", "Slovak University of Technology", "Pavol Jozef Safarik University"],
    courses: ["Medicine", "Engineering", "IT", "Business", "Sciences"],
    scholarships: ["Government Scholarships", "University Grants", "EU Funding Programs"],
    workRights: "Work rights during studies. Residence permit for employment after graduation.",
    intakes: ["September", "February"],
    careerOpportunities: ["Automotive Sector", "IT Industry", "Healthcare", "Manufacturing"],
    coordinates: { x: 52, y: 32 },
  },
  {
    name: "Russia",
    code: "Russia",
    flag: "/flags/russia.svg",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&h=500&fit=crop",
    overview: "Vast country with strong traditions in science and arts. Russia offers affordable education, rich cultural experiences, and unique academic programs.",
    universities: ["Moscow State University", "Saint Petersburg State University", "Novosibirsk State University", "ITMO University"],
    courses: ["Medicine", "Engineering", "Sciences", "Arts", "Languages"],
    scholarships: ["Russian Government Scholarships", "University Grants", "Bilateral Agreements"],
    workRights: "Work permit available. Opportunities in various sectors.",
    intakes: ["September", "February"],
    careerOpportunities: ["Energy Sector", "Technology", "Research", "Arts & Culture"],
    coordinates: { x: 68, y: 25 },
  },
  {
    name: "Georgia",
    code: "Georgia",
    flag: "/flags/georgia.svg",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&h=500&fit=crop",
    overview: "Emerging study destination with affordable medical programs. Georgia offers visa-free entry for many countries, low cost of living, and English-taught programs.",
    universities: ["Tbilisi State University", "Ilia State University", "Caucasus University", "Georgian Technical University"],
    courses: ["Medicine (MBBS)", "Business", "IT", "Tourism", "Engineering"],
    scholarships: ["Government Programs", "University Scholarships", "Partner Institution Grants"],
    workRights: "Easy visa process. Work opportunities available after graduation.",
    intakes: ["September", "February"],
    careerOpportunities: ["Healthcare", "Tourism", "IT Sector", "International Business"],
    coordinates: { x: 58, y: 36 },
  },
  {
    name: "Kyrgyzstan",
    code: "Kyrgyzstan",
    flag: "/flags/kyrgyzstan.svg",
    image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=800&h=500&fit=crop",
    overview: "Affordable MBBS destination with WHO and MCI recognized programs. Kyrgyzstan offers quality medical education at a fraction of the cost of other countries.",
    universities: ["KSMU", "KRSU", "Osh State University", "International Medical University"],
    courses: ["Medicine (MBBS)", "Engineering", "Business", "IT"],
    scholarships: ["Government Scholarships", "University Financial Aid", "Merit-based Grants"],
    workRights: "Simple visa process. Clinical training opportunities.",
    intakes: ["September", "March"],
    careerOpportunities: ["Healthcare Globally", "Medical Research", "Hospital Management"],
    coordinates: { x: 66, y: 38 },
  },
]

// India coordinates for flight path
const indiaCoords = { x: 64, y: 42 }

export default function StudyDestinations() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(countries[0])
  const [isAnimating, setIsAnimating] = useState(false)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleCountrySelect = (country: CountryData) => {
    if (country.code !== selectedCountry.code) {
      setIsAnimating(true)
      setSelectedCountry(country)
      setTimeout(() => setIsAnimating(false), 1500)
    }
  }

  return (
    <section id="destinations" ref={ref} className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
            backgroundSize: "30px 30px",
          }}
        />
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
            Interactive Study Destinations
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6 leading-tight">
            Your Gateway to{" "}
            <span className="bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] bg-clip-text text-transparent">
              World-Class Education
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Click on any country to explore universities, courses, scholarships, and career opportunities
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
            <div className="relative bg-white rounded-3xl p-4 sm:p-8 shadow-xl border border-gray-100">
              {/* Interactive World Map */}
              <svg viewBox="0 0 100 60" className="w-full h-auto">
                <defs>
                  <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f8fafc" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <linearGradient id="flightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B3B7A" stopOpacity="0" />
                    <stop offset="50%" stopColor="#1D4ED8" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="0.5" stdDeviation="0.5" floodColor="#0B3B7A" floodOpacity="0.3" />
                  </filter>
                </defs>

                {/* Simplified World Map Background */}
                <g fill="url(#mapGradient)" opacity="0.6">
                  {/* North America */}
                  <path d="M8,18 Q12,12 22,15 Q32,18 30,28 Q25,35 20,32 Q12,30 8,25 Q6,22 8,18" />
                  {/* South America */}
                  <path d="M22,38 Q28,35 30,42 Q32,50 26,55 Q20,56 18,50 Q16,44 22,38" />
                  {/* Europe */}
                  <path d="M42,20 Q48,16 56,20 Q60,25 56,32 Q50,35 44,30 Q40,26 42,20" />
                  {/* Africa */}
                  <path d="M45,35 Q52,32 58,38 Q62,48 54,55 Q46,56 42,48 Q40,42 45,35" />
                  {/* Asia */}
                  <path d="M56,18 Q72,14 88,24 Q92,35 85,45 Q72,52 60,45 Q52,38 56,28 Q54,22 56,18" />
                  {/* Australia */}
                  <path d="M76,48 Q84,46 90,52 Q92,58 86,60 Q78,58 76,52 Q74,50 76,48" />
                </g>

                {/* Grid Lines */}
                <g stroke="#0B3B7A" strokeWidth="0.08" opacity="0.15">
                  {[...Array(7)].map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
                  ))}
                  {[...Array(11)].map((_, i) => (
                    <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="60" />
                  ))}
                </g>

                {/* India Marker */}
                <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}>
                  <circle cx={indiaCoords.x} cy={indiaCoords.y} r="2.5" fill="#FF9933" stroke="#138808" strokeWidth="0.8" filter="url(#shadow)" />
                  <circle cx={indiaCoords.x} cy={indiaCoords.y} r="1" fill="#FFFFFF" />
                  <text x={indiaCoords.x} y={indiaCoords.y + 5.5} fontSize="2.5" fill="#0B3B7A" textAnchor="middle" fontWeight="bold">
                    INDIA
                  </text>
                </motion.g>

                {/* Flight Path Animation */}
                <AnimatePresence>
                  {isAnimating && (
                    <>
                      <motion.path
                        key={`path-${selectedCountry.code}`}
                        d={`M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 15} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}`}
                        fill="none"
                        stroke="url(#flightGradient)"
                        strokeWidth="0.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                      <motion.circle
                        key={`plane-${selectedCountry.code}`}
                        r="1.2"
                        fill="#1D4ED8"
                        filter="url(#glow)"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          offsetDistance: ["0%", "100%"],
                        }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        style={{
                          offsetPath: `path("M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 15} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}")`,
                        }}
                      />
                    </>
                  )}
                </AnimatePresence>

                {/* Dashed connection line (always visible) */}
                <path
                  d={`M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 15} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}`}
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="0.2"
                  strokeDasharray="1,1"
                  opacity="0.3"
                />

                {/* Country Markers */}
                {countries.map((country, index) => (
                  <motion.g
                    key={country.code}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="cursor-pointer"
                    onClick={() => handleCountrySelect(country)}
                  >
                    {/* Pulse ring for selected */}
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
                    <motion.circle
                      cx={country.coordinates.x}
                      cy={country.coordinates.y}
                      r={selectedCountry.code === country.code ? 2.8 : 2}
                      fill={selectedCountry.code === country.code ? "#1D4ED8" : "#0B3B7A"}
                      filter={selectedCountry.code === country.code ? "url(#glow)" : undefined}
                      whileHover={{ scale: 1.4 }}
                      transition={{ duration: 0.2 }}
                    />
                    <text
                      x={country.coordinates.x}
                      y={country.coordinates.y - 4}
                      fontSize="2"
                      fill="#0B3B7A"
                      textAnchor="middle"
                      fontWeight={selectedCountry.code === country.code ? "bold" : "normal"}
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
                    onClick={() => handleCountrySelect(country)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      selectedCountry.code === country.code
                        ? "bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {country.name}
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
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
              >
                {/* Country Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={selectedCountry.image}
                    alt={selectedCountry.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B7A]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white">{selectedCountry.name}</h3>
                    <p className="text-white/80 text-sm">Study Destination</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5 max-h-[600px] overflow-y-auto">
                  {/* Overview */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Overview
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedCountry.overview}</p>
                  </div>

                  {/* Top Universities */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" />
                      </svg>
                      Top Universities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCountry.universities.slice(0, 4).map((uni) => (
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
                      {selectedCountry.courses.map((course) => (
                        <span key={course} className="px-3 py-1 bg-[#1D4ED8]/5 rounded-full text-xs text-[#1D4ED8]">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Scholarships */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Scholarship Opportunities
                    </h4>
                    <div className="space-y-1">
                      {selectedCountry.scholarships.slice(0, 3).map((scholarship) => (
                        <div key={scholarship} className="flex items-center gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {scholarship}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Work Rights */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                    <h4 className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Work Rights
                    </h4>
                    <p className="text-sm text-green-700">{selectedCountry.workRights}</p>
                  </div>

                  {/* Intakes */}
                  <div className="flex flex-wrap gap-3">
                    <div className="flex-1 min-w-[140px] p-3 bg-gray-50 rounded-xl">
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Intakes</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedCountry.intakes.map((intake) => (
                          <span key={intake} className="text-xs text-[#0B3B7A] font-medium">
                            {intake}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Career Opportunities */}
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      Career Opportunities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCountry.careerOpportunities.map((career) => (
                        <span key={career} className="px-3 py-1 bg-[#0B3B7A]/5 rounded-full text-xs text-[#0B3B7A]">
                          {career}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-gray-100">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl transition-shadow"
                    >
                      Explore {selectedCountry.name} Programs
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
