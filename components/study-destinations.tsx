"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"
import Image from "next/image"

interface UniversityData {
  name: string
  location: string
  overview: string
  programs: string[]
  reputation: string
}

interface CountryData {
  name: string
  code: string
  flag: string
  image: string
  overview: string
  universities: UniversityData[]
  courses: string[]
  scholarships: string[]
  workRights: string
  intakes: string[]
  careerOpportunities: string[]
  visaSupport: string
  coordinates: { x: number; y: number }
}

const countries: CountryData[] = [
  {
    name: "United States",
    code: "USA",
    flag: "https://flagcdn.com/w80/us.png",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&h=500&fit=crop",
    overview: "Home to world-renowned universities and cutting-edge research facilities. The USA offers diverse academic programs, vibrant campus life, and unparalleled career opportunities across all industries.",
    universities: [
      { name: "Harvard University", location: "Cambridge, MA", overview: "Ivy League research university founded in 1636, oldest in the US", programs: ["Business", "Law", "Medicine", "Arts & Sciences"], reputation: "Consistently ranked among the top universities globally" },
      { name: "MIT", location: "Cambridge, MA", overview: "Leading institution in science, engineering, and technology", programs: ["Engineering", "Computer Science", "Physics", "Economics"], reputation: "World leader in STEM education and research" },
      { name: "Stanford University", location: "Stanford, CA", overview: "Silicon Valley powerhouse known for innovation and entrepreneurship", programs: ["Computer Science", "Business", "Engineering", "Medicine"], reputation: "Birthplace of countless tech giants and startups" },
      { name: "Yale University", location: "New Haven, CT", overview: "Ivy League institution renowned for liberal arts and law", programs: ["Law", "Drama", "Arts & Sciences", "Medicine"], reputation: "Premier destination for humanities and social sciences" },
    ],
    courses: ["Computer Science", "Business Administration", "Engineering", "Medicine", "Data Science"],
    scholarships: ["Fulbright Program", "Hubert Humphrey Fellowship", "University Merit Awards", "Athletic Scholarships"],
    workRights: "OPT allows 12-36 months of work after graduation. CPT available during studies.",
    intakes: ["Fall (August)", "Spring (January)", "Summer (May)"],
    careerOpportunities: ["Silicon Valley Tech Jobs", "Wall Street Finance", "Healthcare", "Research & Academia"],
    visaSupport: "F-1 Student Visa assistance, I-20 document preparation, SEVIS fee guidance, and visa interview preparation with 98% approval rate.",
    coordinates: { x: 22, y: 35 },
  },
  {
    name: "United Kingdom",
    code: "UK",
    flag: "https://flagcdn.com/w80/gb.png",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=500&fit=crop",
    overview: "Rich academic heritage with prestigious institutions dating back centuries. The UK offers globally recognized degrees, diverse cultural experiences, and strong industry connections.",
    universities: [
      { name: "University of Oxford", location: "Oxford, England", overview: "Oldest English-speaking university in the world, founded in 1096", programs: ["Philosophy", "Economics", "Medicine", "Law"], reputation: "Consistently ranked among top 5 universities worldwide" },
      { name: "University of Cambridge", location: "Cambridge, England", overview: "World-leading research institution with 800+ years of history", programs: ["Natural Sciences", "Engineering", "Mathematics", "Arts"], reputation: "Produced over 100 Nobel laureates" },
      { name: "Imperial College London", location: "London, England", overview: "Specialized in science, engineering, medicine, and business", programs: ["Engineering", "Medicine", "Sciences", "Business"], reputation: "Top global institution for STEM subjects" },
      { name: "UCL", location: "London, England", overview: "London&apos;s leading multidisciplinary university", programs: ["Architecture", "Medicine", "Law", "Engineering"], reputation: "Most diverse student body in the UK" },
    ],
    courses: ["Business & Management", "Law", "Medicine", "Engineering", "Arts & Humanities"],
    scholarships: ["Chevening Scholarships", "Commonwealth Scholarships", "GREAT Scholarships", "Rhodes Scholarships"],
    workRights: "Graduate Route visa allows 2-3 years post-study work rights.",
    intakes: ["September (Main)", "January", "May"],
    careerOpportunities: ["Finance & Banking", "Healthcare NHS", "Tech Industry", "Creative Industries"],
    visaSupport: "Student Visa (Tier 4) application support, CAS letter assistance, financial documentation guidance, and NHS surcharge handling.",
    coordinates: { x: 48, y: 28 },
  },
  {
    name: "Canada",
    code: "Canada",
    flag: "https://flagcdn.com/w80/ca.png",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&h=500&fit=crop",
    overview: "Known for its welcoming immigration policies and high quality of life. Canada offers excellent education, multicultural environment, and clear pathways to permanent residency.",
    universities: [
      { name: "University of Toronto", location: "Toronto, ON", overview: "Canada&apos;s largest university and top research institution", programs: ["Engineering", "Medicine", "Business", "Arts & Sciences"], reputation: "Ranked among top 20 universities globally" },
      { name: "McGill University", location: "Montreal, QC", overview: "Historic English-language university in French-speaking Quebec", programs: ["Medicine", "Law", "Engineering", "Sciences"], reputation: "Canada&apos;s most international university" },
      { name: "UBC", location: "Vancouver, BC", overview: "Research-intensive university with stunning Pacific campus", programs: ["Forestry", "Environmental Science", "Business", "Engineering"], reputation: "Leader in sustainability research" },
      { name: "University of Waterloo", location: "Waterloo, ON", overview: "Known for co-op programs and tech innovation", programs: ["Computer Science", "Engineering", "Mathematics", "Business"], reputation: "Top destination for tech talent" },
    ],
    courses: ["Engineering", "Information Technology", "Healthcare", "Business", "Environmental Sciences"],
    scholarships: ["Vanier Canada Graduate Scholarships", "Ontario Trillium Scholarship", "University Awards"],
    workRights: "PGWP offers up to 3 years of work permit. Easy PR pathways through Express Entry.",
    intakes: ["September (Main)", "January", "May"],
    careerOpportunities: ["Tech Sector", "Healthcare", "Natural Resources", "Finance"],
    visaSupport: "Study Permit application guidance, Provincial Attestation Letter (PAL) assistance, biometrics scheduling, and Express Entry consultation.",
    coordinates: { x: 20, y: 25 },
  },
  {
    name: "Australia",
    code: "Australia",
    flag: "https://flagcdn.com/w80/au.png",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&h=500&fit=crop",
    overview: "World-class education in a stunning natural environment. Australia offers innovative teaching methods, strong research focus, and excellent post-study work opportunities.",
    universities: [
      { name: "University of Melbourne", location: "Melbourne, VIC", overview: "Australia&apos;s leading university for research and teaching", programs: ["Medicine", "Law", "Arts", "Engineering"], reputation: "Consistently ranked top in Australia" },
      { name: "University of Sydney", location: "Sydney, NSW", overview: "Australia&apos;s first university with heritage campus", programs: ["Business", "Health Sciences", "Law", "Arts"], reputation: "Strong industry partnerships and graduate outcomes" },
      { name: "UNSW", location: "Sydney, NSW", overview: "Innovative research university with industry focus", programs: ["Engineering", "Business", "Medicine", "Design"], reputation: "Top employer partnerships in Asia-Pacific" },
      { name: "ANU", location: "Canberra, ACT", overview: "National research university near Parliament", programs: ["Public Policy", "Sciences", "Asian Studies", "Law"], reputation: "Leading policy and government research" },
    ],
    courses: ["Engineering", "Healthcare", "Business", "IT & Computing", "Environmental Science"],
    scholarships: ["Australia Awards", "Destination Australia", "Research Training Program", "University Scholarships"],
    workRights: "Post-study work visa for 2-4 years depending on qualification level.",
    intakes: ["February (Main)", "July"],
    careerOpportunities: ["Mining & Resources", "Healthcare", "Technology", "Finance & Banking"],
    visaSupport: "Subclass 500 Student Visa support, GTE statement preparation, health insurance (OSHC) guidance, and CoE processing.",
    coordinates: { x: 82, y: 55 },
  },
  {
    name: "Ireland",
    code: "Ireland",
    flag: "https://flagcdn.com/w80/ie.png",
    image: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=500&fit=crop",
    overview: "English-speaking European destination with a thriving tech sector. Ireland offers quality education, friendly culture, and access to global companies headquarters.",
    universities: [
      { name: "Trinity College Dublin", location: "Dublin", overview: "Ireland&apos;s oldest and most prestigious university", programs: ["Computer Science", "Business", "Law", "Medicine"], reputation: "World-renowned research and heritage" },
      { name: "UCD", location: "Dublin", overview: "Ireland&apos;s largest university by student numbers", programs: ["Business", "Engineering", "Agriculture", "Veterinary"], reputation: "Strong industry connections" },
      { name: "NUI Galway", location: "Galway", overview: "Research university on Ireland&apos;s west coast", programs: ["Medicine", "Engineering", "Arts", "Sciences"], reputation: "Leader in marine and biomedical research" },
      { name: "University of Limerick", location: "Limerick", overview: "Modern campus with strong co-op programs", programs: ["Engineering", "Business", "Education", "Health Sciences"], reputation: "Best graduate employment rate in Ireland" },
    ],
    courses: ["Technology", "Business", "Pharmaceutical Sciences", "Engineering", "Arts"],
    scholarships: ["Government of Ireland Scholarships", "University Scholarships", "Industry Partnerships"],
    workRights: "Stay Back option allows 2 years post-study work for Masters graduates.",
    intakes: ["September", "January"],
    careerOpportunities: ["Tech Giants HQs", "Pharmaceutical Industry", "Financial Services", "Research"],
    visaSupport: "Stamp 2 Student Visa assistance, IRP registration guidance, and pathway to Stamp 1G work visa.",
    coordinates: { x: 44, y: 28 },
  },
  {
    name: "France",
    code: "France",
    flag: "https://flagcdn.com/w80/fr.png",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=500&fit=crop",
    overview: "Rich cultural heritage meets modern innovation. France offers affordable education, world-famous cuisine, and a strategic location in the heart of Europe.",
    universities: [
      { name: "Sorbonne University", location: "Paris", overview: "Historic institution in the heart of Paris", programs: ["Humanities", "Sciences", "Medicine", "Law"], reputation: "Global leader in arts and humanities" },
      { name: "Ecole Polytechnique", location: "Paris", overview: "Elite engineering grande ecole", programs: ["Engineering", "Physics", "Mathematics", "Computer Science"], reputation: "France&apos;s top engineering school" },
      { name: "HEC Paris", location: "Paris", overview: "Premier business school in Europe", programs: ["MBA", "Finance", "Management", "Strategy"], reputation: "Top-ranked European business school" },
      { name: "Sciences Po", location: "Paris", overview: "Leading institution for social sciences", programs: ["Political Science", "International Relations", "Economics", "Law"], reputation: "Elite training for future leaders" },
    ],
    courses: ["Business", "Fashion & Design", "Engineering", "Culinary Arts", "Arts & Culture"],
    scholarships: ["Eiffel Excellence Scholarship", "Campus France Grants", "Erasmus+", "Regional Scholarships"],
    workRights: "APS visa allows job search after graduation. Work permit for qualified employment.",
    intakes: ["September", "January"],
    careerOpportunities: ["Luxury Brands", "Aerospace", "Fashion Industry", "Tourism & Hospitality"],
    visaSupport: "VLS-TS Student Visa guidance, Campus France application support, and OFII registration assistance.",
    coordinates: { x: 47, y: 32 },
  },
  {
    name: "Cyprus",
    code: "Cyprus",
    flag: "https://flagcdn.com/w80/cy.png",
    image: "https://images.unsplash.com/photo-1580137189181-bf6ac171edee?w=800&h=500&fit=crop",
    overview: "Mediterranean island with growing education sector. Cyprus offers affordable living, beautiful weather, and a gateway to European and Middle Eastern markets.",
    universities: [
      { name: "University of Cyprus", location: "Nicosia", overview: "Public research university established in 1989", programs: ["Engineering", "Sciences", "Economics", "Law"], reputation: "Cyprus&apos; leading public university" },
      { name: "Cyprus University of Technology", location: "Limassol", overview: "Modern university focused on applied sciences", programs: ["Engineering", "Health Sciences", "Management", "Technology"], reputation: "Strong industry partnerships" },
      { name: "European University Cyprus", location: "Nicosia", overview: "Largest private university in Cyprus", programs: ["Medicine", "Business", "Law", "Arts"], reputation: "International student destination" },
      { name: "Frederick University", location: "Nicosia & Limassol", overview: "Private university with dual campuses", programs: ["Engineering", "Architecture", "Business", "Education"], reputation: "Flexible learning options" },
    ],
    courses: ["Business", "Hospitality Management", "IT", "Engineering", "Marine Sciences"],
    scholarships: ["Merit-based Scholarships", "Need-based Financial Aid", "Sports Scholarships"],
    workRights: "Part-time work during studies. Post-study work opportunities available.",
    intakes: ["September", "February"],
    careerOpportunities: ["Tourism & Hospitality", "Shipping Industry", "Financial Services", "Technology"],
    visaSupport: "Student Visa application support, ARC card registration, and work permit guidance.",
    coordinates: { x: 54, y: 40 },
  },
  {
    name: "Germany",
    code: "Germany",
    flag: "https://flagcdn.com/w80/de.png",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=500&fit=crop",
    overview: "Engineering powerhouse with tuition-free public universities. Germany offers world-class technical education, strong industry connections, and excellent job prospects.",
    universities: [
      { name: "TU Munich", location: "Munich", overview: "Germany&apos;s top technical university", programs: ["Engineering", "Computer Science", "Natural Sciences", "Medicine"], reputation: "Leading European tech institution" },
      { name: "LMU Munich", location: "Munich", overview: "Historic research university founded in 1472", programs: ["Medicine", "Law", "Humanities", "Sciences"], reputation: "Germany&apos;s top-ranked university" },
      { name: "Heidelberg University", location: "Heidelberg", overview: "Germany&apos;s oldest university", programs: ["Medicine", "Sciences", "Law", "Humanities"], reputation: "World-renowned research institution" },
      { name: "RWTH Aachen", location: "Aachen", overview: "Leading technical university near borders", programs: ["Engineering", "Technology", "Sciences", "Medicine"], reputation: "Strong automotive industry ties" },
    ],
    courses: ["Engineering", "Automotive", "Sciences", "Medicine", "Business"],
    scholarships: ["DAAD Scholarships", "Deutschlandstipendium", "Erasmus+", "Heinrich Boll Foundation"],
    workRights: "18-month job seeker visa. Blue Card for skilled workers.",
    intakes: ["October (Winter)", "April (Summer)"],
    careerOpportunities: ["Automotive Industry", "Engineering", "IT & Software", "Research"],
    visaSupport: "National Visa (D) application support, blocked account setup, health insurance guidance, and uni-assist application help.",
    coordinates: { x: 50, y: 30 },
  },
  {
    name: "Slovakia",
    code: "Slovakia",
    flag: "https://flagcdn.com/w80/sk.png",
    image: "https://images.unsplash.com/photo-1565711561500-49678a10a63f?w=800&h=500&fit=crop",
    overview: "Central European gem with affordable education. Slovakia offers EU-recognized degrees, rich history, and a strategic location in the heart of Europe.",
    universities: [
      { name: "Comenius University", location: "Bratislava", overview: "Slovakia&apos;s largest and oldest university", programs: ["Medicine", "Law", "Sciences", "Philosophy"], reputation: "Leading comprehensive university" },
      { name: "Slovak University of Technology", location: "Bratislava", overview: "Top technical institution in Slovakia", programs: ["Engineering", "Architecture", "IT", "Chemistry"], reputation: "Strong industry partnerships" },
      { name: "Pavol Jozef Safarik University", location: "Kosice", overview: "Major university in eastern Slovakia", programs: ["Medicine", "Sciences", "Law", "Arts"], reputation: "Affordable medical education" },
    ],
    courses: ["Medicine", "Engineering", "IT", "Business", "Sciences"],
    scholarships: ["Government Scholarships", "University Grants", "EU Funding Programs"],
    workRights: "Work rights during studies. Residence permit for employment after graduation.",
    intakes: ["September", "February"],
    careerOpportunities: ["Automotive Sector", "IT Industry", "Healthcare", "Manufacturing"],
    visaSupport: "D-Type Visa application guidance, accommodation letter support, and residence permit processing.",
    coordinates: { x: 52, y: 32 },
  },
  {
    name: "Russia",
    code: "Russia",
    flag: "https://flagcdn.com/w80/ru.png",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&h=500&fit=crop",
    overview: "Vast country with strong traditions in science and arts. Russia offers affordable education, rich cultural experiences, and unique academic programs.",
    universities: [
      { name: "Moscow State University", location: "Moscow", overview: "Russia&apos;s oldest and most prestigious university", programs: ["Sciences", "Mathematics", "Languages", "Law"], reputation: "Global leader in mathematics and physics" },
      { name: "Saint Petersburg State University", location: "Saint Petersburg", overview: "Historic university in cultural capital", programs: ["Law", "Economics", "Sciences", "Arts"], reputation: "Prestigious institution with global alumni" },
      { name: "Novosibirsk State University", location: "Novosibirsk", overview: "Research university in Siberian science hub", programs: ["Physics", "Mathematics", "Computer Science", "Biology"], reputation: "Top research facility" },
      { name: "ITMO University", location: "Saint Petersburg", overview: "Leading IT and photonics institution", programs: ["Computer Science", "IT", "Photonics", "Engineering"], reputation: "Programming competition champions" },
    ],
    courses: ["Medicine", "Engineering", "Sciences", "Arts", "Languages"],
    scholarships: ["Russian Government Scholarships", "University Grants", "Bilateral Agreements"],
    workRights: "Work permit available. Opportunities in various sectors.",
    intakes: ["September", "February"],
    careerOpportunities: ["Energy Sector", "Technology", "Research", "Arts & Culture"],
    visaSupport: "Student Visa invitation letter, registration support, and document legalization guidance.",
    coordinates: { x: 68, y: 25 },
  },
  {
    name: "Georgia",
    code: "Georgia",
    flag: "https://flagcdn.com/w80/ge.png",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&h=500&fit=crop",
    overview: "Emerging study destination with affordable medical programs. Georgia offers visa-free entry for many countries, low cost of living, and English-taught programs.",
    universities: [
      { name: "Tbilisi State University", location: "Tbilisi", overview: "Georgia&apos;s largest and oldest university", programs: ["Medicine", "Law", "Sciences", "Humanities"], reputation: "Leading comprehensive university" },
      { name: "Ilia State University", location: "Tbilisi", overview: "Modern research-focused university", programs: ["Sciences", "Business", "Arts", "Engineering"], reputation: "Innovation and research leader" },
      { name: "Caucasus University", location: "Tbilisi", overview: "Private university with modern facilities", programs: ["Business", "Law", "Medicine", "IT"], reputation: "Strong business programs" },
      { name: "Georgian Technical University", location: "Tbilisi", overview: "Leading technical institution", programs: ["Engineering", "IT", "Architecture", "Mining"], reputation: "Industry-focused education" },
    ],
    courses: ["Medicine (MBBS)", "Business", "IT", "Tourism", "Engineering"],
    scholarships: ["Government Programs", "University Scholarships", "Partner Institution Grants"],
    workRights: "Easy visa process. Work opportunities available after graduation.",
    intakes: ["September", "February"],
    careerOpportunities: ["Healthcare", "Tourism", "IT Sector", "International Business"],
    visaSupport: "Visa-free entry for Indian students (up to 1 year), residence permit guidance, and MBBS licensing support.",
    coordinates: { x: 58, y: 36 },
  },
  {
    name: "Kyrgyzstan",
    code: "Kyrgyzstan",
    flag: "https://flagcdn.com/w80/kg.png",
    image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=800&h=500&fit=crop",
    overview: "Affordable MBBS destination with WHO and NMC recognized programs. Kyrgyzstan offers quality medical education at a fraction of the cost of other countries.",
    universities: [
      { name: "KSMU", location: "Bishkek", overview: "Kyrgyz State Medical University - top medical school", programs: ["Medicine (MBBS)", "Dentistry", "Pharmacy", "Nursing"], reputation: "WHO and NMC recognized" },
      { name: "KRSU", location: "Bishkek", overview: "Kyrgyz-Russian Slavic University", programs: ["Medicine", "Engineering", "Law", "Business"], reputation: "Russian-standard education" },
      { name: "Osh State University", location: "Osh", overview: "Major university in southern Kyrgyzstan", programs: ["Medicine", "Engineering", "Sciences", "Education"], reputation: "Affordable quality education" },
      { name: "International Medical University", location: "Bishkek", overview: "Modern medical institution", programs: ["Medicine", "Pharmacy", "Public Health"], reputation: "International curriculum" },
    ],
    courses: ["Medicine (MBBS)", "Engineering", "Business", "IT"],
    scholarships: ["Government Scholarships", "University Financial Aid", "Merit-based Grants"],
    workRights: "Simple visa process. Clinical training opportunities.",
    intakes: ["September", "March"],
    careerOpportunities: ["Healthcare Globally", "Medical Research", "Hospital Management"],
    visaSupport: "Student Visa on arrival, invitation letter processing, and NMC eligibility letter support.",
    coordinates: { x: 66, y: 38 },
  },
]

// India coordinates for flight path
const indiaCoords = { x: 64, y: 42 }

// Custom Image component with fallback
function ImageWithFallback({ src, alt, className, fill, ...props }: { src: string; alt: string; className?: string; fill?: boolean; [key: string]: unknown }) {
  const [error, setError] = useState(false)
  
  if (error) {
    return (
      <div className={`bg-gradient-to-br from-[#0B3B7A]/20 to-[#1D4ED8]/20 flex items-center justify-center ${className}`}>
        <svg className="w-12 h-12 text-[#0B3B7A]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    )
  }
  
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        onError={() => setError(true)}
        {...props}
      />
    )
  }
  
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  )
}

export default function StudyDestinations() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(countries[0])
  const [expandedUniversity, setExpandedUniversity] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "universities">("overview")
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleCountrySelect = (country: CountryData) => {
    if (country.code !== selectedCountry.code) {
      setIsAnimating(true)
      setSelectedCountry(country)
      setExpandedUniversity(null)
      setActiveTab("overview")
      setTimeout(() => setIsAnimating(false), 1500)
    }
  }

  return (
    <section id="destinations" ref={ref} className="relative py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1D4ED8]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#0B3B7A]/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
            backgroundSize: "40px 40px",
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0B3B7A]/10 to-[#1D4ED8]/10 text-[#0B3B7A] text-sm font-semibold mb-6 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#1D4ED8] animate-pulse" />
            Interactive Destination Explorer
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6 leading-tight">
            Your Gateway to{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#0B3B7A] via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                World-Class Education
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] rounded-full"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Click on any country to explore universities, programs, scholarships, and career opportunities.
            <br className="hidden sm:block" />
            Your journey from India to the world starts here.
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
            {/* Glassmorphism Map Container */}
            <div className="relative rounded-3xl overflow-hidden">
              {/* Glass Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/60 to-white/80 backdrop-blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0B3B7A]/[0.02] to-[#1D4ED8]/[0.02]" />
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/50 shadow-[0_8px_32px_rgba(11,59,122,0.12)]" />
              
              <div className="relative p-4 sm:p-8">
                {/* Interactive World Map */}
                <svg viewBox="0 0 100 60" className="w-full h-auto">
                  <defs>
                    <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f1f5f9" />
                      <stop offset="50%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#f1f5f9" />
                    </linearGradient>
                    <linearGradient id="flightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF9933" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#1D4ED8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="indiaGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF9933" />
                      <stop offset="50%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#138808" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="softGlow">
                      <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="shadow">
                      <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#0B3B7A" floodOpacity="0.3" />
                    </filter>
                  </defs>

                  {/* Refined World Map Background */}
                  <g fill="url(#mapGradient)" stroke="#0B3B7A" strokeWidth="0.15" strokeOpacity="0.2">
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

                  {/* Subtle Grid Lines */}
                  <g stroke="#0B3B7A" strokeWidth="0.05" opacity="0.1">
                    {[...Array(7)].map((_, i) => (
                      <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
                    ))}
                    {[...Array(11)].map((_, i) => (
                      <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="60" />
                    ))}
                  </g>

                  {/* India Origin Marker with Pulse */}
                  <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}>
                    {/* Outer Pulse Rings */}
                    <motion.circle
                      cx={indiaCoords.x}
                      cy={indiaCoords.y}
                      r="5"
                      fill="none"
                      stroke="#FF9933"
                      strokeWidth="0.3"
                      initial={{ scale: 0.5, opacity: 1 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.circle
                      cx={indiaCoords.x}
                      cy={indiaCoords.y}
                      r="5"
                      fill="none"
                      stroke="#138808"
                      strokeWidth="0.3"
                      initial={{ scale: 0.5, opacity: 1 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    />
                    {/* India Marker */}
                    <circle cx={indiaCoords.x} cy={indiaCoords.y} r="3" fill="url(#indiaGlow)" filter="url(#shadow)" />
                    <circle cx={indiaCoords.x} cy={indiaCoords.y} r="1.5" fill="#FFFFFF" />
                    <text x={indiaCoords.x} y={indiaCoords.y + 6} fontSize="2.5" fill="#0B3B7A" textAnchor="middle" fontWeight="bold">
                      INDIA
                    </text>
                  </motion.g>

                  {/* Animated Flight Path */}
                  <AnimatePresence>
                    {isAnimating && (
                      <>
                        <motion.path
                          key={`path-${selectedCountry.code}`}
                          d={`M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 18} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}`}
                          fill="none"
                          stroke="url(#flightGradient)"
                          strokeWidth="0.8"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.2, ease: "easeInOut" }}
                        />
                        {/* Animated Plane */}
                        <motion.g
                          key={`plane-${selectedCountry.code}`}
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: [0, 1, 1, 0],
                            offsetDistance: ["0%", "100%"],
                          }}
                          transition={{ duration: 1.2, ease: "easeInOut" }}
                          style={{
                            offsetPath: `path("M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 18} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}")`,
                          }}
                        >
                          <circle r="1.5" fill="#1D4ED8" filter="url(#glow)" />
                        </motion.g>
                      </>
                    )}
                  </AnimatePresence>

                  {/* Dashed Connection Line (Always Visible) */}
                  <path
                    d={`M${indiaCoords.x},${indiaCoords.y} Q${(indiaCoords.x + selectedCountry.coordinates.x) / 2},${Math.min(indiaCoords.y, selectedCountry.coordinates.y) - 18} ${selectedCountry.coordinates.x},${selectedCountry.coordinates.y}`}
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="0.25"
                    strokeDasharray="2,2"
                    opacity="0.4"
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
                      {/* Pulse Ring for Selected */}
                      {selectedCountry.code === country.code && (
                        <>
                          <motion.circle
                            cx={country.coordinates.x}
                            cy={country.coordinates.y}
                            r="5"
                            fill="none"
                            stroke="#1D4ED8"
                            strokeWidth="0.4"
                            initial={{ scale: 0.5, opacity: 1 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                          <circle
                            cx={country.coordinates.x}
                            cy={country.coordinates.y}
                            r="4.5"
                            fill="#1D4ED8"
                            fillOpacity="0.1"
                          />
                        </>
                      )}
                      <motion.circle
                        cx={country.coordinates.x}
                        cy={country.coordinates.y}
                        r={selectedCountry.code === country.code ? 3 : 2.2}
                        fill={selectedCountry.code === country.code ? "#1D4ED8" : "#0B3B7A"}
                        filter={selectedCountry.code === country.code ? "url(#glow)" : "url(#softGlow)"}
                        whileHover={{ scale: 1.5 }}
                        transition={{ duration: 0.2 }}
                      />
                      <text
                        x={country.coordinates.x}
                        y={country.coordinates.y - 5}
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
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedCountry.code === country.code
                          ? "bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white shadow-lg"
                          : "bg-white/80 text-gray-700 hover:bg-white border border-gray-200"
                      }`}
                    >
                      <img src={country.flag} alt={country.name} className="w-5 h-4 object-cover rounded-sm" />
                      {country.name}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Country Information Card - Right Side */}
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
                className="relative rounded-3xl overflow-hidden"
              >
                {/* Glassmorphism Card */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-white/95 backdrop-blur-xl" />
                <div className="absolute inset-0 rounded-3xl border border-white/60 shadow-[0_8px_40px_rgba(11,59,122,0.15)]" />
                
                <div className="relative">
                  {/* Country Hero Image */}
                  <div className="relative h-52 overflow-hidden">
                    <ImageWithFallback
                      src={selectedCountry.image}
                      alt={selectedCountry.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B7A] via-[#0B3B7A]/50 to-transparent" />
                    
                    {/* Country Flag Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="w-12 h-8 rounded-lg overflow-hidden shadow-lg border-2 border-white/30">
                        <img src={selectedCountry.flag} alt={`${selectedCountry.name} flag`} className="w-full h-full object-cover" />
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{selectedCountry.name}</h3>
                      <p className="text-white/80 text-sm">Study Destination</p>
                    </div>
                  </div>

                  {/* Tab Navigation */}
                  <div className="flex border-b border-gray-100">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`flex-1 py-3 text-sm font-semibold transition-all ${
                        activeTab === "overview"
                          ? "text-[#0B3B7A] border-b-2 border-[#0B3B7A]"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("universities")}
                      className={`flex-1 py-3 text-sm font-semibold transition-all ${
                        activeTab === "universities"
                          ? "text-[#0B3B7A] border-b-2 border-[#0B3B7A]"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Universities
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 max-h-[500px] overflow-y-auto custom-scrollbar">
                    <AnimatePresence mode="wait">
                      {activeTab === "overview" ? (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="space-y-5"
                        >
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
                                <span key={course} className="px-3 py-1.5 bg-[#1D4ED8]/5 rounded-full text-xs font-medium text-[#1D4ED8]">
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
                            <div className="space-y-1.5">
                              {selectedCountry.scholarships.slice(0, 4).map((scholarship) => (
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

                          {/* Intakes & Career */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-gray-50 rounded-xl">
                              <h4 className="text-xs font-semibold text-gray-500 mb-2">Intakes</h4>
                              <div className="space-y-1">
                                {selectedCountry.intakes.map((intake) => (
                                  <span key={intake} className="block text-xs text-[#0B3B7A] font-medium">
                                    {intake}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-xl">
                              <h4 className="text-xs font-semibold text-gray-500 mb-2">Top Careers</h4>
                              <div className="space-y-1">
                                {selectedCountry.careerOpportunities.slice(0, 3).map((career) => (
                                  <span key={career} className="block text-xs text-[#0B3B7A] font-medium truncate">
                                    {career}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Visa Support */}
                          <div className="p-4 bg-gradient-to-r from-[#0B3B7A]/5 to-[#1D4ED8]/5 rounded-xl border border-[#0B3B7A]/10">
                            <h4 className="text-sm font-semibold text-[#0B3B7A] mb-2 flex items-center gap-2">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                              </svg>
                              Bold Overseas Visa Support
                            </h4>
                            <p className="text-sm text-gray-600">{selectedCountry.visaSupport}</p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="universities"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-3"
                        >
                          {selectedCountry.universities.map((uni) => (
                            <motion.div
                              key={uni.name}
                              layout
                              className="rounded-xl border border-gray-100 overflow-hidden bg-white hover:shadow-md transition-shadow"
                            >
                              <button
                                onClick={() => setExpandedUniversity(expandedUniversity === uni.name ? null : uni.name)}
                                className="w-full p-4 text-left flex items-center justify-between"
                              >
                                <div>
                                  <h5 className="font-semibold text-[#0B3B7A] text-sm">{uni.name}</h5>
                                  <p className="text-xs text-gray-500">{uni.location}</p>
                                </div>
                                <motion.svg
                                  animate={{ rotate: expandedUniversity === uni.name ? 180 : 0 }}
                                  className="w-5 h-5 text-gray-400"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </motion.svg>
                              </button>
                              
                              <AnimatePresence>
                                {expandedUniversity === uni.name && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-4 pb-4 space-y-3 border-t border-gray-50 pt-3">
                                      <div>
                                        <h6 className="text-xs font-semibold text-gray-500 mb-1">Overview</h6>
                                        <p className="text-xs text-gray-600">{uni.overview}</p>
                                      </div>
                                      <div>
                                        <h6 className="text-xs font-semibold text-gray-500 mb-1">Popular Programs</h6>
                                        <div className="flex flex-wrap gap-1">
                                          {uni.programs.map((program) => (
                                            <span key={program} className="px-2 py-0.5 bg-[#0B3B7A]/5 rounded text-xs text-[#0B3B7A]">
                                              {program}
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                      <div>
                                        <h6 className="text-xs font-semibold text-gray-500 mb-1">Global Reputation</h6>
                                        <p className="text-xs text-gray-600">{uni.reputation}</p>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* CTA Button */}
                    <div className="pt-5 mt-5 border-t border-gray-100">
                      <Link href={`/book-consultation?country=${encodeURIComponent(selectedCountry.name)}`}>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                        >
                          <span>Book Consultation for {selectedCountry.name}</span>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0B3B7A20;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #0B3B7A40;
        }
      `}</style>
    </section>
  )
}
