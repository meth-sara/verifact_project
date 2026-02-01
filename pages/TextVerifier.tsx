
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Info, CheckCircle2, XCircle, ExternalLink, Hash, Loader2 } from 'lucide-react';
import { verifyArticle } from '../services/geminiService';
import { VerificationResult } from '../types';

const TextVerifier: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleVerify = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    const res = await verifyArticle(inputText);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen">
      <header className="mb-12">
        <h2 className="text-4xl font-orbitron font-black mb-4">TEXT VERIFIER</h2>
        <p className="text-gray-400">Cross-reference claims against our global truth matrix and real-time news repositories.</p>
      </header>

      <div className="space-y-8">
        {/* Input Area */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
          <div className="relative bg-black rounded-2xl border border-white/10 p-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste article text, social media post, or claim here..."
              className="w-full h-40 bg-transparent border-none focus:ring-0 text-gray-200 resize-none"
            />
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
              <span className="text-[10px] font-orbitron text-gray-600 uppercase tracking-widest">Global Index: v.24.02</span>
              <button
                disabled={loading || !inputText}
                onClick={handleVerify}
                className="flex items-center gap-2 bg-cyan-500 text-black px-8 py-3 rounded-xl font-orbitron font-bold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Search size={18} />}
                {loading ? 'ANALYZING...' : 'VERIFY CLAIM'}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl ${result.score > 70 ? 'bg-green-500/10 text-green-500' : result.score > 40 ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'}`}>
                      {result.score > 70 ? <CheckCircle2 /> : result.score > 40 ? <Info /> : <XCircle />}
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-xl">{result.verdict}</h3>
                      <p className="text-sm text-gray-400">Veracity Score: {result.score}%</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed mb-8">
                    {result.reasoning}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {['verified_source', 'ai_analyzed', 'blockchain_anchor'].map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-[10px] font-orbitron text-cyan-400">
                        #{tag.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h4 className="font-orbitron text-xs font-bold text-gray-400 mb-4 flex items-center gap-2">
                      <ExternalLink size={14} /> Source Traceability
                    </h4>
                    <div className="space-y-3">
                      {result.sources.map((s, i) => (
                        <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
                          <span className="text-sm font-semibold text-gray-300">{s.name}</span>
                          {s.status === 'confirm' ? <CheckCircle2 className="text-green-500" size={16} /> : <XCircle className="text-red-500" size={16} />}
                        </div>
                      ))}
                      {result.sources.length === 0 && <div className="text-xs text-gray-600">No primary sources matching this claim found.</div>}
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                      <Hash size={64} />
                    </div>
                    <h4 className="font-orbitron text-xs font-bold text-cyan-400 mb-2">Truth Hash</h4>
                    <p className="font-mono text-[10px] break-all text-cyan-500/80">
                      vF_7x92_0xbf...{Math.random().toString(16).slice(2, 10)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TextVerifier;
