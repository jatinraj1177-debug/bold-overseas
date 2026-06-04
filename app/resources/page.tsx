"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const resourceCategories = [
  {
    id: "study-abroad",
    title: "Study Abroad Guides",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    resources: [
      { title: "Complete Guide to Studying in the USA", readTime: "15 min read" },
      { title: "UK University Application Timeline", readTime: "10 min read" },
      { title: "How to Choose the Right Country for You", readTime: "12 min read" },
      { title: "Understanding University Rankings", readTime: "8 min read" },
    ],
  },
  {
    id: "visa",
    title: "Visa Guides",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    resources: [
      { title: "US F-1 Visa Application Guide", readTime: "20 min read" },
      { title: "UK Tier 4 Student Visa Process", readTime: "18 min read" },
      { title: "Canada Study Permit Requirements", readTime: "15 min read" },
      { title: "Common Visa Interview Questions", readTime: "10 min read" },
    ],
  },
  {
    id: "ielts",
    title: "IELTS Preparation",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
      </svg>
    ),
    resources: [
      { title: "IELTS Writing Task 2 Strategies", readTime: "12 min read" },
      { title: "IELTS Speaking Tips for Band 8+", readTime: "10 min read" },
      { title: "IELTS Reading Time Management", readTime: "8 min read" },
      { title: "Common IELTS Mistakes to Avoid", readTime: "7 min read" },
    ],
  },
  {
    id: "scholarships",
    title: "Scholarship Resources",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    resources: [
      { title: "Top Scholarships for Indian Students", readTime: "15 min read" },
      { title: "How to Write a Winning Scholarship Essay", readTime: "12 min read" },
      { title: "Fully Funded Scholarship Programs 2024", readTime: "10 min read" },
      { title: "Financial Aid Application Guide", readTime: "14 min read" },
    ],
  },
  {
    id: "country-comparison",
    title: "Country Comparisons",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    resources: [
      { title: "USA vs UK: Which is Right for You?", readTime: "14 min read" },
      { title: "Canada vs Australia: A Complete Guide", readTime: "16 min read" },
      { title: "Europe Study Destinations Compared", readTime: "12 min read" },
      { title: "Cost of Living Comparison Guide", readTime: "10 min read" },
    ],
  },
  {
    id: "success-stories",
    title: "Student Success Stories",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    resources: [
      { title: "From Delhi to Harvard: A Student Journey", readTime: "8 min read" },
      { title: "How I Got into Oxford University", readTime: "10 min read" },
      { title: "My Experience at University of Toronto", readTime: "7 min read" },
      { title: "Landing a Job in Germany After Studies", readTime: "9 min read" },
    ],
  },
]

const featuredArticles = [
  {
    title: "Complete Guide to Study Abroad in 2024",
    excerpt: "Everything you need to know about studying abroad, from choosing a country to getting your visa approved.",
    category: "Study Abroad",
    readTime: "20 min read",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
  },
  {
    title: "How to Ace Your IELTS Exam",
    excerpt: "Expert tips and strategies to achieve your target band score in the IELTS examination.",
    category: "Test Preparation",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop",
  },
  {
    title: "Scholarship Application Masterclass",
    excerpt: "Learn how to find, apply for, and win scholarships for your international education.",
    category: "Scholarships",
    readTime: "18 min read",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
  },
]

export default function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const filteredCategories =
    selectedCategory === "all"
      ? resourceCategories
      : resourceCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#1D4ED8]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0B3B7A]/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-semibold rounded-full mb-6">
              Knowledge Hub
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B3B7A] mb-6 leading-tight">
              Study Abroad <span className="text-[#1D4ED8]">Resources</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive guides, tips, and resources to help you navigate your international education journey successfully.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-[#0B3B7A]">Featured Articles</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredArticles.map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <Link href="#" className="block">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-[#0B3B7A]">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#0B3B7A] mb-2 group-hover:text-[#1D4ED8] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                      <span className="text-xs text-gray-400">{article.readTime}</span>
                    </div>
                  </motion.div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                selectedCategory === "all"
                  ? "bg-[#0B3B7A] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Resources
            </button>
            {resourceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-[#0B3B7A] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.title}
              </button>
            ))}
          </motion.div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((category, catIndex) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + catIndex * 0.1 }}
                className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8] flex items-center justify-center text-white">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#0B3B7A]">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.resources.map((resource) => (
                    <Link
                      key={resource.title}
                      href="#"
                      className="block p-4 rounded-xl bg-gray-50 hover:bg-[#0B3B7A]/5 transition-colors group"
                    >
                      <h4 className="text-sm font-medium text-gray-800 group-hover:text-[#0B3B7A] transition-colors mb-1">
                        {resource.title}
                      </h4>
                      <span className="text-xs text-gray-400">{resource.readTime}</span>
                    </Link>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0B3B7A] hover:text-[#1D4ED8] transition-colors"
                >
                  View All
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Stay Updated with Latest Resources
            </h2>
            <p className="text-white/70 mb-8">
              Subscribe to our newsletter and get the latest study abroad guides, scholarship updates, and visa tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl border-0 outline-none focus:ring-2 focus:ring-white/30"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-white text-[#0B3B7A] font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
