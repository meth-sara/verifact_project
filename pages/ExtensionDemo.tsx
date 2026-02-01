
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertCircle, HelpCircle, MessageSquare, Repeat2, Heart, Share } from 'lucide-react';
import { MOCK_FEED } from '../constants';

const VeriBadge: React.FC<{ status: 'verified' | 'warning' | 'fake' }> = ({ status }) => {
  const config = {
    verified: { icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30', label: 'Verified Truth' },
    warning: { icon: HelpCircle, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', label: 'Unverified Claim' },
    fake: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30', label: 'Misinformation' }
  }[status];

  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${config.bg} ${config.border} ${config.color} text-[10px] font-orbitron font-bold group-hover:scale-110 transition-transform cursor-help shadow-lg`}>
      <Icon size={12} />
      <span>{config.label}</span>
    </div>
  );
};

const SocialCard: React.FC<{ post: any }> = ({ post }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className={`p-6 rounded-2xl bg-white/5 border border-white/10 group transition-all hover:bg-white/[0.07] ${post.status === 'fake' ? 'border-red-500/30' : ''}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/20" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold">@{post.author}</span>
              <VeriBadge status={post.status} />
            </div>
            <span className="text-xs text-gray-500">{post.time}</span>
          </div>
        </div>
      </div>
      
      <p className={`text-lg mb-6 leading-relaxed ${post.status === 'fake' ? 'text-gray-400 italic' : 'text-gray-200'}`}>
        {post.content}
      </p>

      {post.status === 'fake' && (
        <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3 text-xs text-red-400">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <p>This content has been flagged by VeriFact AI as having high probability of orchestrated misinformation. Independent fact-checkers refute these claims.</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-white/5 text-gray-500">
        <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
          <MessageSquare size={18} /> <span className="text-xs">24</span>
        </button>
        <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
          <Repeat2 size={18} /> <span className="text-xs">12</span>
        </button>
        <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
          <Heart size={18} /> <span className="text-xs">156</span>
        </button>
        <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
          <Share size={18} />
        </button>
      </div>
    </motion.div>
  );
};

const ExtensionDemo: React.FC = () => {
  return (
    <div className="p-8 max-w-2xl mx-auto min-h-screen">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6 font-orbitron text-xs">
          <ShieldCheck size={16} /> LIVE SIMULATION
        </div>
        <h2 className="text-4xl font-orbitron font-black mb-4">BROWSER GUARD</h2>
        <p className="text-gray-400">Preview how our real-time truth engine integrates directly into your social media experience.</p>
      </header>

      <div className="space-y-8">
        {MOCK_FEED.map(post => (
          <SocialCard key={post.id} post={post} />
        ))}

        <div className="text-center py-12">
          <button className="px-12 py-4 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-orbitron font-bold text-sm shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 transition-all">
            INSTALL EXTENSION NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExtensionDemo;
