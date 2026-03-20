import { useState, useRef, useEffect, useCallback } from 'react';
import { BFSSolver } from '../algorithms/bfsSolver';
import { GroverSolver } from '../algorithms/groverSolver';

export function useRace(mazeConfig) {
    const { grid, start, end, size } = mazeConfig;
    
    const solversRef = useRef({ bfs: null, grover: null });
    
    const [stats, setStats] = useState({
        bfs: { steps: 0, visitedCount: 0, pathLength: 0, done: false },
        grover: { iterations: 0, optimalIterations: 0, successProbability: 0, done: false },
        winner: null,
        isRunning: false,
        speed: 'Normal' // Slow, Normal, Fast, Ludicrous
    });
    
    // Using a ref for speed to avoid redefining the loop closure continuously
    const speedRef = useRef(stats.speed);
    useEffect(() => {
        speedRef.current = stats.speed;
    }, [stats.speed]);
    
    const initSolvers = useCallback(() => {
        solversRef.current.bfs = new BFSSolver(grid, start, end);
        solversRef.current.grover = new GroverSolver(grid, start, end);
        
        setStats(prev => ({
            ...prev,
            bfs: { ...solversRef.current.bfs.getStats(), done: false },
            grover: { ...solversRef.current.grover.getStats(), done: false },
            winner: null,
            isRunning: false
        }));
    }, [grid, start, end]);

    useEffect(() => {
        initSolvers();
    }, [initSolvers]);
    
    const play = () => setStats(s => ({ ...s, isRunning: true }));
    const pause = () => setStats(s => ({ ...s, isRunning: false }));
    const reset = () => initSolvers();
    const setSpeed = (speed) => setStats(s => ({ ...s, speed }));
    
    const stepSolvers = useCallback((forceSingle = false) => {
        const refs = solversRef.current;
        if (!refs.bfs || !refs.grover) return;
        
        const speed = speedRef.current;
        let bBatch = 1;
        let gBatch = 1;
        
        if (!forceSingle) {
            if (speed === 'Slow') {
                bBatch = 1;
                gBatch = 1; 
            } else if (speed === 'Normal') {
                bBatch = size >= 101 ? 25 : 5;
                gBatch = 1;
            } else if (speed === 'Fast') {
                bBatch = size >= 101 ? 150 : 25;
                gBatch = 2;
            } else if (speed === 'Ludicrous') {
                bBatch = 999999;
                gBatch = 999999;
            }
        }
        
        let bDone = refs.bfs.done;
        let gDone = refs.grover.done;
        
        if (!bDone) refs.bfs.step(bBatch);
        
        if (!gDone) {
            for (let i = 0; i < gBatch; i++) {
                if (refs.grover.done) break;
                refs.grover.step();
            }
        }
        
        const bStats = refs.bfs.getStats();
        const gStats = refs.grover.getStats();
        
        bDone = refs.bfs.done;
        gDone = refs.grover.done;
        
        setStats(prev => {
           let newWinner = prev.winner;
           if (!newWinner) {
               if (bDone && !gDone) newWinner = 'Classical BFS';
               else if (!bDone && gDone) newWinner = 'Quantum Grover';
               else if (bDone && gDone) newWinner = 'Tie';
           }
           return {
               ...prev,
               bfs: { ...bStats, done: bDone },
               grover: { ...gStats, done: gDone },
               winner: newWinner,
               isRunning: (prev.isRunning && (!bDone || !gDone))
           };
        });
    }, [size]);
    
    const reqRef = useRef(null);
    useEffect(() => {
        let lastTime = performance.now();
        const loop = (time) => {
             // For "Slow", we might want to throttle execution to 10fps so it's truly visible
             let shouldStep = true;
             if (speedRef.current === 'Slow' && time - lastTime < 100) {
                 shouldStep = false;
             }
             
             if (stats.isRunning && shouldStep) {
                 stepSolvers();
                 lastTime = time;
             }
             reqRef.current = requestAnimationFrame(loop);
        };
        reqRef.current = requestAnimationFrame(loop);
        
        return () => cancelAnimationFrame(reqRef.current);
    }, [stats.isRunning, stepSolvers]);
    
    return {
        solversRef,
        stats,
        play,
        pause,
        reset,
        setSpeed,
        stepSingle: () => stepSolvers(true)
    };
}
