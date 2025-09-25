class SodukoSolver {
    #grid;

    constructor(grid) {
        this.#grid = grid;
    }

    #checkRow(positionY, num) {
        for(const element of this.#grid[positionY]) {
            if(element === num) return false;
        }
        return true;
    }

    #checkColumn(positionX, num) {
        for(const element of this.#grid) {
            if(element[positionX] === num) return false;
        }
        return true;
    }

    #checkSquare(positionX, positionY, num) {
        const startRow = Math.floor(positionY / 3) * 3;
        const startCol = Math.floor(positionX / 3) * 3;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (this.#grid[startRow + i][startCol + j] === num) return false;
            }
        }
        return true;
    }

    #getValidNums(y, x) {
        let validNums = [];
        let row = false, column = false, square = false;
        
        for (let i = 1; i <= 9; i++) {
            row = this.#checkRow(y, i);
            column = this.#checkColumn(x, i);
            square = this.#checkSquare(x, y, i);

            if (row && column && square) validNums.push(i);
        }
        
        return validNums;
    }

    solve() {      
        let changed = true;

        while (changed) {
            changed = false;
        
            for (let y = 0; y < 9; y++) {
                for (let x = 0; x < 9; x++) {
                    if (this.#grid[y][x] === 0) {
                        let validNums = this.#getValidNums(y, x);
                      
                        if (validNums.length === 1) {
                            this.#grid[y][x] = validNums[0];
                            changed = true;
                        }
                    }
                }
            }
        }
    }

    toString() {
        return this.#grid.map(row => row.join(", ")).join("\n");
    }
}

const grid = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],

  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],

  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

let sSolver = new SodukoSolver(grid);

console.log("Empty:");
console.log(sSolver.toString() + "\n");

sSolver.solve();

console.log("Solved");
console.log(sSolver.toString());
