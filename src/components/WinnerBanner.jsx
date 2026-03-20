import React from 'react';
import { Trophy } from 'lucide-react';

export function WinnerBanner({ winner, stats }) {
    if (!winner) return null;
    
    const { bfs, grover } = stats;
    const speedup = (bfs.steps / grover.iterations).toFixed(1);

    return (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-500">
            <div className="bg-dark-panel border border-wall p-8 rounded-xl shadow-2xl flex flex-col items-center max-w-md text-center transform scale-100 transition-transform">
                <Trophy className={`w-16 h-16 mb-4 ${winner.includes("Quantum") ? "text-emerald-400" : "text-blue-400"}`} />
                <h2 className="text-3xl font-bold text-gray-100 mb-2">{winner} Wins!</h2>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                    {winner.includes("Quantum") 
                        ? `Quantum Search collapsed to the target state dramatically faster, requiring only O(√N) iterations.`
                        : `Classical BFS found the path, exploring line-by-line in O(N) time.`}
                </p>

                <div className="grid grid-cols-2 gap-4 w-full text-left mb-6 bg-dark-bg p-4 rounded-lg border border-wall">
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">Classical Ops</div>
                        <div className="text-xl font-mono text-gray-200">{bfs.steps.toLocaleString()}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">Quantum Ops</div>
                        <div className="text-xl font-mono text-emerald-400">{grover.iterations.toLocaleString()}</div>
                    </div>
                </div>

                <div className="text-sm font-semibold text-emerald-300 bg-emerald-900/30 px-4 py-2 rounded-full border border-emerald-800/50">
                    {speedup}x Theoretical Speedup
                </div>
            </div>
        </div>
    );
}
