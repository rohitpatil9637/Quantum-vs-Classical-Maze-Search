/**
 * Generates a perfect maze using iterative recursive backtracking (to avoid call stack overflow on large sizes).
 * @param {number} width Width in cells (must be odd)
 * @param {number} height Height in cells (must be odd)
 * @param {function} rng Random number generator function
 * @returns {Array<Uint8Array>} 2D array: 1 = wall, 0 = path
 */
export function generateMaze(width, height, rng) {
    // 1 is wall, 0 is path
    const maze = Array.from({ length: height }, () => new Uint8Array(width).fill(1));
    
    const startX = 1;
    const startY = 1;
    maze[startY][startX] = 0;
    
    const stack = [{x: startX, y: startY}];
    
    while (stack.length > 0) {
        const current = stack[stack.length - 1];
        const {x, y} = current;
        
        // Find unvisited neighbors 2 cells away
        const dirs = [
            {dx: 0, dy: -2},
            {dx: 2, dy: 0},
            {dx: 0, dy: 2},
            {dx: -2, dy: 0}
        ];
        
        // Shuffle directions using the PRNG
        for (let i = dirs.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
        }
        
        let moved = false;
        for (const dir of dirs) {
            const nx = x + dir.dx;
            const ny = y + dir.dy;
            
            // Check boundaries
            if (nx > 0 && nx < width - 1 && ny > 0 && ny < height - 1) {
                if (maze[ny][nx] === 1) {
                    // Carve path to cell and the wall between
                    maze[ny][nx] = 0;
                    maze[y + dir.dy / 2][x + dir.dx / 2] = 0;
                    stack.push({x: nx, y: ny});
                    moved = true;
                    break;
                }
            }
        }
        
        if (!moved) {
            stack.pop();
        }
    }
    
    // Ensure start and end points are clear
    maze[1][1] = 0;
    maze[height - 2][width - 2] = 0;
    
    // Pre-calculate the shortest path using a simple DFS
    const shortestPath = [];
    const visited = Array.from({ length: height }, () => new Uint8Array(width).fill(0));
    
    function dfs(x, y) {
        if (x === width - 2 && y === height - 2) {
            shortestPath.push({x, y});
            return true;
        }
        visited[y][x] = 1;
        shortestPath.push({x, y});
        
        const dirs = [
            {dx: 0, dy: -1},
            {dx: 1, dy: 0},
            {dx: 0, dy: 1},
            {dx: -1, dy: 0}
        ];
        
        for (const dir of dirs) {
            const nx = x + dir.dx;
            const ny = y + dir.dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height && maze[ny][nx] === 0 && visited[ny][nx] === 0) {
                if (dfs(nx, ny)) return true;
            }
        }
        
        shortestPath.pop();
        return false;
    }
    
    dfs(1, 1);
    
    return { grid: maze, shortestPath };
}

/**
 * Counts all the open path cells in the maze (search space N)
 * @param {Array<Uint8Array>} maze
 * @returns {number}
 */
export function countOpenCells(maze) {
    let count = 0;
    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            if (maze[y][x] === 0) count++;
        }
    }
    return count;
}
