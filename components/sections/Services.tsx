"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Palette, Sparkles, Waves, Crown, Star } from "lucide-react";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const services = [
    {
      icon: Scissors,
      title: "Precision Haircuts",
      description: "Expert cuts tailored to your face shape and lifestyle using AI analysis",
      price: "From $85",
      image: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    {
      icon: Palette,
      title: "Hair Coloring",
      description: "Custom color formulations with AI-powered shade matching",
      price: "From $120",
      image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    {
      icon: Crown,
      title: "Luxury Styling",
      description: "Professional styling for special events and occasions",
      price: "From $60",
      image: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    {
      icon: Sparkles,
      title: "Spa Treatments",
      description: "Rejuvenating facial and scalp treatments with premium products",
      price: "From $95",
      image: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    {
      icon: Waves,
      title: "Hair Extensions",
      description: "Natural-looking extensions matched to your hair using AI technology",
      price: "From $200",
      image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300",
    },
    {
      icon: Star,
      title: "Bridal Packages",
      description: "Complete wedding day beauty packages with trial sessions",
      price: "From $300",
      image: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=300",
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Our Premium{" "}
            <span className="bg-gradient-to-r from-salon-gold to-salon-dark-gold bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the perfect blend of artistry and technology with our comprehensive beauty services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-salon-gold/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-salon-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {service.price}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-salon-gold/10 rounded-lg group-hover:bg-salon-gold group-hover:text-white transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-salon-gold group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-salon-gold to-salon-dark-gold text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
