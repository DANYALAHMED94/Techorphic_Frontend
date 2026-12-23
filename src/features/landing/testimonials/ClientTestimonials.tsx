'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import { REVIEWS } from '@/constants/reviews';

export default function ClientTestimonials() {
  const hasSeveral = REVIEWS.length > 1;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const review = REVIEWS[currentSlide];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  useEffect(() => {
    if (!hasSeveral || isPaused || reduceMotion) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % REVIEWS.length);
    }, 9000);
    return () => clearInterval(interval);
  }, [hasSeveral, isPaused, reduceMotion, currentSlide]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const braceVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        delay: 0.4,
      },
    },
  };

  const testimonialVariants = {
    enter: {
      x: 300,
      opacity: 0,
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
    exit: {
      zIndex: 0,
      x: -300,
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const indicatorVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.8,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className="relative md:min-h-screen bg-black text-white flex flex-col items-center justify-center py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundImage: "url('/features-bg.svg')" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Grid background pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
          backgroundSize: '30px 30px sm:40px 40px lg:50px 50px',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto text-center">
        {/* Header Section */}
        <motion.div className="mb-8 sm:mb-12 lg:mb-16" variants={headerVariants}>
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display lg:text-5xl xl:text-6xl font-extrabold mb-2 sm:mb-4 uppercase tracking-wide sm:tracking-wider lg:tracking-widest font-mono leading-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Client Testimonials
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 px-2"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Trusted by Businesses Worldwide
          </motion.p>
        </motion.div>

        {/* Testimonials Container */}
        <div className="relative flex items-center justify-center">
          {/* Left Brace */}
          <motion.div
            className="hidden lg:flex items-center justify-center flex-shrink-0 w-16 xl:w-24"
            variants={braceVariants}
          >
            <motion.span
              className="text-8xl xl:text-[13rem] translate-y-12 xl:translate-y-[180px] text-[#33E2B4] leading-none"
              animate={{
                rotateY: [0, 10, 0],
                transition: {
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                },
              }}
            >
              {'}'}
            </motion.span>
          </motion.div>

          {/* Testimonial Carousel Container */}
          <motion.div
            className="flex-1 overflow-hidden mx-4 lg:mx-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="relative h-[340px] sm:h-[300px] lg:h-[350px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  className="absolute inset-0 flex flex-col items-center justify-center px-2 sm:px-4 lg:px-8"
                  variants={testimonialVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {/* Testimonial Text */}
                  <motion.div
                    className="mb-6 sm:mb-8 lg:mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-4xl mx-auto px-2">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </motion.div>

                  {/* Client Information */}
                  <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 lg:space-x-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <motion.div
                      className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 border-[#33E2B4] flex items-center justify-center bg-gray-800"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <img
                        src={review.photo}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    {/* Client Details */}
                    <div className="text-center sm:text-left">
                      <p className="text-sm sm:text-base lg:text-lg font-semibold text-white">
                        {review.name}
                      </p>
                      <p className="text-xs sm:text-sm lg:text-base text-gray-400 mt-1">
                        {review.role}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Brace */}
          <motion.div
            className="hidden lg:flex items-center justify-center flex-shrink-0 w-16 xl:w-24"
            variants={braceVariants}
          >
            <motion.span
              className="text-8xl xl:text-[13rem] -translate-y-12 xl:-translate-y-[180px] text-[#33E2B4] leading-none"
              animate={{
                rotateY: [0, -10, 0],
                transition: {
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                },
              }}
            >
              {'{'}
            </motion.span>
          </motion.div>
        </div>

        {hasSeveral && (
          <>
            {/* Carousel Indicators */}
            <motion.div
              className="flex justify-center mt-8 sm:mt-10 lg:mt-12 space-x-2 sm:space-x-3"
              variants={indicatorVariants}
            >
              {REVIEWS.map((_, index) => (
                <motion.button
                  key={index}
                  className="group flex h-6 w-6 items-center justify-center"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show the review from ${REVIEWS[index].name}`}
                  aria-current={index === currentSlide}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.8 }}
                >
                  <span
                    className={`h-2 w-2 transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-[#00A77B] scale-110'
                        : 'bg-white group-hover:bg-gray-300'
                    }`}
                  />
                </motion.button>
              ))}
            </motion.div>

            {/* Navigation Arrows for Mobile */}
            <motion.div
              className="flex justify-center space-x-8 mt-6 sm:hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <motion.button
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
                }
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                aria-label="Previous testimonial"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ←
              </motion.button>
              <motion.button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % REVIEWS.length)}
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                aria-label="Next testimonial"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                →
              </motion.button>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
