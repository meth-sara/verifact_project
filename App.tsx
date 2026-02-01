
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MediaAnalyzer from './pages/MediaAnalyzer';
import TextVerifier from './pages/TextVerifier';
import ExtensionDemo from './pages/ExtensionDemo';
import Quiz from './pages/Quiz';

const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center font-orbitron text-cyan-500 animate-pulse">SYNCHRONIZING TRUTH MATRIX...</div>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="media" element={<MediaAnalyzer />} />
          <Route path="text" element={<TextVerifier />} />
          <Route path="extension" element={<ExtensionDemo />} />
          <Route path="quiz" element={<Quiz />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
