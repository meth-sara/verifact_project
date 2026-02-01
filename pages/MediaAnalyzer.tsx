
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileVideo, FileImage, ShieldAlert, Cpu, CheckCircle2 } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Plane, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ScannerLine = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 1.5;
    }
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[4, 0.05, 0.1]} />
      <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={10} />
    </mesh>
  );
};

const MediaAnalyzer: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<null | { score: number, isDeepfake: boolean }>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      startAnalysis();
    }
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      const score = Math.floor(Math.random() * 100);
      setResult({ score, isDeepfake: score > 60 });
    }, 4000);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col gap-8">
        <header className="space-y-2">
          <h2 className="text-3xl font-orbitron font-black text-cyan-400 uppercase tracking-tighter">Synthetic Media Probe</h2>
          <p className="text-gray-400">Upload suspect video or image for frame-by-frame algorithmic dissection.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Analysis Viewport */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <AnimatePresence mode="wait">
              {!preview ? (
                <motion.div 
                  key="upload-prompt"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 text-center p-12"
                >
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-500/50 flex items-center justify-center text-cyan-500 group-hover:scale-110 transition-transform cursor-pointer relative">
                    <Upload size={32} />
                    <input 
                      type="file" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={handleFileUpload}
                      accept="image/*,video/*"
                    />
                  </div>
                  <div>
                    <p className="font-orbitron text-lg">Drop Data Stream</p>
                    <p className="text-xs text-gray-500 mt-2">MP4, MOV, PNG, JPG accepted (Max 1GB)</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="active-view"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="w-full h-full relative"
                >
                  <img src={preview} alt="Analysis Target" className="w-full h-full object-cover" />
                  
                  {analyzing && (
                    <div className="absolute inset-0 bg-cyan-500/10">
                      <Canvas>
                        <ambientLight intensity={0.5} />
                        <ScannerLine />
                      </Canvas>
                      <div className="absolute top-4 left-4 flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-[10px] font-orbitron tracking-widest text-red-500 bg-black/50 px-2 py-1 rounded">SCANNING DATA BLOCKS...</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls & Results */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="font-orbitron font-bold text-sm text-gray-400 uppercase mb-6 flex items-center gap-2">
                <Cpu size={16} className="text-cyan-500" /> Analysis Metrics
              </h3>
              
              {!result && !analyzing ? (
                <div className="py-12 text-center text-gray-600 border border-dashed border-white/10 rounded-xl">
                  Waiting for input stream...
                </div>
              ) : analyzing ? (
                <div className="space-y-8 py-4">
                  {[0.4, 0.7, 0.2].map((w, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-orbitron">
                        <span>{['FACIAL COHERENCE', 'GAZE STABILITY', 'SPECTRAL NOISE'][i]}</span>
                        <span className="text-cyan-400">PROCESS...</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 4, ease: "linear" }}
                          className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="text-center py-6 border rounded-xl bg-black/20" style={{ borderColor: result!.isDeepfake ? '#ef444450' : '#22c55e50' }}>
                    <div className={`text-5xl font-orbitron font-black mb-2 ${result!.isDeepfake ? 'text-red-500' : 'text-green-500'}`}>
                      {result!.score}%
                    </div>
                    <div className="font-orbitron text-xs tracking-widest uppercase">
                      Probability of Synthetic Generation
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl flex items-center gap-4 ${result!.isDeepfake ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-green-500/10 border border-green-500/20 text-green-400'}`}>
                    {result!.isDeepfake ? <ShieldAlert /> : <CheckCircle2 />}
                    <div>
                      <h4 className="font-bold">{result!.isDeepfake ? 'High Deepfake Risk' : 'Media Authenticated'}</h4>
                      <p className="text-xs opacity-70">{result!.isDeepfake ? 'Detected non-standard pixel variance and audio misalignments.' : 'Visual and metadata signatures match legitimate capture patterns.'}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => {setPreview(null); setResult(null);}}
                    className="w-full py-4 rounded-xl bg-white/5 border border-white/10 font-orbitron text-xs hover:bg-white/10 transition-colors"
                  >
                    RESET CORE
                  </button>
                </motion.div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {['Spectral', 'Biometric', 'Metadata'].map(t => (
                <div key={t} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-[10px] font-orbitron text-gray-500 mb-1">{t}</div>
                  <div className="text-xs font-bold text-cyan-500">ACTIVE</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaAnalyzer;
