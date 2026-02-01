
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Users, TrendingUp, AlertCircle } from 'lucide-react';
import HolographicCore from '../components/3d/HolographicCore';
import BackgroundParticles from '../components/3d/BackgroundParticles';
import { DASHBOARD_STATS } from '../constants';

const StatCard: React.FC<{ stat: any, index: number }> = ({ stat, index }) => {
  const Icon = { Zap, ShieldCheck, Users, TrendingUp }[stat.icon] || AlertCircle;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={80} />
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Icon size={20} />
          </div>
          <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-orbitron font-bold">{stat.value}</span>
          <span className="text-xs text-green-400 font-bold">{stat.trend}</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1 bg-cyan-500/50 w-0 group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
};

const Dashboard: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <BackgroundParticles />
            <ambientLight intensity={0.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 p-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center gap-12 py-12">
          <div className="lg:w-1/2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-orbitron tracking-widest uppercase"
            >
              Neural Truth Protocol v3.1
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-orbitron font-black leading-tight tracking-tighter"
            >
              RECLAIMING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">REALITY</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-400 max-w-md leading-relaxed"
            >
              Next-generation autonomous detection for deepfakes, synthetic media, and orchestrated misinformation campaigns.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-4"
            >
              <button className="px-8 py-4 rounded-full bg-cyan-500 text-black font-orbitron font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                INITIALIZE SCAN
              </button>
              <button className="px-8 py-4 rounded-full border border-white/20 font-orbitron font-bold hover:bg-white/10 transition-colors">
                VIEW LOGS
              </button>
            </motion.div>
          </div>

          <div className="lg:w-1/2 h-[400px] lg:h-[600px] w-full relative">
            <Canvas camera={{ position: [0, 0, 4] }}>
              <Suspense fallback={null}>
                <HolographicCore />
                <ambientLight intensity={0.5} />
              </Suspense>
            </Canvas>
            {/* Pulsing indicator */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-[300px] h-[300px] rounded-full border border-cyan-500/20 animate-ping opacity-20" />
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {DASHBOARD_STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </section>

        {/* Alert Zone */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 p-8 rounded-2xl bg-red-500/5 border border-red-500/20 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="w-16 h-16 rounded-xl bg-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0 animate-pulse">
            <AlertCircle size={32} />
          </div>
          <div>
            <h3 className="text-xl font-orbitron font-bold text-red-400 mb-2">High-Risk Activity Detected</h3>
            <p className="text-gray-400">Coordinated bot activity identified originating from Sector 7-G. Accuracy of incoming social media streams currently degraded by 4%.</p>
          </div>
          <button className="ml-auto px-6 py-3 rounded-xl border border-red-500/40 text-red-400 font-orbitron text-sm hover:bg-red-500/10 transition-all uppercase font-bold tracking-widest">
            Enforce Filter
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
