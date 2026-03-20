import React from 'react';

export function StatsBar({ stats }) {
    const { bfs, grover } = stats;
    
    // Speedup = classical steps / quantum iterations
    const speedupRaw = grover.iterations > 0 ? (bfs.steps / grover.iterations) : 0;
    const speedup = isFinite(speedupRaw) ? speedupRaw.toFixed(1) : 0;
    
    return (
        <div className="flex gap-4 p-4 mb-4 bg-dark-panel rounded border border-wall text-sm w-full divide-x divide-wall">
            <div className="px-4 flex flex-col justify-center">
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Classical BFS Steps</span>
                <span className="text-2xl font-bold text-gray-100 font-mono tracking-tight">{bfs.steps.toLocaleString()}</span>
            </div>
            
            <div className="px-4 flex flex-col justify-center">
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Quantum Iterations</span>
                <span className="text-2xl font-bold text-gray-100 font-mono tracking-tight">{grover.iterations.toLocaleString()}</span>
            </div>
            
            <div className="px-4 flex flex-col justify-center">
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Speedup Ratio</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono tracking-tight">{speedup}x</span>
            </div>
            
            <div className="px-4 flex flex-col justify-center flex-1">
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Target Amplitude</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono tracking-tight">
                    {grover.targetAmplitude !== undefined ? grover.targetAmplitude.toFixed(4) : "0.0000"}
                </span>
            </div>
        </div>
    );
}
