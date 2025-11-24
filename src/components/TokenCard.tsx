import React, { memo, useState, useEffect } from 'react';
import { TokenData } from '@/types';
import { formatCurrency, formatTimeAgo, cn } from '@/utils/utils';
import { Shield, Globe, Search, Users, Rocket, Copy, Zap, Leaf, Lock, EyeOff, FlagOff, TouchpadOff, ShieldCheck, ChevronRight, DollarSign, Heart, Star, Link2, Edit3, TrendingUp, TrendingDown, Flame, ChevronUp, ChevronDown as ChevronDownIcon } from 'lucide-react';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { ImageHoverPreview } from './ImageHoverPreview';
import { useRouter } from 'next/navigation';

interface TokenCardProps {
    token: TokenData;
    conversionActive?: boolean;
}

const StatBadge = ({ text, variant }: { text: string, variant: string }) => {
    let bg = "bg-zinc-800/50";
    let textCol = "text-zinc-400";

    if (variant === 'success') { bg = "bg-emerald-500/10"; textCol = "text-emerald-500"; }
    if (variant === 'danger') { bg = "bg-rose-500/10"; textCol = "text-rose-500"; }
    if (variant === 'info') { bg = "bg-blue-500/10"; textCol = "text-blue-400"; }

    return (
        <span className={cn("px-1.5 py-[2px] rounded-[3px] text-[9px] font-medium whitespace-nowrap flex-shrink-0", bg, textCol)}>
            {text}
        </span>
    );
};


const ICONS = [Leaf, Rocket, ShieldCheck, Zap];

function pickIndex(id: string, max: number) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < id.length; i++) {
        h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0;
    }
    return h % max;
}

const BORDER_PALETTES = [
    { bg: 'bg-rose-500/80', ring: 'ring-rose-500/40', border: 'border-rose-500' },
    { bg: 'bg-emerald-500/80', ring: 'ring-emerald-500/40', border: 'border-emerald-500' },
    { bg: 'bg-blue-400/70', ring: 'ring-blue-400/30', border: 'border-blue-400' },
    { bg: 'bg-amber-400/70', ring: 'ring-amber-400/30', border: 'border-amber-400' },
    { bg: 'bg-violet-500/70', ring: 'ring-violet-500/30', border: 'border-violet-500' },
];

function stableHashToIndex(id: string, max: number) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < id.length; i++) {
        h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0;
    }
    return h % max;
}

export const TokenCard: React.FC<TokenCardProps> = memo(({ token, conversionActive }) => {
    const router = useRouter();
    const metricSize = useSelector((state: RootState) => state.displaySettings.metricSize);
    const palette = BORDER_PALETTES[pickIndex(token.id || token.symbol || 'default', BORDER_PALETTES.length)];

    const isLarge = metricSize === 'large';
    const isNew = token.status === 'new';
    const isMigrated = token.status === 'migrated';

    const holderScale = 0.9 + (token.holders / 1000) * 0.2;

    const [timeAgo, setTimeAgo] = useState(formatTimeAgo(token.createdAt));
    const [imgError, setImgError] = useState(false);
    const [solanaError, setSolanaError] = useState(false);

    const iconIdx = pickIndex(token.id || token.symbol || 'fallback', ICONS.length);
    const Icon = ICONS[iconIdx];

    const handleCardClick = () => {
        window.open(`/trade/${token.id}`, '_blank');
    };

    useEffect(() => {
        const update = () => setTimeAgo(formatTimeAgo(token.createdAt));

        const age = Date.now() - token.createdAt;
        const intervalMs = age < 60000 ? 1000 : 60000;

        const interval = setInterval(update, intervalMs);
        return () => clearInterval(interval);
    }, [token.createdAt]);




    return (
        <div
            onClick={handleCardClick}
            className={cn(
                "group relative flex gap-3 px-3 py-2.5 bg-zinc-950/40 hover:bg-zinc-900/50 border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-200 w-full overflow-hidden cursor-pointer rounded-lg",
                conversionActive && "bg-zinc-900/20"
            )}
        >

            {/* Token Image with Status Dot and Colored Border */}
            <div className="relative shrink-0">
                {/* Outer colored border/glow */}
                <div className={cn(
                    "rounded-lg p-[2px]",
                    isNew ? "bg-gradient-to-br from-emerald-500/60 to-emerald-600/40" :
                    isMigrated ? "bg-gradient-to-br from-blue-500/60 to-blue-600/40" :
                    "bg-gradient-to-br from-rose-500/60 to-rose-600/40"
                )}>
                    <div className={cn(
                        "rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800",
                        isLarge ? "h-[72px] w-[72px]" : "h-[60px] w-[60px]"
                    )}>
                        {!imgError ? (
                            <ImageHoverPreview
                                src={token.imageUrl}
                                alt={token.name || token.symbol}
                                className="h-full w-full object-cover"
                                width={isLarge ? 72 : 60}
                                height={isLarge ? 72 : 60}
                                onError={() => setImgError(true)}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-zinc-800/50">
                                <Icon size={isLarge ? 28 : 22} className="text-zinc-500" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Status Indicator Dot */}
                <div className={cn(
                    "absolute bottom-1 left-1 rounded-full border-2 border-zinc-950",
                    isNew ? "bg-emerald-500" : isMigrated ? "bg-blue-500" : "bg-rose-500",
                    isLarge ? "w-2.5 h-2.5" : "w-2 h-2"
                )} />
            </div>



            {/* Main Content Area */}
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                {/* Header: Token Name */}
                <div className="flex items-center gap-1.5 min-w-0">
                    <h3 className={cn(
                        "font-extrabold text-white truncate leading-none",
                        isLarge ? "text-[16px]" : "text-[15px]"
                    )}>{token.symbol}</h3>
                    <span className={cn(
                        "text-zinc-500 truncate leading-none font-normal",
                        isLarge ? "text-[15px]" : "text-[14px]"
                    )}>{token.name}</span>
                    <Copy size={13} className="text-zinc-600 hover:text-zinc-400 cursor-pointer shrink-0 ml-auto" />
                </div>

                {/* Time + Icons Row */}
                <div className="flex items-center gap-1 min-w-0">
                    <span className={cn(
                        "font-bold leading-none shrink-0",
                        isNew ? "text-emerald-500" : "text-cyan-500",
                        isLarge ? "text-[13px]" : "text-[12px]"
                    )}>
                        {timeAgo}
                    </span>
                    <div className="flex items-center gap-0.5 shrink-0">
                        <Users size={isLarge ? 13 : 12} className="text-zinc-500 hover:text-zinc-300 cursor-pointer" />
                        <Globe size={isLarge ? 13 : 12} className="text-zinc-500 hover:text-blue-400 cursor-pointer" />
                        <Shield size={isLarge ? 13 : 12} className="text-zinc-500 hover:text-amber-400 cursor-pointer" />
                        <Search size={isLarge ? 13 : 12} className="text-zinc-500 hover:text-zinc-300 cursor-pointer" />
                        <Users size={isLarge ? 13 : 12} className="text-zinc-500 hover:text-zinc-300 cursor-pointer" />
                    </div>
                </div>

                {/* Stats Row: Numbers + Icons */}
                <div className="flex items-center gap-1 min-w-0">
                    <div className="flex items-center gap-px">
                        <Users size={isLarge ? 12 : 11} className="text-zinc-500" />
                        <span className={cn(
                            "text-zinc-300 font-semibold tabular-nums",
                            isLarge ? "text-[11px]" : "text-[10px]"
                        )}>{token.holders}</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <ChevronUp size={isLarge ? 12 : 11} className="text-emerald-500" />
                        <span className={cn(
                            "text-zinc-300 font-semibold tabular-nums",
                            isLarge ? "text-[11px]" : "text-[10px]"
                        )}>1</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <Heart size={isLarge ? 12 : 11} className="text-zinc-500" />
                        <span className={cn(
                            "text-zinc-300 font-semibold tabular-nums",
                            isLarge ? "text-[11px]" : "text-[10px]"
                        )}>1</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <Flame size={isLarge ? 12 : 11} className="text-amber-500/80" />
                        <span className={cn(
                            "text-zinc-300 font-semibold tabular-nums",
                            isLarge ? "text-[11px]" : "text-[10px]"
                        )}>0/1</span>
                    </div>
                </div>

                {/* Percentage Metrics Row */}
                <div className="flex items-center gap-1 flex-wrap min-w-0">
                    <div className="flex items-center gap-px">
                        <TrendingDown size={10} className="text-rose-500" />
                        <span className="text-[10px] font-bold text-rose-500">21%</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span className="text-[10px] font-bold text-cyan-400">0%</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-bold text-emerald-500">0%</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <Lock size={9} className="text-rose-500" />
                        <span className="text-[10px] font-bold text-rose-500">42%</span>
                    </div>
                    <div className="flex items-center gap-px">
                        <TrendingUp size={10} className="text-emerald-500" />
                        <span className="text-[10px] font-bold text-emerald-500">0%</span>
                    </div>
                </div>

                {/* Bottom Metadata */}
                <div className={cn(
                    "text-zinc-600 font-mono truncate leading-none mt-auto",
                    isLarge ? "text-[10px]" : "text-[9px]"
                )}>
                    {token.id?.slice(0, 4)}...{token.id?.slice(-4)}
                </div>
            </div>

            {/* Right Column: MC, Volume, Metrics, Actions */}
            <div className={cn(
                "flex flex-col items-end justify-between shrink-0 ml-auto py-0.5",
                isLarge ? "w-[115px]" : "w-[100px]"
            )}>
                {/* Market Cap & Volume */}
                <div className="text-right space-y-0.5">
                    <div className="flex items-baseline justify-end gap-1">
                        <span className={cn(
                            "text-zinc-500 uppercase font-semibold",
                            isLarge ? "text-[10px]" : "text-[9px]"
                        )}>MC</span>
                        <span className={cn(
                            "font-bold tabular-nums text-blue-500",
                            isLarge ? "text-[15px]" : "text-[14px]"
                        )}>
                            {formatCurrency(token.marketCap)}
                        </span>
                    </div>
                    <div className="flex items-baseline justify-end gap-1">
                        <span className={cn(
                            "text-zinc-500 uppercase font-semibold",
                            isLarge ? "text-[10px]" : "text-[9px]"
                        )}>V</span>
                        <span className={cn(
                            "font-semibold text-zinc-400 tabular-nums",
                            isLarge ? "text-[13px]" : "text-[12px]"
                        )}>
                            {formatCurrency(token.volume)}
                        </span>
                    </div>
                </div>

                {/* Additional Metrics with Line */}
                <div className="flex items-center justify-end gap-0.5 w-full">
                    <div className={cn(
                        "flex items-center justify-end gap-px",
                        isLarge ? "text-[10px]" : "text-[9px]"
                    )}>
                        <span className="text-blue-500 font-mono flex items-center">
                            {!solanaError ? (
                                <Image
                                    src='/solana-logo.svg'
                                    alt="SOL"
                                    className={cn("object-contain", isLarge ? "w-2.5 h-2.5" : "w-2 h-2")}
                                    width={isLarge ? 10 : 8}
                                    height={isLarge ? 10 : 8}
                                    onError={() => setSolanaError(true)}
                                />
                            ) : (
                                <DollarSign size={isLarge ? 10 : 8} className="text-blue-500" fill="currentColor" />
                            )}
                        </span>
                        <span className="text-zinc-300 font-mono tabular-nums text-[9px]">0.08</span>
                    </div>
                    <span className={cn(
                        "text-zinc-500 font-semibold",
                        isLarge ? "text-[8px]" : "text-[7px]"
                    )}>TX</span>
                    <span className="text-zinc-300 font-mono tabular-nums text-[9px]">{token.txCount}</span>
                    <div className="w-3 h-[2px] bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 rounded-full" />
                </div>

                {/* Action Icons Row */}
                <div className="flex items-center gap-0.5 justify-end">
                    <button className="w-4 h-4 rounded-full bg-rose-500/20 border border-rose-500/50 flex items-center justify-center hover:bg-rose-500/30 transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    </button>
                    <button className="flex items-center text-zinc-500 hover:text-zinc-300 transition-colors">
                        <ChevronRight size={9} strokeWidth={2.5} />
                        <ChevronRight size={9} strokeWidth={2.5} className="-ml-1.5" />
                    </button>
                    <button className="w-4 h-4 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center hover:bg-amber-500/30 transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    </button>
                </div>
            </div>

            {conversionActive && (
                <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                    <div className="absolute top-0 bottom-0 left-0 w-[200%] animate-shimmer bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -skew-x-12" />
                </div>
            )}
        </div>
    );
}, (prev, next) => {
    return (
        prev.token.id === next.token.id &&
        prev.token.marketCap === next.token.marketCap &&
        prev.token.txCount === next.token.txCount &&
        prev.token.volume === next.token.volume &&
        prev.token.holders === next.token.holders &&
        prev.token.top10Holders === next.token.top10Holders &&
        prev.conversionActive === next.conversionActive
    );
});