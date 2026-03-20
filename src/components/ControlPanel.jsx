import React from 'react';
import { Settings, Play, Pause, RotateCcw, FastForward, Dice5, Copy } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args) {
    return twMerge(clsx(...args));
}

export function ControlPanel({ 
    size, setSize, 
    speed, setSpeed, 
    regenerate, copySeed, seed,
    play, pause, reset, stepSingle,
    isRunning 
}) {
    return (
        <div className="flex flex-col gap-4 p-4 bg-dark-panel rounded border border-wall w-full">
            <div className="flex flex-wrap items-center justify-between gap-4">
                
                {/* Maze Size */}
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider"><Settings className="inline w-4 h-4 mr-1"/> Size</span>
                    <div className="flex bg-dark-bg p-1 rounded-md border border-wall">
                        {[51, 101, 151].map((s) => (
                            <button 
                                key={s}
                                onClick={() => { setSize(s); reset(); }}
                                className={cx(
                                    "px-3 py-1 text-sm font-medium rounded transition-colors",
                                    size === s ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {s === 51 ? 'Medium' : s === 101 ? 'Large' : 'Epic'}
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Speed Selector */}
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Speed</span>
                    <select 
                        value={speed}
                        onChange={(e) => setSpeed(e.target.value)}
                        className="bg-dark-bg border border-wall text-sm text-gray-200 px-3 py-1.5 rounded-md focus:outline-none focus:border-blue-500"
                    >
                        <option value="Slow">Slow</option>
                        <option value="Normal">Normal</option>
                        <option value="Fast">Fast</option>
                        <option value="Ludicrous">Ludicrous</option>
                    </select>
                </div>

                {/* Regeneration */}
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => { regenerate(); reset(); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-bg border border-wall hover:bg-white/5 hover:border-gray-500 rounded-md text-sm text-gray-300 transition-colors"
                    >
                        <Dice5 className="w-4 h-4" />
                        New Maze
                    </button>
                    
                    <div className="flex items-center bg-dark-bg border border-wall rounded-md overflow-hidden">
                        <span className="px-3 py-1.5 text-xs text-gray-400 font-mono tracking-widest border-r border-wall bg-black/20">
                            {seed}
                        </span>
                        <button 
                            onClick={copySeed}
                            className="px-2 py-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                            title="Copy Seed"
                        >
                            <Copy className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

            </div>
            
            <div className="h-px w-full bg-wall" />

            <div className="flex justify-center gap-4">
                {isRunning ? (
                    <button 
                        onClick={pause}
                        className="flex items-center gap-2 px-6 py-2 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-md shadow-lg transition-transform active:scale-95"
                    >
                        <Pause className="w-5 h-5 fill-current" />
                        Pause Race
                    </button>
                ) : (
                    <button 
                        onClick={play}
                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-md shadow-lg shadow-blue-900/20 transition-transform active:scale-95"
                    >
                        <Play className="w-5 h-5 fill-current" />
                        Run Race
                    </button>
                )}
                
                <button 
                    onClick={stepSingle}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-dark-bg border border-wall hover:bg-white/5 hover:border-gray-500 text-gray-300 font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FastForward className="w-4 h-4" />
                    Step
                </button>

                <button 
                    onClick={reset}
                    className="flex items-center gap-2 px-4 py-2 bg-dark-bg border border-wall hover:bg-white/5 hover:border-gray-500 text-gray-300 font-medium rounded-md transition-colors"
                >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                </button>
            </div>
        </div>
    );
}
