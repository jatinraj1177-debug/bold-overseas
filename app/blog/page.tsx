"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const blogPosts = [
  {
    slug: "complete-guide-studying-usa-2024",
    title: "Complete Guide to Studying in the USA in 2024",
    excerpt: "Everything you need to know about pursuing higher education in the United States, from university selection to visa application.",
    category: "Study Abroad",
    author: "Bold Overseas Team",
    date: "December 15, 2024",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    slug: "uk-student-visa-tier-4-guide",
    title: "UK Student Visa (Tier 4) Application Guide",
    excerpt: "Step-by-step guide to successfully applying for a UK Student Visa, including document requirements and interview tips.",
    category: "Visa Guide",
    author: "Immigration Expert",
    date: "December 10, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    slug: "ielts-preparation-tips-band-8",
    title: "IELTS Preparation Tips for Band 8+",
    excerpt: "Expert strategies and practice techniques to help you achieve your target IELTS band score.",
    category: "Test Preparation",
    author: "IELTS Trainer",
    date: "December 5, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    slug: "top-scholarships-indian-students-2024",
    title: "Top Scholarships for Indian Students in 2024",
    excerpt: "Comprehensive list of fully-funded and partial scholarships available for Indian students studying abroad.",
    category: "Scholarships",
    author: "Financial Aid Advisor",
    date: "November 28, 2024",
    readTime: "18 min read",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    slug: "canada-pgwp-guide-2024",
    title: "Canada Post-Graduation Work Permit Guide",
    excerpt: "Understanding the PGWP program and how to maximize your chances of working in Canada after graduation.",
    category: "Work Rights",
    author: "Immigration Specialist",
    date: "November 20, 2024",
    readTime: "14 min read",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    slug: "germany-tuition-free-universities",
    title: "Tuition-Free Universities in Germany",
    excerpt: "Complete guide to studying for free in Germany, including admission requirements and living costs.",
    category: "Study Abroad",
    author: "Germany Education Expert",
    date: "November 15, 2024",
    readTime: "16 min read",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=500&fit=crop",
    featured: false,
  },
]

const categories = ["All", "Study Abroad", "Visa Guide", "Test Preparation", "Scholarships", "Work Rights"]

export default function BlogPage() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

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
              Bold Overseas Blog
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B3B7A] mb-6 leading-tight">
              Study Abroad <span className="text-[#1D4ED8]">Insights</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert articles, guides, and tips to help you navigate your international education journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-5 py-2.5 rounded-xl font-medium transition-all bg-gray-100 text-gray-700 hover:bg-[#0B3B7A] hover:text-white"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-[#0B3B7A]">Featured Articles</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-[#0B3B7A] text-white rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-xl font-bold text-[#0B3B7A] mb-3 group-hover:text-[#1D4ED8] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{post.author}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16 bg-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-[#0B3B7A]">Recent Articles</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-medium text-[#1D4ED8] mb-2 block">{post.category}</span>
                      <h3 className="text-sm font-bold text-[#0B3B7A] mb-2 line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
                        {post.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border-2 border-[#0B3B7A] text-[#0B3B7A] font-semibold rounded-full hover:bg-[#0B3B7A] hover:text-white transition-all"
            >
              Load More Articles
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
