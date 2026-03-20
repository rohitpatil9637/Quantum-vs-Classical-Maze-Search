import React from 'react';
import { Info } from 'lucide-react';

export function InfoPanel({ stats, mazeConfig }) {
    const { bfs, grover, winner, isRunning } = stats;
    const N = mazeConfig.grid.flat().filter(cell => cell === 0).length; // open cells count conceptually, though we compute it faster in algorithms normally.
    
    // We can also just pull N from grover solver stats but it's not exposed exactly in stats right now.
    // Let's use approximations or simple text if N isn't readily available without N-calc.
    
    let message = "Classical BFS explores every corridor one step at a time. Quantum search exists in all corridors simultaneously.";
    
    if (winner) {
        const speedup = (bfs.steps / grover.iterations).toFixed(1);
        if (winner.includes("Classical")) {
            message = `Classical found the path in ${bfs.steps.toLocaleString()} steps after exploring ${((bfs.visitedCount / N) * 100).toFixed(1) || 0}% of the maze.`;
        } else if (winner.includes("Quantum")) {
            message = `Quantum collapsed to the solution in ${grover.iterations.toLocaleString()} iterations — ${speedup}x faster than classical.`;
        } else {
            message = `Quantum was ${speedup}x faster. For this ${N}-cell maze, classical needed O(N)=${bfs.steps.toLocaleString()} steps, quantum needed O(√N)=${grover.iterations.toLocaleString()} iterations.`;
        }
    } else if (isRunning || bfs.steps > 0 || grover.iterations > 0) {
        const optimal = grover.optimalIterations;
        const prob = grover.successProbability.toFixed(1);
        const targetAmp = grover.targetAmplitude !== undefined ? grover.targetAmplitude.toFixed(3) : 0;
        
        message = `Live: BFS visited ${bfs.visitedCount} cells (${bfs.deadEnds} dead ends). Grover is at iteration ${grover.iterations}/${optimal}. Target amplitude: ${targetAmp}. Success Probability: ${prob}%.`;
    }

    return (
        <div className="flex items-center gap-3 p-4 bg-dark-panel rounded border border-blue-900/40 text-sm text-blue-200 mt-4 shadow-inner shadow-black/20">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
            <p className="leading-relaxed">{message}</p>
        </div>
    );
}
