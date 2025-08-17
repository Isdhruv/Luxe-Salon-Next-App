"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Sparkles, Heart } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    { icon: Users, number: "10,000+", label: "Happy Clients" },
    { icon: Award, number: "15+", label: "Years Experience" },
    { icon: Sparkles, number: "50+", label: "Premium Services" },
    { icon: Heart, number: "98%", label: "Satisfaction Rate" },
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional salon interior"
                className="w-full rounded-2xl shadow-2xl"
              />

              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-salon-gold/10 to-transparent rounded-2xl"></div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-salon-gold/20"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-salon-gold mb-1">AI-Powered</div>
                  <div className="text-sm text-gray-600">Beauty Recommendations</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                Where Artistry Meets{" "}
                <span className="bg-gradient-to-r from-salon-gold to-salon-dark-gold bg-clip-text text-transparent">
                  Excellence
                </span>
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At Luxe Salon, we believe that true beauty comes from understanding each client's unique style and
                personality. Our master stylists bring years of expertise and artistic vision to create looks that
                enhance your natural beauty.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                From precision cuts to stunning color transformations, we use premium products and proven techniques to
                deliver exceptional results that make you look and feel your absolute best.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-salon-cream border border-salon-gold/10"
                >
                  <stat.icon className="w-8 h-8 text-salon-gold mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-800 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
