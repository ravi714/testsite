// Mock data for the design agency website
// This will be replaced with actual API calls when backend is implemented

export const mockData = {
  // Contact form submissions (stored temporarily in localStorage)
  contactSubmissions: [],
  
  // Company information
  companyInfo: {
    name: "DesignCraft",
    tagline: "Creative Design Agency",
    description: "We craft digital experiences that inspire and engage audiences worldwide.",
    email: "hello@designcraft.com",
    phone: "+1 (555) 123-4567",
    address: "123 Design Street, Creative City, CC 12345",
    founded: 2020,
    teamSize: 25
  },

  // Services data
  services: [
    {
      id: 1,
      title: "Brand Identity",
      description: "Create memorable brand identities that resonate with your audience and stand out in the market.",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Color Palette"],
      price: "Starting at $2,500",
      duration: "2-3 weeks"
    },
    {
      id: 2,
      title: "Web Design",
      description: "Beautiful, responsive websites that provide exceptional user experiences across all devices.",
      features: ["UI/UX Design", "Responsive Design", "Prototyping", "User Testing"],
      price: "Starting at $5,000",
      duration: "4-6 weeks"
    },
    {
      id: 3,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications with intuitive interfaces and smooth performance.",
      features: ["iOS Development", "Android Apps", "Cross-Platform", "App Store Optimization"],
      price: "Starting at $15,000",
      duration: "8-12 weeks"
    },
    {
      id: 4,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to grow your online presence and reach.",
      features: ["SEO Optimization", "Social Media", "Content Strategy", "Analytics"],
      price: "Starting at $3,000/month",
      duration: "Ongoing"
    },
    {
      id: 5,
      title: "Development",
      description: "Custom web and mobile development solutions built with cutting-edge technologies.",
      features: ["Frontend Development", "Backend Systems", "API Integration", "Performance Optimization"],
      price: "Starting at $8,000",
      duration: "6-10 weeks"
    },
    {
      id: 6,
      title: "Consulting",
      description: "Strategic consulting to help you make informed decisions about your digital transformation.",
      features: ["Strategy Planning", "Tech Consulting", "UX Audit", "Performance Review"],
      price: "Starting at $200/hour",
      duration: "Flexible"
    }
  ],

  // Team members
  team: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Creative Director",
      bio: "10+ years of experience in brand design and creative strategy.",
      image: null,
      social: {
        linkedin: "#",
        twitter: "#",
        behance: "#"
      }
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Lead Developer",
      bio: "Full-stack developer passionate about creating amazing user experiences.",
      image: null,
      social: {
        linkedin: "#",
        github: "#",
        twitter: "#"
      }
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX/UI Designer",
      bio: "Expert in user-centered design with a focus on accessibility and usability.",
      image: null,
      social: {
        linkedin: "#",
        dribbble: "#",
        instagram: "#"
      }
    }
  ],

  // Portfolio projects
  portfolio: [
    {
      id: 1,
      title: "E-commerce Platform Redesign",
      category: "Web Design",
      description: "Complete redesign of an e-commerce platform resulting in 40% increase in conversion rates.",
      image: null,
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      client: "RetailCorp",
      year: 2024
    },
    {
      id: 2,
      title: "Healthcare Mobile App",
      category: "Mobile App",
      description: "Patient management app with telemedicine capabilities for healthcare providers.",
      image: null,
      technologies: ["React Native", "Firebase", "WebRTC"],
      client: "MediCare Solutions",
      year: 2024
    },
    {
      id: 3,
      title: "Financial Services Rebrand",
      category: "Brand Identity",
      description: "Complete brand overhaul for a financial services company targeting millennials.",
      image: null,
      technologies: ["Adobe Creative Suite", "Figma"],
      client: "FinTech Innovations",
      year: 2023
    }
  ],

  // Statistics
  stats: [
    { label: "Happy Clients", value: 150, icon: "users" },
    { label: "Projects Completed", value: 200, icon: "award" },
    { label: "Success Rate", value: 98, suffix: "%", icon: "target" },
    { label: "Years Experience", value: 5, suffix: "+", icon: "check-circle" }
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "David Wilson",
      role: "CEO, TechStart Inc.",
      content: "DesignCraft transformed our brand completely. The new identity perfectly captures our vision and has helped us stand out in a competitive market.",
      rating: 5,
      image: null
    },
    {
      id: 2,
      name: "Lisa Thompson",
      role: "Marketing Director, GrowthCo",
      content: "Working with DesignCraft was a game-changer. Their web design not only looks amazing but also significantly improved our user engagement and conversion rates.",
      rating: 5,
      image: null
    },
    {
      id: 3,
      name: "James Rodriguez",
      role: "Founder, InnovateLabs",
      content: "The mobile app they developed exceeded our expectations. The user experience is seamless, and our customers love the intuitive interface.",
      rating: 5,
      image: null
    }
  ],

  // FAQ
  faq: [
    {
      id: 1,
      question: "How long does a typical project take?",
      answer: "Project timelines vary depending on scope and complexity. Simple branding projects can take 2-3 weeks, while complex web applications may require 8-12 weeks. We'll provide a detailed timeline during our initial consultation."
    },
    {
      id: 2,
      question: "Do you work with startups?",
      answer: "Absolutely! We love working with startups and understand their unique challenges. We offer flexible pricing and can often work within startup budgets while delivering exceptional results."
    },
    {
      id: 3,
      question: "What's included in your web design service?",
      answer: "Our web design service includes UI/UX design, responsive development, content management system setup, SEO optimization, and post-launch support. We also provide training on how to manage your new website."
    },
    {
      id: 4,
      question: "Can you help with ongoing maintenance?",
      answer: "Yes, we offer ongoing maintenance and support packages to keep your website or application running smoothly. This includes updates, security monitoring, performance optimization, and technical support."
    }
  ]
};

// Local storage utilities for mock data
export const mockStorage = {
  // Save contact form submission
  saveContactSubmission: (formData) => {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    const newSubmission = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString(),
      status: 'new'
    };
    submissions.push(newSubmission);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    return newSubmission;
  },

  // Get all contact submissions
  getContactSubmissions: () => {
    return JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
  },

  // Clear all mock data
  clearAllData: () => {
    localStorage.removeItem('contactSubmissions');
  }
};