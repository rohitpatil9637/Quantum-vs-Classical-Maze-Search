import { countOpenCells } from './mazeGenerator.js';

/**
 * Quantum Grover's Algorithm Simulation for the maze space.
 */
export class GroverSolver {
    constructor(maze, start, end) {
        this.maze = maze;
        this.height = maze.length;
        this.width = maze[0].length;
        this.end = end;
        
        // Compute N (number of open cells)
        this.N = countOpenCells(maze);
        
        // Amplitudes map: initialize to 0 for walls, we will set them for open cells
        this.amplitudes = Array.from({ length: this.height }, () => new Float64Array(this.width).fill(0));
        
        this.iterations = 0;
        this.optimalIterations = Math.floor((Math.PI / 4) * Math.sqrt(this.N));
        
        this.done = false;
        this.startTime = performance.now();
        this.endTime = null;
        
        this.initAmplitudes();
    }
    
    initAmplitudes() {
        const initialAmp = 1 / Math.sqrt(this.N);
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.maze[y][x] === 0) {
                    this.amplitudes[y][x] = initialAmp;
                }
            }
        }
    }
    
    applyOracle() {
        // The oracle flips the sign of the amplitude for the target cell (end)
        this.amplitudes[this.end.y][this.end.x] = -this.amplitudes[this.end.y][this.end.x];
    }
    
    applyDiffusion() {
        // Diffusion Operator (Inversion about the mean)
        // 1. Calculate the mean amplitude of all VALID states (open cells)
        let sum = 0;
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.maze[y][x] === 0) {
                    sum += this.amplitudes[y][x];
                }
            }
        }
        
        const mean = sum / this.N;
        
        // 2. Invert each valid state's amplitude about the mean
        // new_amp = 2 * mean - old_amp
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.maze[y][x] === 0) {
                    this.amplitudes[y][x] = 2 * mean - this.amplitudes[y][x];
                }
            }
        }
    }
    
    /**
     * Executes one full Grover iteration.
     * @returns {Object} {done, amplitudes, successProb}
     */
    step() {
        if (this.done) {
            return {
                done: this.done,
                amplitudes: this.amplitudes,
                successProbability: this.getSuccessProbability()
            };
        }
        
        this.applyOracle();
        this.applyDiffusion();
        this.iterations++;
        
        if (this.iterations >= this.optimalIterations) {
            this.done = true;
            this.endTime = performance.now();
        }
        
        return {
            done: this.done,
            amplitudes: this.amplitudes,
            successProbability: this.getSuccessProbability()
        };
    }
    
    getAmplitudeMap() {
        return this.amplitudes;
    }
    
    getOptimalIterations() {
        return this.optimalIterations;
    }
    
    getSuccessProbability() {
        // Probability = |amplitude|^2
        const targetAmp = this.amplitudes[this.end.y][this.end.x];
        return (targetAmp * targetAmp) * 100; // as percentage
    }
    
    getStats() {
        return {
            iterations: this.iterations,
            optimalIterations: this.optimalIterations,
            successProbability: this.getSuccessProbability(),
            targetAmplitude: this.amplitudes[this.end.y][this.end.x],
            timeMs: this.endTime ? (this.endTime - this.startTime) : (performance.now() - this.startTime)
        };
    }
}
