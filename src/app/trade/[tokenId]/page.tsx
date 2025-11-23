'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

// TradingView Widget Component
const TradingViewWidget = () => {
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;
        script.onload = () => {
            if (typeof window.TradingView !== 'undefined') {
                new window.TradingView.widget({
                    autosize: true,
                    symbol: "BINANCE:BTCUSDT",
                    interval: "1",
                    timezone: "Etc/UTC",
                    theme: "dark",
                    style: "1",
                    locale: "en",
                    toolbar_bg: "#0a0a0a",
                    enable_publishing: false,
                    hide_top_toolbar: false,
                    hide_legend: false,
                    save_image: false,
                    container_id: "tradingview_chart"
                });
            }
        };
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, []);

    return <div id="tradingview_chart" className="w-full h-full" />;
};

// Skeleton Loader Components
const SkeletonBox = ({ className }: { className?: string }) => (
    <div className={`animate-pulse bg-zinc-800/50 rounded ${className}`}></div>
);

export default function TradePage() {
    const params = useParams();
    const tokenId = params.tokenId as string;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="w-full h-full bg-black text-white flex flex-col">
                {/* Skeleton Header */}
                <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                        <SkeletonBox className="w-8 h-8" />
                        <div className="space-y-2">
                            <SkeletonBox className="w-32 h-5" />
                            <SkeletonBox className="w-24 h-3" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <SkeletonBox className="w-20 h-12" />
                        <SkeletonBox className="w-20 h-12" />
                        <SkeletonBox className="w-20 h-12" />
                    </div>
                </div>

                {/* Skeleton Content */}
                <div className="flex-1 flex min-h-0">
                    <div className="flex-1 border-r border-zinc-800 p-4">
                        <SkeletonBox className="w-full h-full" />
                    </div>
                    <div className="w-80 p-4 space-y-4">
                        <SkeletonBox className="w-full h-12" />
                        <SkeletonBox className="w-full h-12" />
                        <SkeletonBox className="w-full h-32" />
                        <SkeletonBox className="w-full h-12" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full bg-black text-white flex flex-col">
            {/* Token Header */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                    <img
                        src="https://cryptologos.cc/logos/bitcoin-btc-logo.png"
                        alt="Bitcoin"
                        className="w-8 h-8 rounded-lg"
                    />
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-lg font-semibold">Bitcoin</h1>
                            <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">BTC</span>
                        </div>
                        <div className="text-xs text-zinc-500">Token ID: {tokenId}</div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div>
                        <div className="text-xs text-zinc-500">Price</div>
                        <div className="text-lg font-semibold">$0.04</div>
                    </div>
                    <div>
                        <div className="text-xs text-zinc-500">Liquidity</div>
                        <div className="text-sm">$7.9K</div>
                    </div>
                    <div>
                        <div className="text-xs text-zinc-500">Supply</div>
                        <div className="text-sm">1B ◎</div>
                    </div>
                    <div>
                        <div className="text-xs text-zinc-500">Global Fees Paid</div>
                        <div className="text-sm text-emerald-500">0.111</div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex min-h-0">
                {/* Chart Area */}
                <div className="flex-1 flex flex-col border-r border-zinc-800">
                    {/* TradingView Chart */}
                    <div className="flex-1 bg-[#0a0a0a]">
                        <TradingViewWidget />
                    </div>

                    {/* Bottom Tabs */}
                    <div className="border-t border-zinc-800 bg-zinc-950">
                        <div className="flex items-center gap-4 px-4 py-2 text-xs border-b border-zinc-800">
                            <button className="text-blue-400 border-b-2 border-blue-400 pb-2">Trades</button>
                            <button className="text-zinc-500 hover:text-white pb-2">Positions</button>
                            <button className="text-zinc-500 hover:text-white pb-2">Orders</button>
                            <button className="text-zinc-500 hover:text-white pb-2">Holders (0)</button>
                            <button className="text-zinc-500 hover:text-white pb-2">Top Traders</button>
                            <button className="text-zinc-500 hover:text-white pb-2">Dev Tokens (37)</button>
                        </div>
                        <div className="h-32 bg-zinc-950 px-4 py-2 text-xs text-zinc-500 overflow-auto">
                            <div className="grid grid-cols-5 gap-4 pb-2 border-b border-zinc-800 sticky top-0 bg-zinc-950">
                                <div>Token</div>
                                <div>Bought</div>
                                <div>Sold</div>
                                <div>Remaining</div>
                                <div>PnL</div>
                            </div>
                            <div className="py-4 text-center text-zinc-600"></div>
                        </div>
                    </div>
                </div>

                {/* Trading Panel */}
                <div className="w-80 flex flex-col bg-black">
                    {/* Buy/Sell Tabs */}
                    <div className="flex border-b border-zinc-800">
                        <button className="flex-1 py-3 bg-emerald-600 text-white font-semibold">Buy</button>
                        <button className="flex-1 py-3 bg-zinc-900 text-zinc-400 font-semibold">Sell</button>
                    </div>

                    {/* Trading Form */}
                    <div className="p-4 space-y-4">
                        {/* Market/Limit/Adv */}
                        <div className="flex gap-2">
                            <button className="flex-1 py-2 bg-zinc-800 rounded text-sm">Market</button>
                            <button className="flex-1 py-2 bg-zinc-900 rounded text-sm text-zinc-500">Limit</button>
                            <button className="flex-1 py-2 bg-zinc-900 rounded text-sm text-zinc-500">Adv</button>
                        </div>

                        {/* Amount Input */}
                        <div>
                            <label className="text-xs text-zinc-500 mb-1 block">AMOUNT</label>
                            <input
                                type="text"
                                placeholder="0.0"
                                className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm"
                            />
                        </div>

                        {/* Quick Amount Buttons */}
                        <div className="grid grid-cols-4 gap-2">
                            <button className="py-1 bg-zinc-900 rounded text-xs">0.01</button>
                            <button className="py-1 bg-zinc-900 rounded text-xs">0.1</button>
                            <button className="py-1 bg-zinc-900 rounded text-xs">1</button>
                            <button className="py-1 bg-zinc-900 rounded text-xs">10</button>
                        </div>

                        {/* Percentage Buttons */}
                        <div className="flex items-center gap-2 text-xs">
                            <span className="text-zinc-500">20%</span>
                            <button className="text-emerald-500">0.001</button>
                            <button className="text-zinc-500">0.01</button>
                            <span className="text-zinc-500">Off</span>
                        </div>

                        {/* Advanced Trading Strategy */}
                        <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-xs text-zinc-400">Advanced Trading Strategy</span>
                        </div>

                        {/* Buy Button */}
                        <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold">
                            Buy Token
                        </button>

                        {/* Stats */}
                        <div className="grid grid-cols-4 gap-2 pt-4 border-t border-zinc-800 text-center">
                            <div>
                                <div className="text-xs text-zinc-500">Bought</div>
                                <div className="text-sm text-emerald-500">0</div>
                            </div>
                            <div>
                                <div className="text-xs text-zinc-500">Sold</div>
                                <div className="text-sm text-rose-500">0</div>
                            </div>
                            <div>
                                <div className="text-xs text-zinc-500">Holding</div>
                                <div className="text-sm">0</div>
                            </div>
                            <div>
                                <div className="text-xs text-zinc-500">PnL</div>
                                <div className="text-sm text-emerald-500">+0 (0%)</div>
                            </div>
                        </div>

                        {/* Presets */}
                        <div className="flex gap-2">
                            <button className="flex-1 py-2 bg-blue-900/30 text-blue-400 rounded text-xs">PRESET 1</button>
                            <button className="flex-1 py-2 bg-zinc-900 text-zinc-500 rounded text-xs">PRESET 2</button>
                            <button className="flex-1 py-2 bg-zinc-900 text-zinc-500 rounded text-xs">PRESET 3</button>
                        </div>

                        {/* Token Info */}
                        <div className="pt-4 border-t border-zinc-800">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm">Token Info</span>
                                <button className="text-zinc-500 hover:text-white">↻</button>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center text-xs">
                                <div>
                                    <div className="text-emerald-500">0%</div>
                                    <div className="text-zinc-500">Top 10 H.</div>
                                </div>
                                <div>
                                    <div className="text-emerald-500">0%</div>
                                    <div className="text-zinc-500">Dev H.</div>
                                </div>
                                <div>
                                    <div className="text-rose-500">12.85%</div>
                                    <div className="text-zinc-500">Snipers H.</div>
                                </div>
                                <div>
                                    <div className="text-emerald-500">0%</div>
                                    <div className="text-zinc-500">Insiders</div>
                                </div>
                                <div>
                                    <div className="text-emerald-500">0%</div>
                                    <div className="text-zinc-500">Bundlers</div>
                                </div>
                                <div>
                                    <div className="text-emerald-500">100%</div>
                                    <div className="text-zinc-500">LP Burned</div>
                                </div>
                            </div>
                            <div className="mt-4 space-y-1 text-xs">
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Holders</span>
                                    <span>0</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Pro Traders</span>
                                    <span>0</span>
                                </div>
                                <div className="flex justify-between text-rose-500">
                                    <span>Unpaid</span>
                                    <span>Dev Paid</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
