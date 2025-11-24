'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface ImageHoverPreviewProps {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    onError?: () => void;
}

export const ImageHoverPreview: React.FC<ImageHoverPreviewProps> = ({
    src,
    alt,
    width,
    height,
    className,
    onError
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleMouseEnter = () => {
        if (imageRef.current) {
            const rect = imageRef.current.getBoundingClientRect();
            const previewSize = 280;
            const gap = 12;
            const padding = 16;

            let top = rect.top;
            let left = rect.right + gap;

            // Check if there's space on the right
            const spaceRight = window.innerWidth - rect.right;
            const spaceLeft = rect.left;
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;

            // Determine best position based on available space
            if (spaceRight >= previewSize + gap + padding) {
                // Position to the right
                left = rect.right + gap;
                top = rect.top;
            } else if (spaceLeft >= previewSize + gap + padding) {
                // Position to the left
                left = rect.left - previewSize - gap;
                top = rect.top;
            } else if (spaceBelow >= previewSize + gap + padding) {
                // Position below
                top = rect.bottom + gap;
                left = rect.left;
            } else if (spaceAbove >= previewSize + gap + padding) {
                // Position above
                top = rect.top - previewSize - gap;
                left = rect.left;
            } else {
                // Default: position to the right and adjust if needed
                left = rect.right + gap;
                top = rect.top;

                // Adjust if goes off right edge
                if (left + previewSize > window.innerWidth - padding) {
                    left = window.innerWidth - previewSize - padding;
                }
            }

            // Ensure doesn't go off top
            if (top < padding) {
                top = padding;
            }

            // Ensure doesn't go off bottom
            if (top + previewSize > window.innerHeight - padding) {
                top = window.innerHeight - previewSize - padding;
            }

            // Ensure doesn't go off left
            if (left < padding) {
                left = padding;
            }

            setPosition({ top, left });
        }
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <>
            <div
                ref={imageRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="relative cursor-pointer h-full w-full"
            >
                <Image
                    src={src}
                    alt={alt}
                    className={className}
                    width={width}
                    height={height}
                    onError={onError}
                    loading="eager"
                    priority
                />
            </div>

            {/* Preview Popup - Axiom-style positioning */}
            {isMounted && isHovered && (
                <div
                    className="fixed z-[9999] animate-in fade-in zoom-in-95 duration-150"
                    style={{
                        top: `${position.top}px`,
                        left: `${position.left}px`
                    }}
                >
                    {/* Card Container - Axiom style */}
                    <div className="relative rounded-md overflow-hidden border border-zinc-700/80 shadow-[0_8px_32px_rgba(0,0,0,0.6)] bg-zinc-900/95 backdrop-blur-sm">
                        {/* Main Image */}
                        <div className="relative w-[280px] h-[280px]">
                            <Image
                                src={src}
                                alt={alt}
                                width={280}
                                height={280}
                                className="object-cover w-full h-full"
                            />
                        </div>

                        {/* Reused Image Tokens Section */}
                        <div className="bg-black/90 p-3 border-t border-zinc-800">
                            <div className="text-xs text-zinc-500 mb-2">Reused Image Tokens (1)</div>

                            {/* Token Item */}
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 bg-zinc-800 rounded overflow-hidden flex-shrink-0">
                                    <Image
                                        src={src}
                                        alt="vault"
                                        width={32}
                                        height={32}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1">
                                        <span className="text-white text-xs font-medium">vault</span>
                                        <span className="text-emerald-500 text-xs">.tfmo</span>
                                    </div>
                                    <div className="text-zinc-500 text-[10px]">TX: 1fmo</div>
                                </div>
                                <div className="text-emerald-500 text-xs font-semibold">3.66K</div>
                            </div>

                            {/* Additional Token Item */}
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-zinc-800 rounded overflow-hidden flex-shrink-0">
                                    <Image
                                        src={src}
                                        alt="WW"
                                        width={32}
                                        height={32}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1">
                                        <span className="text-white text-xs font-medium">WW</span>
                                        <span className="text-zinc-500 text-xs">With What</span>
                                    </div>
                                    <div className="text-zinc-500 text-[10px]">TX: 2abc</div>
                                </div>
                                <div className="text-emerald-500 text-xs font-semibold">5.29K</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
