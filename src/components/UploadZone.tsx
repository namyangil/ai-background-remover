'use client';

import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
    onFileSelect: (file: File) => void;
    isProcessing: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, isProcessing }) => {
    const [isDragActive, setIsDragActive] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isProcessing) setIsDragActive(true);
    }, [isProcessing]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (isProcessing) return;

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                onFileSelect(file);
            }
        }
    }, [onFileSelect, isProcessing]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    }, [onFileSelect]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto"
        >
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                    "relative group cursor-pointer transition-all duration-500 rounded-3xl overflow-hidden glass aspect-square sm:aspect-video flex flex-col items-center justify-center border-2 border-dashed border-white/10",
                    isDragActive && "neon-border-cyan border-solid bg-white/5 scale-[1.02]",
                    isProcessing && "opacity-50 cursor-not-allowed"
                )}
            >
                <input
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                    onChange={handleFileInput}
                    disabled={isProcessing}
                    accept="image/*"
                />

                <div className="flex flex-col items-center gap-6 p-8 text-center">
                    <div className={cn(
                        "p-6 rounded-full glass group-hover:neon-border-cyan transition-all duration-500",
                        isDragActive && "neon-border-cyan scale-110"
                    )}>
                        <Upload className={cn(
                            "w-12 h-12 text-white/40 group-hover:text-neon-cyan transition-colors",
                            isDragActive && "text-neon-cyan"
                        )} />
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold tracking-tight text-white">
                            {isDragActive ? "여기에 놓으세요" : "이미지를 드래그하거나 클릭하세요"}
                        </h3>
                        <p className="text-white/40 text-sm max-w-xs mx-auto">
                            PNG, JPG, WebP 파일 지원
                            <br />
                            브라우저에서 직접 안전하게 처리됩니다.
                        </p>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-neon-cyan/20 rounded-tl-3xl -translate-x-1 -translate-y-1 transition-all duration-500 group-hover:border-neon-cyan/50" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-neon-purple/20 rounded-br-3xl translate-x-1 translate-y-1 transition-all duration-500 group-hover:border-neon-purple/50" />
            </div>
        </motion.div>
    );
};
