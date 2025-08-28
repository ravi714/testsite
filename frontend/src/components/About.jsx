import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Users, Award, Target } from "lucide-react";
import { statsApi } from "../services/api";

const About = () => {
  const [stats, setStats] = useState([
    { icon: Users, number: "150+", label: "Happy Clients" },
    { icon: Award, number: "200+", label: "Projects Completed" },
    { icon: Target, number: "98%", label: "Success Rate" },
    { icon: CheckCircle, number: "5+", label: "Years Experience" }
  ]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await statsApi.getStats();
        if (response.success && response.data) {
          const apiStats = response.data;
          setStats([
            { icon: Users, number: `${apiStats.clients}+`, label: "Happy Clients" },
            { icon: Award, number: `${apiStats.projects}+`, label: "Projects Completed" },
            { icon: Target, number: `${apiStats.success_rate}%`, label: "Success Rate" },
            { icon: CheckCircle, number: `${apiStats.experience}+`, label: "Years Experience" }
          ]);
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
        // Keep default stats if API fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const achievements = [
    "Award-winning design team with international recognition",
    "Proven track record of delivering projects on time and within budget",
    "Expertise across multiple industries and business sizes",
    "Commitment to cutting-edge technology and design trends"
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                About <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">Our Story</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We are a passionate team of designers and developers who believe that great design 
                has the power to transform businesses and create meaningful connections with audiences.
              </p>
              <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                Since our founding, we've been dedicated to pushing the boundaries of creative 
                excellence while delivering practical solutions that drive real business results. 
                Our collaborative approach ensures every project reflects our client's unique vision and goals.
              </p>
            </motion.div>

            {/* Achievements */}
            <motion.div
              className="space-y-4 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                >
                  <CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={20} />
                  <p className="text-gray-700 text-base">{achievement}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 + (index * 0.1) }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <motion.div
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="aspect-w-4 aspect-h-5 bg-gradient-to-br from-indigo-100 via-violet-100 to-pink-100 p-12 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 6, repeat: Infinity }}
                    >
                      <Users className="text-white" size={64} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Creative Team</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Passionate designers, developers, and strategists working together 
                      to create exceptional digital experiences that make a difference.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-8 -left-8 w-24 h-24 bg-pink-500/20 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-indigo-500/20 rounded-full blur-xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  rotate: [360, 180, 0],
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-1/2 -right-6 w-16 h-16 bg-violet-500/30 rounded-full blur-lg"
                animate={{
                  y: [0, -20, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;