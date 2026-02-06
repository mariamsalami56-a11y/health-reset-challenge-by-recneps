import React from 'react';
import { Smartphone, Users, Leaf, BookOpen } from 'lucide-react';
import { FeatureCard } from '../types';

const SERVICES: FeatureCard[] = [
  {
    title: "Track Your Progress",
    description: "Stay consistent with our Habit Tracker App — log daily actions and see personalized reports.",
    icon: <Smartphone className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Connect & Grow",
    description: "Join a dedicated group designed for accountability, encouragement, and shared success.",
    icon: <Users className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Experience Wellness",
    description: "Take part in exclusive activities that blend fitness, mindfulness, and lifestyle reset.",
    icon: <Leaf className="w-5 h-5 text-white" />,
    // Updated to a reliable high-quality image of a Black woman training/wellness
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Learn & Reset",
    description: "Access guided resources on nutrition, discipline, and sustainable healthy living.",
    icon: <BookOpen className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1000"
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4 uppercase">
            The <span className="text-brand-accent">PREMIUM ACCESS</span>
          </h2>
          <p className="text-brand-muted max-w-xl text-lg">
            A complete system designed to help you build discipline and reset your health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl bg-brand-card border border-white/5 hover:border-brand-accent/50 transition-all duration-300 flex flex-col"
            >
              {/* Image Header */}
              <div className="h-40 overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20 w-8 h-8 bg-brand-accent/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  {service.icon}
                </div>
              </div>
                
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;