
import { useState } from "react";

function App() {

    // Stores all 9 cells of the board
    const [board, setBoard] = useState(Array(9).fill(""));

    // Tracks whose turn it is
    const [turn, setTurn] = useState("X");

    // Stores the winner
    const [winner, setWinner] = useState(null);

    // All possible winning combinations
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    // Check whether someone has won
    function checkWinner(newBoard) {

        for (let combination of winningCombinations) {

            const [a, b, c] = combination;

            if (
                newBoard[a] &&
                newBoard[a] === newBoard[b] &&
                newBoard[b] === newBoard[c]
            ) {
                return newBoard[a];
            }
        }

        return null;
    }

    // Handle a cell click
    function handleClick(index) {

        // Don't allow moves if cell is occupied or game is over
        if (board[index] || winner) return;

        // Create a copy of the board
        const newBoard = [...board];

        // Place X or O
        newBoard[index] = turn;

        // Update board
        setBoard(newBoard);

        // Check for winner
        const result = checkWinner(newBoard);

        if (result) {
            setWinner(result);
        } else if (newBoard.every(cell => cell !== "")) {
            setWinner("Draw");
        } else {
            // Switch turns
            setTurn(turn === "X" ? "O" : "X");
        }
    }

    // Reset the game
    function resetGame() {
        setBoard(Array(9).fill(""));
        setTurn("X");
        setWinner(null);
    }

    return (
        <div>
            <h1>Tic-Tac-Toe</h1>

            <h2>
                {winner
                    ? winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`
                    : `Turn: ${turn}`}
            </h2>

            {/* Render the 9 cells */}
            <div className="board">
                {board.map((cell, index) => (
                    <button
                        key={index}
                        onClick={() => handleClick(index)}
                    >
                        {cell}
                    </button>
                ))}
            </div>

            <button onClick={resetGame}>
                Reset Game
            </button>
        </div>
    );
}

export default App;
