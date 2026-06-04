"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Delhi, India → London, UK',
    university: 'Imperial College London',
    course: 'MSc Data Science',
    image: null,
    rating: 5,
    review: 'Bold Overseas made my dream of studying at Imperial College come true! Their visa guidance was exceptional, and the counselors were always available to answer my queries. The entire process was smooth and stress-free.',
    date: '3 months ago',
  },
  {
    name: 'Rahul Verma',
    location: 'Mumbai, India → Toronto, Canada',
    university: 'University of Toronto',
    course: 'MBA',
    image: null,
    rating: 5,
    review: 'I was skeptical at first, but Bold Overseas exceeded all my expectations. From university selection to visa approval, they handled everything professionally. Got my study permit in just 3 weeks!',
    date: '2 months ago',
  },
  {
    name: 'Ananya Reddy',
    location: 'Hyderabad, India → Berlin, Germany',
    university: 'TU Munich',
    course: 'MS Computer Science',
    image: null,
    rating: 5,
    review: 'The team at Bold Overseas is incredibly knowledgeable about German universities. They helped me navigate the complex application process and even assisted with finding blocked account services. Highly recommended!',
    date: '1 month ago',
  },
]

export default function TestimonialSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="testimonials" ref={ref} className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #0B3B7A 1px, transparent 0)`,
          backgroundSize: '40px 40px'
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
          {/* Google Reviews Style Header */}
          <div className="inline-flex items-center gap-3 mb-6">
            <svg className="w-10 h-10" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-lg font-medium text-gray-600">Reviews</span>
          </div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-block px-4 py-2 rounded-full bg-[#0B3B7A]/5 text-[#0B3B7A] text-sm font-medium mb-4"
          >
            Student Success Stories
          </motion.span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B7A] mb-6 leading-tight">
            What Our{' '}
            <span className="bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>

          {/* Success Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-gradient-to-r from-[#0B3B7A] to-[#1D4ED8] text-white shadow-lg"
          >
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-xs font-bold"
                >
                  {['P', 'R', 'A', 'S'][i]}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="text-xl font-bold">15,000+</div>
              <div className="text-xs opacity-80">Success Stories</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="h-full p-6 lg:p-8 rounded-3xl bg-white border border-gray-100 shadow-premium hover:shadow-premium-lg transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0B3B7A] to-[#1D4ED8] flex items-center justify-center text-white text-xl font-bold shadow-lg flex-shrink-0">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-[#0B3B7A] truncate">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500 truncate">{testimonial.location}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-200'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                {/* University Badge */}
                <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-[#0B3B7A]/5 to-[#1D4ED8]/5">
                  <div className="text-sm font-semibold text-[#0B3B7A]">{testimonial.university}</div>
                  <div className="text-xs text-gray-500">{testimonial.course}</div>
                </div>

                {/* Review */}
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  &quot;{testimonial.review}&quot;
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">{testimonial.date}</span>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Verified Student
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0B3B7A] text-[#0B3B7A] font-semibold rounded-full hover:bg-[#0B3B7A] hover:text-white transition-all duration-300"
          >
            View All Reviews
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
