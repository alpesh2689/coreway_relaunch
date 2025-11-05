"use client";

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Achievement {
  text: string;
}

interface Project {
  id: number;
  title: string;
  client: string;
  tagline: string;
  whatWeDid: string;
  achievements: Achievement[];
  imageUrl: string;
  imageAlt: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI Dataset Delivery Platform',
    client: 'Enterprise Data Solutions',
    tagline: 'Built a secure, high-performance dataset platform with AI-driven metadata and multi-cloud delivery.',
    whatWeDid: 'Hybrid AWS + Wasabi + MinIO architecture with automated indexing and GPT-based metadata extraction.',
    achievements: [
      { text: '70% faster data delivery' },
      { text: 'Cross-region replication' },
      { text: '35% reduction in data costs' }
    ],
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920',
    imageAlt: 'AI Data Visualization Dashboard'
  },
  {
    id: 2,
    title: 'Smart IoT Lighting Dashboard',
    client: 'City Infrastructure',
    tagline: 'Developed an IoT control dashboard for city lighting systems with real-time monitoring.',
    whatWeDid: 'MQTT integration, grouped device control, and fault-tracking system.',
    achievements: [
      { text: '1,000+ devices monitored live' },
      { text: '80% manual work saved' },
      { text: 'Predictive fault detection added' }
    ],
    imageUrl: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1920',
    imageAlt: 'Smart City Lighting System'
  },
  {
    id: 3,
    title: 'Headless eCommerce Migration',
    client: 'Retail Innovation',
    tagline: 'Replatformed a legacy store to Laravel + Next.js with AI-powered recommendations.',
    whatWeDid: 'API-based architecture, Stripe partial payments, and improved checkout UX.',
    achievements: [
      { text: '3× faster site speed' },
      { text: '18% higher conversions' },
      { text: 'Simplified order management' }
    ],
    imageUrl: 'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=1920',
    imageAlt: 'Modern eCommerce Platform'
  },
  {
    id: 4,
    title: 'Workflow Automation Platform',
    client: 'Enterprise Operations',
    tagline: 'Engineered a no-code automation tool integrating GPT and REST APIs for enterprise use.',
    whatWeDid: 'Custom workflow builder, document parsing, and task scheduling system.',
    achievements: [
      { text: '200+ manual processes automated' },
      { text: '50% less operation time' },
      { text: 'Zero manual intervention required' }
    ],
    imageUrl: 'https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=1920',
    imageAlt: 'Workflow Automation Interface'
  }
];

export default function PortfolioHighlights() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[activeIndex];

  return (
    <section className="relative bg-gradient-to-b from-[#0E0918] via-[#1a1325] to-[#0E0918] py-16 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-4">
            <span className="text-xs font-medium text-gray-300">Our Work</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Portfolio Highlights
          </h2>
          <p className="text-base text-gray-400 max-w-2xl mx-auto">
            Real projects, real impact — see how we transform ideas into solutions
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={currentProject.imageUrl}
                  alt={currentProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              </div>

              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
                  <span className="text-sm font-medium text-gray-300">{currentProject.client}</span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {currentProject.title}
                </h3>

                <p className="text-lg text-gray-300 leading-relaxed">
                  {currentProject.tagline}
                </p>

                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    What We Did
                  </h4>
                  <p className="text-base text-gray-300 leading-relaxed">
                    {currentProject.whatWeDid}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    What We Achieved
                  </h4>
                  <div className="space-y-3">
                    {currentProject.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-base text-gray-300 font-medium">{achievement.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg transition-all duration-300 hover:bg-slate-100 hover:scale-105 shadow-lg">
                    View Case Study
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={handlePrev}
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all hover:scale-105"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            <div className="flex gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex ? 'w-8 bg-purple-500' : 'w-2 bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all hover:scale-105"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
