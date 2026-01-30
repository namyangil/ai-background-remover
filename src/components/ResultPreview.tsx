'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, RefreshCw, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResultPreviewProps {
    originalUrl: string;
    processedUrl: string;
    onReset: () => void;
    onDownload: () => void;
}

export const ResultPreview: React.FC<ResultPreviewProps> = ({
    originalUrl,
    processedUrl,
    onReset,
    onDownload
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-5xl mx-auto space-y-8"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                {/* Original Image */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 px-2">
                        <Layers className="w-4 h-4 text-white/40" />
                        <span className="text-xs uppercase tracking-widest text-white/40 font-bold">Original</span>
                    </div>
                    <div className="relative group rounded-3xl overflow-hidden glass border border-white/10 aspect-square flex items-center justify-center p-4">
                        <img
                            src={originalUrl}
                            alt="Original"
                            className="max-w-full max-h-full object-contain rounded-xl"
                        />
                    </div>
                </div>

                {/* Processed Image */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 px-2">
                        <Layers className="w-4 h-4 text-neon-cyan" />
                        <span className="text-xs uppercase tracking-widest text-neon-cyan font-bold">Result (No Background)</span>
                    </div>
                    <div className="relative group rounded-3xl overflow-hidden glass border neon-border-cyan aspect-square flex items-center justify-center p-4 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat">
                        {/* Checkerboard pattern simulation */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_0)] [background-size:20px_20px]" />

                        <img
                            src={processedUrl}
                            alt="Removed Background"
                            className="max-w-full max-h-full object-contain drop-shadow-[0_0_30px_rgba(0,242,255,0.3)]"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                    onClick={onReset}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl glass glass-hover text-white/60 hover:text-white transition-all font-medium"
                >
                    <RefreshCw className="w-5 h-5" />
                    다른 이미지 시도
                </button>

                <button
                    onClick={onDownload}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-white text-black hover:bg-neon-cyan hover:shadow-[0_0_30px_rgba(0,242,255,0.5)] transition-all font-bold group"
                >
                    <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    투명 배경 다운로드
                </button>
            </div>
        </motion.div>
    );
};
