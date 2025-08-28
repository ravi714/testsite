import React from "react";
import { motion } from "framer-motion";
import { Palette, Monitor, Smartphone, Zap, Globe, Code } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: "Brand Identity",
      description: "Create memorable brand identities that resonate with your audience and stand out in the market.",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Color Palette"]
    },
    {
      icon: Monitor,
      title: "Web Design",
      description: "Beautiful, responsive websites that provide exceptional user experiences across all devices.",
      features: ["UI/UX Design", "Responsive Design", "Prototyping", "User Testing"]
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications with intuitive interfaces and smooth performance.",
      features: ["iOS Development", "Android Apps", "Cross-Platform", "App Store Optimization"]
    },
    {
      icon: Globe,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to grow your online presence and reach.",
      features: ["SEO Optimization", "Social Media", "Content Strategy", "Analytics"]
    },
    {
      icon: Code,
      title: "Development",
      description: "Custom web and mobile development solutions built with cutting-edge technologies.",
      features: ["Frontend Development", "Backend Systems", "API Integration", "Performance Optimization"]
    },
    {
      icon: Zap,
      title: "Consulting",
      description: "Strategic consulting to help you make informed decisions about your digital transformation.",
      features: ["Strategy Planning", "Tech Consulting", "UX Audit", "Performance Review"]
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive digital solutions to help your business thrive in the modern world
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-50/50 group-hover:from-indigo-50/50 group-hover:to-violet-50/50">
                <CardHeader className="text-center pb-4">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center group-hover:from-violet-500 group-hover:to-pink-500 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <service.icon className="text-white" size={32} />
                  </motion.div>
                  <CardTitle className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 mb-6 text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <motion.div
                        key={feature}
                        className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full inline-block mr-2 mb-2 group-hover:bg-indigo-100 group-hover:text-indigo-700 transition-all duration-300"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (index * 0.1) + (idx * 0.05) }}
                      >
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.button
            onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
            className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-violet-500 hover:to-pink-500 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;