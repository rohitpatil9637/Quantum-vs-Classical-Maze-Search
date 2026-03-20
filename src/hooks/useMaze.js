import { useState, useMemo } from 'react';
import { generateMaze } from '../algorithms/mazeGenerator';
import { createSeededRandom } from '../utils/seedRandom';

const generateSeed = () => Math.random().toString(36).substring(2, 8).toUpperCase();

export function useMaze() {
    const [size, setSize] = useState(51); // Default 51x51
    const [seed, setSeed] = useState(generateSeed);
    
    const mazeConfig = useMemo(() => {
        const rng = createSeededRandom(seed);
        const { grid, shortestPath } = generateMaze(size, size, rng);
        const start = { x: 1, y: 1 };
        const end = { x: size - 2, y: size - 2 };
        return { grid, size, seed, start, end, shortestPath };
    }, [size, seed]);

    const regenerate = () => setSeed(generateSeed());
    
    const copySeed = () => {
        navigator.clipboard.writeText(seed);
    };
    
    return { 
        mazeConfig, 
        size,
        setSize,
        regenerate, 
        copySeed 
    };
}
