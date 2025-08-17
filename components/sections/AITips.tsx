"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Lightbulb, Heart, Sun, Moon, Droplets } from "lucide-react";

const AITips = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const tips = [
    {
      icon: Sun,
      title: "Morning Hair Care",
      tip: "Start your day with a silk pillowcase to reduce friction and maintain your hairstyle overnight.",
      category: "Daily Care",
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      icon: Droplets,
      title: "Hydration Boost",
      tip: "Deep condition your hair weekly with natural oils for optimal moisture and shine.",
      category: "Treatment",
      gradient: "from-blue-400 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Scalp Health",
      tip: "Massage your scalp for 5 minutes daily to improve blood circulation and hair growth.",
      category: "Wellness",
      gradient: "from-pink-400 to-rose-500",
    },
    {
      icon: Moon,
      title: "Night Routine",
      tip: "Braid your hair loosely before bed to prevent tangles and breakage while you sleep.",
      category: "Night Care",
      gradient: "from-purple-400 to-indigo-500",
    },
    {
      icon: Sparkles,
      title: "Color Protection",
      tip: "Use UV protection sprays to prevent color fading and maintain vibrant tones longer.",
      category: "Color Care",
      gradient: "from-salon-gold to-salon-dark-gold",
    },
    {
      icon: Lightbulb,
      title: "Styling Secret",
      tip: "Apply heat protectant before styling to prevent damage and maintain hair health.",
      category: "Styling",
      gradient: "from-green-400 to-emerald-500",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-salon-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-salon-gold/10 px-4 py-2 rounded-full text-salon-dark-gold font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Insights</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Personalized Beauty{" "}
            <span className="bg-gradient-to-r from-salon-gold to-salon-dark-gold bg-clip-text text-transparent">
              Tips & Tricks
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI-curated beauty recommendations tailored to your unique hair type and lifestyle
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 50, rotate: -5 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 50, rotate: -5 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: 2, scale: 1.03 }}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-salon-gold/10 relative overflow-hidden"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${tip.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              ></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${tip.gradient} text-white shadow-lg`}>
                    <tip.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-salon-gold uppercase tracking-wider mb-1">
                      {tip.category}
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">{tip.title}</h3>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed">{tip.tip}</p>

                {/* Hover indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Sparkles className="w-5 h-5 text-salon-gold" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA for more tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">Want personalized recommendations from our expert stylists?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-salon-gold to-salon-dark-gold text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <Sparkles className="w-5 h-5" />
            Get My Beauty Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AITips;
