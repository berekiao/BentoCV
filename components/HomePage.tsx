import React from 'react';
import {
  Menu,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import ChatInterface from './ChatInterface';
import { createBentoFromCVData } from '../services/storageService';
import { SiteData } from '../types';

interface HomePageProps {
  onStart?: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  const handleAnalysisComplete = (cvSiteData: SiteData) => {
    // Create a new bento from the generated CV data
    try {
      createBentoFromCVData(cvSiteData, `${cvSiteData.profile.name}'s CV`);
      // Navigation will happen automatically via onStartBuilder callback
    } catch (error) {
      console.error('Failed to create CV bento:', error);
    }
  };

  const handleStartBuilder = (cvSiteData?: SiteData) => {
    // If CV data is provided, it's already saved by handleAnalysisComplete
    // Just navigate to builder
    if (onStart) {
      onStart();
    }
  };

  return (
    <div className="text-slate-900 min-h-screen relative overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900 bg-[#FDFDFD]">
      {/* Grid Background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundSize: '40px 40px',
          backgroundImage:
            'linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)',
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
        }}
      />

      {/* Navbar */}
      <nav className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-emerald-100 rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300"></div>
            <div className="relative w-10 h-10 bg-emerald-950 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20 group-hover:scale-105 transition-transform duration-300">
              <div className="grid grid-cols-2 gap-0.5 w-5 h-5">
                <div className="bg-emerald-400/80 rounded-[1px]"></div>
                <div className="bg-white rounded-[1px]"></div>
                <div className="bg-white rounded-[1px]"></div>
                <div className="bg-emerald-400/80 rounded-[1px]"></div>
              </div>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 ml-1">BentoCV</span>
        </div>

        {/* Links */}
        {/* <div className="hidden md:flex items-center gap-8 text-sm text-slate-500 font-medium">
          <a href="#" className="hover:text-slate-900 transition-colors">
            Features
          </a>
          <a href="#" className="hover:text-slate-900 transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-slate-900 transition-colors">
            Use Cases
          </a>
          <a href="#" className="hover:text-slate-900 transition-colors">
            Resources
          </a>
          <a href="#" className="hover:text-slate-900 transition-colors">
            Contact
          </a>
        </div> */}

        {/* Auth */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Sign in
          </button>
          <button
            onClick={onStart}
            className="text-sm font-medium bg-emerald-950 text-white px-4 py-2 rounded-lg hover:bg-emerald-900 transition-colors shadow-lg shadow-emerald-900/10"
          >
            Get started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-slate-600">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Main Hero */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-16 pb-24 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="group inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full p-1 pr-4 shadow-sm hover:border-slate-300 transition-all mb-10"
        >
          <span className="bg-emerald-900 text-white text-xs font-medium px-2 py-0.5 rounded-full">
            New
          </span>
          <span className="text-sm text-slate-600 font-normal group-hover:text-slate-900">
            Explore the CV builder
          </span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
        </motion.a>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 leading-[1.1] mb-8"
        >
          Design Your Dream CV in 
          <br />
          <span className="inline-flex items-center gap-3 flex-wrap justify-center">
          Minutes Not Hours.
            {/* Styled Selection Box */}
            <div className="relative inline-block mx-2">
              {/* Dashed Border Box */}
              <div className="absolute -inset-2 border-2 border-dashed border-slate-300 rounded-lg pointer-events-none">
                {/* Resize Handles */}
                <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-slate-300"></div>
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-slate-300"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-slate-300"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-slate-300"></div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 bg-white px-1">
                  user_1
                </div>
              </div>
              {/* Custom Styled Text */}
              <span
                className="relative z-10 px-1 italic"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontVariationSettings: '"SOFT" 100',
                  WebkitTextStroke: '1.5px #064E3B',
                  color: '#E6FFFA',
                  textShadow: '2px 2px 0px #064E3B',
                }}
              >
                Start Free.
              </span>
            </div>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-500 max-w-2xl font-normal leading-relaxed mb-10"
        >
          Transform your career story into a stunning resume with AI-powered design and intuitive
          drag-and-drop editing.
        </motion.p>

        {/* CHAT INTERFACE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <ChatInterface
            onAnalysisComplete={handleAnalysisComplete}
            onStartBuilder={handleStartBuilder}
          />
        </motion.div>

        {/* Original Buttons (Secondary) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center opacity-80 hover:opacity-100 transition-opacity"
        >
          <button
            onClick={onStart}
            className="group bg-emerald-50 text-emerald-900 border border-emerald-200 hover:border-emerald-300 px-6 py-3 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2"
          >
            Start for free
            <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
          </button>
          <button className="bg-white text-slate-600 border border-slate-200 px-6 py-3 rounded-xl font-medium hover:bg-slate-50 hover:border-slate-300 transition-all shadow-[0_2px_10px_rgb(0,0,0,0.04)]">
            Book a Demo
          </button>
        </motion.div>
      </main>

      {/* Footer / Social Proof */}
      {/* <footer className="relative z-10 w-full border-t border-slate-100/50 bg-gradient-to-b from-transparent to-white/80 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-slate-500 mb-8">Trusted by the best</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-semibold text-xl text-slate-800">
              <Plane className="w-6 h-6" /> airplane
            </div>
            <div className="flex items-center gap-2 font-semibold text-xl text-slate-800">
              <div className="w-6 h-6 bg-slate-800 rounded-sm"></div> Railway
            </div>
            <div className="flex items-center gap-1 font-semibold text-xl text-slate-800">
              <span className="font-bold">Resend</span>
            </div>
            <div className="flex items-center gap-2 font-semibold text-xl text-slate-800">
              <div className="w-5 h-5 border-2 border-slate-800"></div> CodeSandbox
            </div>
            <div className="flex items-center gap-2 font-semibold text-xl text-slate-800">
              <div className="w-5 h-5 rounded-full border-4 border-slate-800 border-r-transparent rotate-45"></div>{' '}
              clerk
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default HomePage;

