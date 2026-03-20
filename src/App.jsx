import React, { useState } from 'react';
import { useMaze } from './hooks/useMaze';
import { useRace } from './hooks/useRace';

import { MazeCanvas } from './components/MazeCanvas';
import { StatsBar } from './components/StatsBar';
import { ControlPanel } from './components/ControlPanel';
import { InfoPanel } from './components/InfoPanel';

function App() {
  const { mazeConfig, size, setSize, regenerate, copySeed } = useMaze();
  const raceParams = useRace(mazeConfig);

  const { stats, solversRef, play, pause, reset, setSpeed, stepSingle } = raceParams;

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 font-sans p-6 flex flex-col xl:flex-row gap-6">
      
      {/* Left Column - Main race area */}
      <div className="flex-1 flex flex-col min-w-0 max-w-6xl mx-auto w-full">
        
        <header className="mb-6 flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
                    Quantum vs Classical Search
                </h1>
                <p className="text-gray-400 text-sm">
                    Interactive visualization of Grover's Algorithm vs Breadth-First Search on procedural mazes.
                </p>
            </div>
        </header>

        <StatsBar stats={stats} />

        <div className="relative flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
            {/* Classical Panel */}
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-200">Classical BFS</h2>
                    <span className="text-xs px-2 py-1 bg-blue-900/30 text-blue-300 rounded border border-blue-800/50 uppercase tracking-widest font-semibold">Sequential</span>
                </div>
                <div className="flex-1 min-h-[300px] relative">
                    <MazeCanvas 
                        mazeConfig={mazeConfig} 
                        solversRef={solversRef} 
                        type="classical" 
                        isRunning={stats.isRunning} 
                    />
                </div>
            </div>

            {/* Quantum Panel */}
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-200">Quantum Grover</h2>
                    <span className="text-xs px-2 py-1 bg-emerald-900/30 text-emerald-300 rounded border border-emerald-800/50 uppercase tracking-widest font-semibold">Superposition</span>
                </div>
                <div className="flex-1 min-h-[300px] relative">
                    <MazeCanvas 
                        mazeConfig={mazeConfig} 
                        solversRef={solversRef} 
                        type="quantum" 
                        isRunning={stats.isRunning} 
                    />
                </div>
            </div>
        </div>
      </div>

      {/* Right Column - Controls */}
      <div className="w-full xl:w-96 flex flex-col gap-6 shrink-0 pt-16">
          <ControlPanel 
              size={size} setSize={setSize}
              speed={stats.speed} setSpeed={setSpeed}
              regenerate={regenerate}
              copySeed={copySeed}
              seed={mazeConfig.seed}
              play={play}
              pause={pause}
              reset={reset}
              stepSingle={stepSingle}
              isRunning={stats.isRunning}
          />
          <InfoPanel stats={stats} mazeConfig={mazeConfig} />
      </div>

    </div>
  );
}

export default App;
