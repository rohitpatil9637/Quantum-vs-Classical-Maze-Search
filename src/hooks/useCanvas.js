import { useRef, useEffect } from 'react';

export function useCanvas() {
    const canvasRef = useRef(null);
    const contextRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const updateDPR = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            
            // Set actual size in memory
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            
            // Normalize coordinate system to use css pixels
            const ctx = canvas.getContext('2d');
            ctx.scale(dpr, dpr);
            contextRef.current = ctx;
        };

        // Initialize and listen for resize
        updateDPR();
        window.addEventListener('resize', updateDPR);
        
        return () => window.removeEventListener('resize', updateDPR);
    }, []);

    return { canvasRef, contextRef };
}
