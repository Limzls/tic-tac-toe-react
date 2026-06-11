import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);

  // Mengecek pemenang
  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let line of lines) {
      const [a, b, c] = line;

      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }

    return null;
  };

  const winner = checkWinner(board);

  const isDraw =
    !winner && board.every((cell) => cell !== "");

  // Memutar suara saat ada pemenang
  useEffect(() => {
    if (winner) {
      const audio = new Audio("/sounds/applause.mp3");

      audio.play().catch((error) => {
        console.log("Gagal memutar audio:", error);
      });
    }
  }, [winner]);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];

    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  };

  return (
    <div className="container">
      <div className="game-card">
        <h1>🎮 Tic Tac Toe</h1>

        <h2>
          {winner
            ? `🏆 Pemenang: ${winner}`
            : isDraw
            ? "🤝 Permainan Seri!"
            : `🎯 Giliran: ${isXTurn ? "X" : "O"}`}
        </h2>

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${
                cell === "X"
                  ? "x"
                  : cell === "O"
                  ? "o"
                  : ""
              }`}
              onClick={() => handleClick(index)}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          className="reset-btn"
          onClick={resetGame}
        >
          🔄 Reset Game
        </button>
      </div>
    </div>
  );
}

export default App;