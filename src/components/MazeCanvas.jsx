import React, { useEffect } from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { interpolateColor } from '../utils/colorUtils';

export function MazeCanvas({ mazeConfig, solversRef, type }) {
    const { canvasRef, contextRef } = useCanvas();

    useEffect(() => {
        let animationId;
        
        const render = () => {
            const ctx = contextRef.current;
            const canvas = canvasRef.current;
            if (!ctx || !canvas) {
                animationId = requestAnimationFrame(render);
                return;
            }

            const { grid, size } = mazeConfig;
            
            // Re-calculate cell size in css pixels (DPR is already handled via ctx.scale)
            // canvas.width/height are physical pixels, but we can divide rect by size
            const rect = canvas.getBoundingClientRect();
            const cellW = rect.width / size;
            const cellH = rect.height / size;
            
            // Clear background
            ctx.fillStyle = '#12161F';
            ctx.fillRect(0, 0, rect.width, rect.height);
            
            const refs = solversRef.current;
            const isClassical = type === 'classical';
            let solver = isClassical ? refs.bfs : refs.grover;

            // Draw base maze
            for (let y = 0; y < size; y++) {
                for (let x = 0; x < size; x++) {
                    const isWall = grid[y][x] === 1;
                    if (isWall) {
                        ctx.fillStyle = '#2C2C2A';
                        ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5); // +0.5 to prevent sub-pixel gaps
                    } else {
                        // Background for open path
                        ctx.fillStyle = '#0A0D14';
                        ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5);
                    }
                }
            }
            
            if (solver) {
                if (isClassical) {
                    // Draw classical BFS State
                    // Visited
                    ctx.fillStyle = '#B5D4F4'; // soft blue
                    for (let y = 0; y < size; y++) {
                        for (let x = 0; x < size; x++) {
                            if (solver.visitedCounts[y][x] > 0 && grid[y][x] === 0) {
                                ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5);
                            }
                        }
                    }
                    
                    // Frontier
                    ctx.fillStyle = '#378ADD'; // bright blue
                    for (const cell of solver.frontier) {
                        ctx.fillRect(cell.x * cellW, cell.y * cellH, cellW + 0.5, cellH + 0.5);
                    }
                    
                    // Draw Path if found
                    if ((solver.done || solver.path?.length > 0) && mazeConfig.shortestPath && mazeConfig.shortestPath.length > 0) {
                        const p = mazeConfig.shortestPath;
                        
                        ctx.beginPath();
                        ctx.strokeStyle = '#FF3333'; // Vibrant red
                        ctx.lineWidth = Math.max(2, cellW * 0.5); // Cleaner footprint
                        ctx.lineJoin = 'round';
                        ctx.lineCap = 'round';
                        ctx.moveTo(p[0].x * cellW + cellW / 2, p[0].y * cellH + cellH / 2);
                        for (let i = 1; i < p.length; i++) {
                            ctx.lineTo(p[i].x * cellW + cellW / 2, p[i].y * cellH + cellH / 2);
                        }
                        ctx.stroke();
                    }
                } else {
                    // Draw Quantum Grover State
                    const amps = solver.amplitudes;
                    if (amps) {
                        // N open cells, initial amp = 1 / sqrt(N)
                        const N = solver.N;
                        const initialAmp = 1 / Math.sqrt(N);
                        
                        for (let y = 0; y < size; y++) {
                            for (let x = 0; x < size; x++) {
                                if (grid[y][x] === 0) {
                                    const amp = amps[y][x];
                                    // Scale to visualize better.
                                    // A small cell gets probability amp^2. We want colors to change noticeably.
                                    const factor = Math.min(1, Math.abs(amp) / initialAmp * 0.15 + (Math.abs(amp) * 0.85));
                                    
                                    ctx.fillStyle = interpolateColor('#F4F3EF', '#1D9E75', factor);
                                    ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5);
                                }
                            }
                        }
                        
                        // Draw Path if found
                        if ((solver.done || solver.iterations >= solver.optimalIterations) && mazeConfig.shortestPath && mazeConfig.shortestPath.length > 0) {
                            const p = mazeConfig.shortestPath;
                            
                            // Cleaner single path
                            ctx.beginPath();
                            ctx.strokeStyle = '#FF3333';
                            ctx.lineWidth = Math.max(2, cellW * 0.5);
                            ctx.lineJoin = 'round';
                            ctx.lineCap = 'round';
                            ctx.moveTo(p[0].x * cellW + cellW / 2, p[0].y * cellH + cellH / 2);
                            for (let i = 1; i < p.length; i++) {
                                ctx.lineTo(p[i].x * cellW + cellW / 2, p[i].y * cellH + cellH / 2);
                            }
                            ctx.stroke();
                        }
                    }
                }
            }

            animationId = requestAnimationFrame(render);
        };
        
        animationId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationId);
    }, [mazeConfig, solversRef, type]);

    return (
        <canvas 
            ref={canvasRef} 
            className="w-full h-full bg-dark-bg border border-wall rounded shadow-lg shadow-black/50"
        />
    );
}
