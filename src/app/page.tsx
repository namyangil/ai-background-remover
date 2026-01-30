'use client';

import React, { useState, useCallback } from 'react';
import { removeBackground, Config } from '@imgly/background-removal';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { UploadZone } from '@/components/UploadZone';
import { ProcessingOverlay } from '@/components/ProcessingOverlay';
import { ResultPreview } from '@/components/ResultPreview';

export default function Home() {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = useCallback(async (file: File) => {
    setIsProcessing(true);
    setProgress(0);

    // Create local URL for preview
    const localUrl = URL.createObjectURL(file);
    setOriginalUrl(localUrl);

    try {
      const config: Config = {
        progress: (key, current, total) => {
          // Calculate overall progress based on status keys
          const percentage = (current / total) * 100;
          setProgress(percentage);
        },
        output: {
          format: 'image/png',
          quality: 1.0,
        },
        model: 'isnet_fp16'
      };

      const resultBlob = await removeBackground(file, config);
      const resultUrl = URL.createObjectURL(resultBlob);
      setProcessedUrl(resultUrl);
    } catch (error) {
      console.error('Background removal failed:', error);
      alert('배경 제거 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleReset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setOriginalUrl(null);
    setProcessedUrl(null);
    setProgress(0);
  };

  const handleDownload = () => {
    if (!processedUrl) return;
    const link = document.createElement('a');
    link.href = processedUrl;
    link.download = 'removed-background.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-neon-cyan selection:text-black">
      {/* Background Grid Decoration */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(112,0,255,0.05),transparent_70%)] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 pt-20 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-neon-cyan/30 text-neon-cyan text-sm font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles className="w-4 h-4" />
            AI Powered
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40"
          >
            AI Background Remover
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/40 max-w-2xl mx-auto"
          >
            클릭 한 번으로 투명한 배경을 만드세요.
            <br />
            모든 처리는 브라우저에서 안전하게 이루어집니다.
          </motion.p>
        </div>
      </header>

      {/* Main Content */}
      <section className="relative z-10 px-6 pb-32">
        <AnimatePresence mode="wait">
          {!processedUrl ? (
            <UploadZone
              key="upload"
              onFileSelect={handleFileSelect}
              isProcessing={isProcessing}
            />
          ) : (
            <ResultPreview
              key="result"
              originalUrl={originalUrl!}
              processedUrl={processedUrl}
              onReset={handleReset}
              onDownload={handleDownload}
            />
          )}
        </AnimatePresence>

        {/* Features Info */}
        {!processedUrl && !isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
          >
            <div className="flex flex-col items-center text-center space-y-3 p-6 glass rounded-2xl">
              <div className="p-3 rounded-xl bg-neon-cyan/10 text-neon-cyan">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg">Fast Processing</h4>
              <p className="text-sm text-white/40">수 초 내에 완성되는 자동 배경 제거.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 glass rounded-2xl">
              <div className="p-3 rounded-xl bg-neon-purple/10 text-neon-purple">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg">Privacy First</h4>
              <p className="text-sm text-white/40">이미지가 서버로 전송되지 않습니다.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 glass rounded-2xl">
              <div className="p-3 rounded-xl bg-neon-pink/10 text-neon-pink">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg">High Quality</h4>
              <p className="text-sm text-white/40">AI가 머리카락까지 정교하게 감지합니다.</p>
            </div>
          </motion.div>
        )}
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center font-black text-black text-xs">
              AG
            </div>
            <span className="font-bold tracking-tighter text-lg">Antigravity</span>
          </div>

          <div className="text-white/20 text-sm font-medium">
            Copyleft by <span className="text-white/40 hover:text-neon-cyan transition-colors cursor-pointer">twone</span>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <AnimatePresence>
        {isProcessing && (
          <ProcessingOverlay progress={progress} />
        )}
      </AnimatePresence>
    </main>
  );
}
