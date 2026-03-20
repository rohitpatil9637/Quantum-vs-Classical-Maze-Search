/**
 * Classical BFS Solver implementation for the maze.
 */
export class BFSSolver {
    constructor(maze, start, end) {
        this.maze = maze;
        this.height = maze.length;
        this.width = maze[0].length;
        this.start = start;
        this.end = end;
        
        // State
        this.frontier = [start];
        this.visitedCounts = Array.from({ length: this.height }, () => new Uint8Array(this.width).fill(0));
        this.visitedCounts[start.y][start.x] = 1; // 1 means visited
        
        // To reconstruct the path, keep track of parent nodes
        // store parent as index: y * width + x
        this.parents = new Map();
        
        this.done = false;
        this.foundPath = false;
        this.path = [];
        
        this.steps = 0;
        this.visitedCount = 1;
        this.deadEnds = 0;
        
        this.startTime = performance.now();
        this.endTime = null;
    }
    
    /**
     * Process `batchSize` cells from the frontier.
     * @param {number} batchSize
     * @returns {Object} {done, frontier, visitedCounts, path}
     */
    step(batchSize = 1) {
        if (this.done) {
            return {
                done: this.done,
                frontier: this.frontier,
                visitedCounts: this.visitedCounts,
                path: this.path
            };
        }
        
        let processed = 0;
        while (processed < batchSize && this.frontier.length > 0) {
            const current = this.frontier.shift();
            this.steps++;
            
            // Check if reached end
            if (current.x === this.end.x && current.y === this.end.y) {
                this.done = true;
                this.foundPath = true;
                this.endTime = performance.now();
                this.reconstructPath();
                break;
            }
            
            // Find neighbors
            const dirs = [
                {dx: 0, dy: -1}, // up
                {dx: 1, dy: 0},  // right
                {dx: 0, dy: 1},  // down
                {dx: -1, dy: 0}  // left
            ];
            
            let unvisitedNeighbors = 0;
            
            for (const dir of dirs) {
                const nx = current.x + dir.dx;
                const ny = current.y + dir.dy;
                
                if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height) {
                    if (this.maze[ny][nx] === 0 && this.visitedCounts[ny][nx] === 0) {
                        this.visitedCounts[ny][nx] = 1;
                        this.visitedCount++;
                        unvisitedNeighbors++;
                        
                        this.parents.set(`${ny},${nx}`, current);
                        this.frontier.push({x: nx, y: ny});
                    }
                }
            }
            
            if (unvisitedNeighbors === 0 && (current.x !== this.start.x || current.y !== this.start.y)) {
                // If it's a dead end (no unvisited neighbors from here and not start)
                // We note it for stats. Actually, to truly be a dead end in a perfect maze,
                // it means we explored into a path and it terminated.
                this.deadEnds++;
            }
            
            processed++;
        }
        
        if (this.frontier.length === 0 && !this.foundPath) {
            this.done = true;
            this.endTime = performance.now();
        }
        
        return {
            done: this.done,
            frontier: this.frontier,
            visitedCounts: this.visitedCounts,
            path: this.path
        };
    }
    
    reconstructPath() {
        let curr = this.end;
        this.path = [curr];
        
        while (curr.x !== this.start.x || curr.y !== this.start.y) {
            curr = this.parents.get(`${curr.y},${curr.x}`);
            if (!curr) break; // Should not happen in a perfect maze
            this.path.push(curr);
        }
        this.path.reverse();
    }
    
    getShortestPath() {
        return this.path;
    }
    
    getStats() {
        return {
            steps: this.steps,
            visitedCount: this.visitedCount,
            deadEnds: this.deadEnds,
            pathLength: this.path.length,
            timeMs: this.endTime ? (this.endTime - this.startTime) : (performance.now() - this.startTime)
        };
    }
}
