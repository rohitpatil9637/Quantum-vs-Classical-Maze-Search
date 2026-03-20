# Quantum vs Classical Maze Search


A visually stunning interactive web application that demonstrates the dramatic difference between Classical Breadth-First Search (BFS) and Quantum Grover's Search algorithm on large, procedurally generated complex mazes in real time.


## 🧠 How it works

### Classical BFS (O(N))
Breadth-First Search explores the maze sequentially. It flood-fills outward from the starting point, investigating every single diverging corridor one by one. In the worst-case scenario, if the solution is at the very end of its search tree, it must explore the entire search space $N$ (where $N$ is the number of open cells).


### Quantum Grover Search (O(√N))
Grover's algorithm simulates a quantum superposition where the search explores *all* open cells simultaneously. Instead of checking cells one-by-one, the algorithm applies two quantum operators repeatedly:
This amplifies the probability of measuring the correct path.


## 🌍 Real-world Implications

While our maze demonstrates pathfinding, Grover's algorithm has profound implications for unstructured search in computer science:

Database Search:- Finding a specific entry in an unsorted database of $N$ items takes $O(N)$ classically, but only $O(\sqrt{N})$ on a quantum computer.

Cryptography:-Grover's algorithm effectively halves the bit-length of symmetric encryption keys. AES-256 is required to maintain the same security level against quantum attacks as AES-128 provides against classical attacks.

Constraint Satisfaction:- Speeding up NP-Complete problem verifications (like Sudoku, or boolean satisfiability).

## 🛠️ Installation & Development

This project uses React, Vite, and Tailwind CSS v4.


# Clone the repository
git clone https://github.com/rohitpatil9637/Quantum-vs-Classical-Maze-Search.git
cd Quantum-vs-Classical-Maze-Search

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build


This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
