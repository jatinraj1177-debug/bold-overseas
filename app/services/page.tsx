"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const services = [
  {
    number: "01",
    title: "Global Entry Assist",
    subtitle: "Complete Global Visa Support",
    description: "Accurate documentation support from start to finish. Our experts help prepare, organize and verify every required document ensuring maximum accuracy and minimum delays.",
    features: ["Complete Visa Documentation", "Mock Visa Interviews", "SOP Guidance", "Financial Documentation", "Country Specific Visa Support", "End To End Visa Coordination"],
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Test Preparation",
    subtitle: "Achieve Higher Scores",
    description: "Expert training programs helping students prepare for competitive exams confidently.",
    programs: ["IELTS", "TOEFL", "GRE", "PTE", "DET", "German Language", "Japanese Language"],
    features: ["Mock Exams", "Progress Tracking", "Expert Trainers", "Performance Analytics"],
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Loan Processing",
    subtitle: "Financial Guidance Simplified",
    description: "Education funding support helping students secure financial assistance smoothly.",
    features: ["Education Loans", "Bank Documentation", "Financial Planning", "Loan Eligibility Guidance", "Partner Bank Support", "Application Processing"],
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Management Courses",
    subtitle: "Build Leadership Careers",
    description: "Premium global management education programs helping students prepare for leadership positions.",
    programs: ["Business Management", "Finance", "Marketing", "Hospitality", "Fashion Management"],
    features: ["Course Selection", "University Matching", "Career Mapping", "Admissions Guidance"],
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "STEM Courses",
    subtitle: "Future Ready Technology Education",
    description: "Global technology and engineering programs designed for future innovators.",
    programs: ["Computer Science", "Engineering", "Artificial Intelligence", "Cyber Security", "Data Science"],
    features: ["Technology Programs", "University Selection", "Industry Focused Learning", "Global Career Opportunities"],
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
]

const successPath = [
  {
    step: "01",
    title: "Career & Country Mapping",
    items: ["University Shortlisting", "Eligibility Analysis", "Country Comparison", "Visa Success Probability"],
    tagline: "Not every destination fits every student.",
  },
  {
    step: "02",
    title: "Application & Document Engineering",
    items: ["SOP Guidance", "LOR Guidance", "Financial Preparation", "Academic Verification", "Application Accuracy Checks"],
    tagline: "Strong applications create strong first impressions.",
  },
  {
    step: "03",
    title: "Financial Confidence Review",
    items: ["Bank Review", "Sponsor Verification", "Fund Consistency Checks", "Visa Compliance Validation"],
    tagline: "Every number tells a story to the embassy.",
  },
  {
    step: "04",
    title: "Interview Confidence Training",
    items: ["Real Embassy Questions", "Confidence Building", "Communication Guidance", "Mock Interviews"],
    tagline: "Confidence changes outcomes.",
  },
  {
    step: "05",
    title: "Medicals & Appointment Coordination",
    items: ["Medical Guidance", "Biometrics Support", "Appointment Booking", "Pre Departure Instructions"],
    tagline: "Every checkpoint completed smoothly.",
  },
  {
    step: "06",
    title: "Visa Filing & Live Tracking",
    items: ["Application Submission", "Status Notifications", "Emergency Support", "Final Visa Guidance"],
    tagline: "From application to approval we stay with you.",
  },
]

const faqs = [
  {
    question: "How long does the visa process typically take?",
    answer: "The visa processing time varies by country, typically ranging from 2-12 weeks. Our team ensures all documentation is prepared well in advance to avoid delays.",
  },
  {
    question: "Do you provide support for education loans?",
    answer: "Yes, we have partnerships with leading banks and financial institutions. We guide you through the entire loan application process and help you secure the best rates.",
  },
  {
    question: "What test preparation programs do you offer?",
    answer: "We offer comprehensive preparation for IELTS, TOEFL, GRE, PTE, DET, and language courses including German and Japanese with expert trainers and mock tests.",
  },
  {
    question: "Can you help with university selection?",
    answer: "Absolutely. Our counselors analyze your profile, career goals, and budget to shortlist universities that best match your aspirations across 100+ partner institutions.",
  },
  {
    question: "What is your visa success rate?",
    answer: "We maintain a 98% visa approval rate through meticulous documentation, thorough preparation, and personalized guidance for each student.",
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
      }}
      className="group relative"
    >
      <div className="relative h-full bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B3B7A]/[0.02] to-[#2563EB]/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Number badge */}
        <div className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-[#0B3B7A]/10 transition-colors duration-500">
          {service.number}
        </div>

        <div className="relative">
          {/* Icon */}
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0B3B7A] to-[#2563EB] flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500">
            {service.icon}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-[#0B3B7A] mb-2">{service.title}</h3>
          <p className="text-[#2563EB] font-medium mb-4">{service.subtitle}</p>
          
          {/* Description */}
          <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

          {/* Programs if available */}
          {service.programs && (
            <div className="mb-6">
              <p className="text-sm font-semibold text-[#0B3B7A] mb-3">Programs</p>
              <div className="flex flex-wrap gap-2">
                {service.programs.map((program) => (
                  <span key={program} className="px-3 py-1 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm rounded-full">
                    {program}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          <div className="space-y-2 mb-6">
            {service.features.slice(0, 4).map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-gray-600">
                <svg className="w-5 h-5 text-[#2563EB] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          {/* Button */}
          <button className="group/btn flex items-center gap-2 text-[#0B3B7A] font-semibold hover:text-[#2563EB] transition-colors">
            Learn More
            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function TimelineStep({ step, index, isLast }: { step: typeof successPath[0]; index: number; isLast: boolean }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, x: isEven ? -50 : 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: index * 0.15 } }
      }}
      className={`flex items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col`}
    >
      {/* Content Card */}
      <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'} text-center lg:text-left`}>
        <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className={`flex items-center gap-4 mb-4 ${isEven ? 'lg:justify-end' : 'lg:justify-start'} justify-center`}>
            <span className="text-sm font-bold text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full">
              STEP {step.step}
            </span>
          </div>
          <h3 className="text-xl lg:text-2xl font-bold text-[#0B3B7A] mb-4">{step.title}</h3>
          <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? 'lg:justify-end' : 'lg:justify-start'} justify-center`}>
            {step.items.map((item) => (
              <span key={item} className="text-xs px-3 py-1.5 bg-gray-50 text-gray-600 rounded-full border border-gray-100">
                {item}
              </span>
            ))}
          </div>
          <p className="text-[#2563EB] font-medium italic">&ldquo;{step.tagline}&rdquo;</p>
        </div>
      </div>

      {/* Timeline Node */}
      <div className="relative flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0B3B7A] to-[#2563EB] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30 z-10">
          {step.step}
        </div>
        {!isLast && (
          <div className="hidden lg:block w-0.5 h-24 bg-gradient-to-b from-[#2563EB] to-[#0B3B7A]/20" />
        )}
      </div>

      {/* Empty space for alternating layout */}
      <div className="flex-1 hidden lg:block" />
    </motion.div>
  )
}

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="border-b border-gray-100 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-semibold text-[#0B3B7A] group-hover:text-[#2563EB] transition-colors pr-8">
          {faq.question}
        </span>
        <div className={`w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0B3B7A]/5 transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-5 h-5 text-[#0B3B7A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 leading-relaxed">{faq.answer}</p>
      </motion.div>
    </motion.div>
  )
}

import React from "react"

export default function ServicesPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#2563EB]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0B3B7A]/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            ref={heroRef}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-2 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-semibold rounded-full mb-6">
                Premium Overseas Education Support
              </span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B3B7A] mb-6 leading-tight">
              Your Global Journey Starts With{' '}
              <span className="text-[#2563EB]">Expert Guidance</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              From university admissions to visa approvals, Bold Overseas helps students achieve global education dreams with strategy, precision, and personal guidance.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-8 lg:gap-16 mb-10">
              {[
                { value: "15000+", label: "Success Stories" },
                { value: "98%", label: "Visa Approval Rate" },
                { value: "100+", label: "University Partnerships" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-[#0B3B7A]">{stat.value}</div>
                  <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-gradient-to-r from-[#0B3B7A] to-[#2563EB] text-white font-semibold rounded-full shadow-lg shadow-blue-500/25 hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
              >
                Book A Call With CEO
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-[#0B3B7A] font-semibold rounded-full border-2 border-[#0B3B7A]/20 hover:border-[#0B3B7A]/40 transition-colors"
              >
                Start Free Assessment
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-semibold rounded-full mb-4">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A]">
              Our Services
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Path Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-semibold rounded-full mb-4">
              The Bold Overseas Success Path
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6">
              Your Dream Deserves More Than Paperwork
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              From your first counselling session to visa approval we guide every stage with precision and strategy.
              <span className="block mt-2 text-[#0B3B7A] font-medium">
                No confusion. No missed documents. No last minute stress.
              </span>
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-8 lg:space-y-0">
            {successPath.map((step, index) => (
              <TimelineStep
                key={step.step}
                step={step}
                index={index}
                isLast={index === successPath.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0B3B7A] to-[#1e3a5f] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
              Ready To Build Your Global Future?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-[#0B3B7A] font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
              >
                Book A Call With CEO
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-transparent text-white font-semibold rounded-full border-2 border-white/30 hover:border-white/60 transition-colors"
              >
                Start Assessment
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-semibold rounded-full mb-4">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A]">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
            {faqs.map((faq, index) => (
              <FAQItem key={faq.question} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B3B7A] mb-6">
              Take The First Step Towards Your Dream
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Join 15,000+ students who achieved their study abroad dreams with Bold Overseas
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-gradient-to-r from-[#0B3B7A] to-[#2563EB] text-white font-semibold rounded-full shadow-lg shadow-blue-500/25 hover:shadow-xl transition-shadow flex items-center justify-center gap-2 mx-auto"
            >
              Book A Call With CEO
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
