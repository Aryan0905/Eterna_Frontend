'use client';

import React, { useState } from 'react';
import { Plus, Settings, Copy } from 'lucide-react';
import Image from 'next/image';

interface WalletManagementModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const WalletManagementModal: React.FC<WalletManagementModalProps> = ({ isOpen, onClose }) => {
    const [isChecked, setIsChecked] = useState(false);

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={onClose}
            />

            {/* Modal - positioned at bottom left near footer */}
            <div className="fixed bottom-8 left-2 z-50 w-96 bg-[#1a1a1a] border border-zinc-800 rounded-lg shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3 text-sm">
                        <button className="text-white font-medium hover:text-zinc-300 transition-colors">
                            Select All
                        </button>
                        <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
                            Select All with Balance
                        </button>
                    </div>
                    <button className="text-zinc-400 hover:text-white transition-colors">
                        <Settings size={16} />
                    </button>
                </div>

                {/* Divider */}
                <div className="h-px bg-zinc-800"></div>

                {/* Wallet Item */}
                <div className="px-4 py-3">
                    <div className="flex gap-3">
                        {/* Checkbox - centered vertically */}
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => setIsChecked(e.target.checked)}
                            className="w-4 h-4 mt-3 rounded border border-zinc-700 bg-[#1a1a1a] checked:bg-blue-600 checked:border-blue-600 cursor-pointer appearance-none checked:appearance-auto flex-shrink-0"
                        />

                        {/* Wallet Content */}
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-orange-500">Axiom Main</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="flex items-center gap-1 text-zinc-400">
                                        <Image src="/solana-logo.svg" alt="SOL" width={16} height={16} />
                                        <span className="text-white font-semibold">0</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-zinc-400">
                                        <span className="text-white font-semibold">🔌 0</span>
                                    </div>
                                </div>
                            </div>

                            {/* Wallet Details Row */}
                            <div className="flex items-center gap-2 text-xs">
                                <div className="flex items-center gap-1 text-zinc-500">
                                    <span>🔌 Off</span>
                                </div>
                                <div className="flex items-center gap-1 text-zinc-400">
                                    <span className="font-mono">J55fd</span>
                                    <button className="hover:text-white transition-colors">
                                        <Copy size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-zinc-800"></div>

                {/* Add Wallet Button */}
                <div className="px-4 py-3">
  <button className="w-full flex items-center gap-2 text-sm font-bold text-white transition-colors">
    <Plus size={16} className="text-white" />
    <span className="text-white">Add Wallet</span>
  </button>
</div>

            </div>
        </>
    );
};
