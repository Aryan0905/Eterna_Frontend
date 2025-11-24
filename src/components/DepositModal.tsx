'use client';

import React, { useState, useEffect } from 'react';
import { X, Copy, ChevronDown, ArrowUpDown, QrCode, ArrowRightLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/utils/utils';

interface DepositModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Tab = 'convert' | 'deposit' | 'buy';

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('deposit');

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-[#0c0c0e] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col"
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                            <h2 className="text-sm font-medium text-zinc-200">Exchange</h2>
                            <button
                                onClick={onClose}
                                className="text-zinc-400 hover:text-white transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="p-4 pb-0">
                            <div className="flex p-1 bg-zinc-900 rounded-lg border border-zinc-800">
                                {(['convert', 'deposit', 'buy'] as Tab[]).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={cn(
                                            "flex-1 py-1.5 text-xs font-medium rounded-md transition-all capitalize",
                                            activeTab === tab
                                                ? "bg-zinc-800 text-white shadow-sm"
                                                : "text-zinc-500 hover:text-zinc-300"
                                        )}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-4">
                            {activeTab === 'deposit' && (
                                <div className="space-y-4">
                                    <div className="flex gap-2 items-center">
                                        <div className="flex items-center gap-2 flex-1">
                                            <Image src="/solana-logo.svg" alt="SOL" width={16} height={16} />
                                            <span className="text-sm text-white font-medium">Solana</span>
                                        </div>
                                        <div className="text-xs text-zinc-400">
                                            Balance: <span className="text-white">0 SOL</span>
                                        </div>
                                    </div>

                                    <div className="text-xs text-zinc-500">
                                        Only deposit Solana through the Solana network for this address.
                                    </div>

                                    {/* QR Code and Address Container Box */}
                                    <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-4 relative">
                                        <div className="flex gap-4 items-start">
                                            {/* QR Code */}
                                            <div className="bg-white p-3 rounded-lg shrink-0">
                                                <img
                                                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=J55fdrJPDBRZGbMoTgEDO15j6lvx3oZF5Hn5FTHom4A4bz"
                                                    alt="Deposit Address QR Code"
                                                    className="w-36 h-36"
                                                />
                                            </div>

                                            {/* Deposit Address */}
                                            <div className="flex-1 space-y-2">
                                                <div className="text-xs text-zinc-400">Deposit Address</div>
                                                <div className="space-y-1">
                                                    <div className="text-xs text-white font-mono break-words leading-relaxed">
                                                        J55fdrJPDBRZGbMoTgEDO1
                                                    </div>
                                                    <div className="text-xs text-white font-mono break-words leading-relaxed">
                                                        5j6lvx3oZF5Hn5FTHom4A4
                                                    </div>
                                                    <div className="text-xs text-white font-mono break-words leading-relaxed">
                                                        bz
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Copy Icon - Bottom Right Corner */}
                                        <button className="absolute bottom-3 right-3 text-zinc-400 hover:text-white transition-colors">
                                            <Copy size={16} />
                                        </button>
                                    </div>

                                    <div className="text-xs text-zinc-500">
                                        Don't have any Solana? <span className="text-blue-500 cursor-pointer hover:underline">Buy through Onramper.</span>
                                    </div>

                                    <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg text-sm transition-colors">
                                        Copy Address
                                    </button>
                                </div>
                            )}

                            {activeTab === 'convert' && (
                                <div className="space-y-1">
                                    <div className="text-[10px] text-zinc-500 mb-2">Swap SOL for BNB</div>

                                    {/* Converting Input */}
                                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
                                        <div className="flex justify-between text-[10px] text-zinc-500">
                                            <span>Converting</span>
                                            <span>Balance: 0</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <input
                                                type="text"
                                                placeholder="0.0"
                                                className="bg-transparent text-xl font-medium text-white outline-none w-full placeholder:text-zinc-600"
                                            />
                                            <button className="flex items-center gap-1 px-2 py-1 bg-zinc-800 rounded-full text-xs text-white hover:bg-zinc-700 transition-colors shrink-0">
                                                <Image src="/solana-logo.svg" alt="SOL" width={14} height={14} />
                                                <span>SOL</span>
                                                <ChevronDown size={12} className="text-zinc-500" />
                                            </button>
                                        </div>
                                        <div className="text-[10px] text-zinc-600 text-right">($0.00)</div>
                                    </div>

                                    {/* Swap Icon */}
                                    <div className="flex justify-center -my-2 relative z-10">
                                        <div className="bg-zinc-800 p-1.5 rounded-full border border-zinc-700 text-zinc-400">
                                            <ArrowUpDown size={14} />
                                        </div>
                                    </div>

                                    {/* Gaining Input */}
                                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
                                        <div className="flex justify-between text-[10px] text-zinc-500">
                                            <span>Gaining</span>
                                            <span>Balance: 0</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <input
                                                type="text"
                                                placeholder="0.0"
                                                className="bg-transparent text-xl font-medium text-white outline-none w-full placeholder:text-zinc-600"
                                            />
                                            <button className="flex items-center gap-1 px-2 py-1 bg-zinc-800 rounded-full text-xs text-white hover:bg-zinc-700 transition-colors shrink-0">
                                                <div className="w-3.5 h-3.5 bg-yellow-500 rounded-full flex items-center justify-center text-[8px] text-black font-bold">B</div>
                                                <span>BNB</span>
                                                <ChevronDown size={12} className="text-zinc-500" />
                                            </button>
                                        </div>
                                        <div className="text-[10px] text-zinc-500 text-right">1 SOL ≈ 0.631 BNB</div>
                                    </div>

                                    <div className="pt-4">
                                        <button className="w-full bg-blue-800 hover:bg-blue-700 text-white font-bold py-2.5 rounded-3xl text-sm transition-colors">
                                            Confirm
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'buy' && (
                                <div className="space-y-4">
                                    <div className="flex gap-2">
                                        <button className="flex-1 flex items-center justify-between px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white hover:border-zinc-700 transition-colors">
                                            <div className="flex items-center gap-2">
                                                <Image src="/solana-logo.svg" alt="SOL" width={16} height={16} />
                                                <span>Solana</span>
                                            </div>
                                            <ChevronDown size={14} className="text-zinc-500" />
                                        </button>
                                        <div className="px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-400 flex items-center">
                                            Balance: 0 SOL
                                        </div>
                                    </div>

                                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
                                        <div className="flex justify-between text-[10px] text-zinc-500">
                                            <span>Buying</span>
                                            <span>SOL Price: 125.55</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <input
                                                type="text"
                                                placeholder="0.0"
                                                className="bg-transparent text-xl font-medium text-white outline-none w-full placeholder:text-zinc-600"
                                            />
                                            <div className="flex items-center gap-1 text-sm font-bold text-white">
                                                <Image src="/solana-logo.svg" alt="SOL" width={16} height={16} />
                                                <span>SOL</span>
                                            </div>
                                        </div>
                                        <div className="flex justify-between text-[10px]">
                                            <span className="text-rose-500">Minimum: 20 USD</span>
                                            <span className="text-zinc-500">≈ 0 USD</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-end text-[10px] text-zinc-500 items-center gap-1">
                                        powered by <span className="font-bold text-white">onramper</span>
                                    </div>

                                    <button className="w-full bg-blue-800 hover:bg-blue-700 text-white font-bold py-2.5 rounded-3xl text-sm transition-colors">
                                        Buy
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
