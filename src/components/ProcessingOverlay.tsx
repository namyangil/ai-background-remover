'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ProcessingOverlayProps {
    progress: number;
}

export const ProcessingOverlay: React.FC<ProcessingOverlayProps> = ({ progress }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center glass bg-black/60 backdrop-blur-xl"
        >
            <div className="relative flex flex-col items-center max-w-md w-full px-6 text-center">
                {/* Animated Rings */}
                <div className="relative w-32 h-32 mb-10">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-t-2 border-neon-cyan rounded-full opacity-60 shadow-[0_0_20px_rgba(0,242,255,0.4)]"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-4 border-b-2 border-neon-purple rounded-full opacity-60 shadow-[0_0_20px_rgba(112,0,255,0.4)]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Loader2 className="w-10 h-10 text-white animate-spin" />
                    </div>
                </div>

                <h2 className="text-3xl font-bold mb-4 tracking-tighter text-white">
                    배경 제거 중...
                </h2>
                <p className="text-white/60 mb-8 max-w-xs">
                    WASM 모델을 로드하고 AI가 이미지를 분석하고 있습니다. 첫 실행 시 시간이 조금 더 걸릴 수 있습니다.
                </p>

                {/* Progress Bar Container */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                    <motion.div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink shadow-[0_0_15px_rgba(0,242,255,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                <div className="mt-4 flex justify-between w-full px-1">
                    <span className="text-xs uppercase tracking-widest text-white/30 font-bold">Progress</span>
                    <span className="text-xs font-mono text-neon-cyan">{Math.round(progress)}%</span>
                </div>
            </div>
        </motion.div>
    );
};
