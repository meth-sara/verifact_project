
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, XCircle, Trophy, RefreshCw } from 'lucide-react';

const QUIZ_DATA = [
  {
    image: 'https://picsum.photos/seed/face1/600/400',
    isFake: true,
    reason: 'Deepfake. Note the asymmetrical reflections in the pupils and the "glitch" near the jawline.'
  },
  {
    image: 'https://picsum.photos/seed/city/600/400',
    isFake: false,
    reason: 'Verified Capture. High-resolution textures and consistent shadow mapping verified by satellite data.'
  },
  {
    image: 'https://picsum.photos/seed/tech/600/400',
    isFake: true,
    reason: 'AI Generated. Text on the background screen contains nonsensical characters characteristic of early generative models.'
  }
];

const Quiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (ans: boolean) => {
    setSelectedAnswer(ans);
    if (ans === QUIZ_DATA[currentIdx].isFake) {
      setScore(prev => prev + 1);
    }
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < QUIZ_DATA.length) {
      setCurrentIdx(currentIdx + 1);
      setShowResult(false);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl text-center"
        >
          <div className="w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={40} />
          </div>
          <h3 className="text-3xl font-orbitron font-bold mb-2">TRAINING COMPLETE</h3>
          <p className="text-gray-400 mb-8">Your accuracy in detecting synthetic media is currently at {Math.round((score / QUIZ_DATA.length) * 100)}%.</p>
          <div className="text-5xl font-orbitron font-black text-cyan-400 mb-12">
            {score} / {QUIZ_DATA.length}
          </div>
          <button 
            onClick={() => {
              setFinished(false);
              setCurrentIdx(0);
              setScore(0);
              setShowResult(false);
              setSelectedAnswer(null);
            }}
            className="w-full py-4 rounded-xl bg-cyan-500 text-black font-orbitron font-bold hover:bg-cyan-400 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw size={18} /> RETRAIN NEURAL PATHS
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-orbitron font-black text-purple-400">PERCEPTION TRAINER</h2>
          <p className="text-gray-400 mt-2">Can you spot the synthetic intrusion in these digital captures?</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-orbitron text-gray-500 block mb-1 uppercase tracking-widest">Progress</span>
          <div className="flex gap-1">
            {QUIZ_DATA.map((_, i) => (
              <div key={i} className={`h-1 w-8 rounded-full ${i <= currentIdx ? 'bg-purple-500' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative aspect-[3/2] rounded-3xl overflow-hidden border border-white/10 bg-black/50">
          <img 
            src={QUIZ_DATA[currentIdx].image} 
            alt="Synthetic or Real?" 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
          />
          <div className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 backdrop-blur-md text-white/50">
            <Brain size={20} />
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6">
          {!showResult ? (
            <>
              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(false)}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left group hover:border-green-500/50 transition-all"
              >
                <div className="font-orbitron text-xs text-gray-500 mb-2 uppercase tracking-widest group-hover:text-green-500">Classification A</div>
                <div className="text-xl font-bold flex items-center justify-between">
                  Legitimate Media <CheckCircle2 className="opacity-0 group-hover:opacity-100 transition-opacity text-green-500" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(true)}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left group hover:border-red-500/50 transition-all"
              >
                <div className="font-orbitron text-xs text-gray-500 mb-2 uppercase tracking-widest group-hover:text-red-500">Classification B</div>
                <div className="text-xl font-bold flex items-center justify-between">
                  Deepfake / Synthetic <XCircle className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
                </div>
              </motion.button>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-8 rounded-3xl border ${selectedAnswer === QUIZ_DATA[currentIdx].isFake ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}
            >
              <div className="flex items-center gap-4 mb-4">
                {selectedAnswer === QUIZ_DATA[currentIdx].isFake ? (
                  <CheckCircle2 className="text-green-500" size={32} />
                ) : (
                  <XCircle className="text-red-500" size={32} />
                )}
                <h3 className="text-2xl font-orbitron font-bold uppercase">
                  {selectedAnswer === QUIZ_DATA[currentIdx].isFake ? 'Target Identified' : 'Detection Failure'}
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-8">
                {QUIZ_DATA[currentIdx].reason}
              </p>
              <button
                onClick={nextQuestion}
                className="w-full py-4 rounded-xl bg-white/10 border border-white/20 font-orbitron font-bold hover:bg-white/20 transition-all uppercase tracking-widest"
              >
                Proceed to Next Scan
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
