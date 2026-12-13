import { useState, useEffect } from "react";
import "./FourInARow.css";

function FourInARow(props) {
    const createBoard = () => {
        const tempBoard = [];
        for (let i = 0; i < props.height; i++) {
            const row = [];
            for (let j = 0; j < props.width; j++) {
                row.push({ name: "", color: "white", isWinning: false });
            }
            tempBoard.push(row);
        }
        return tempBoard;
    };

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState({ name: props.name1, color: props.color1 });
    const [winner, setWinner] = useState(null);
    const [hoverCol, setHoverCol] = useState(null);
    const [lastMove, setLastMove] = useState(null);
    const [undoSeconds, setUndoSeconds] = useState(null);

    const switchTurn = () => {
        setPlayer(
            player.name === props.name1
                ? { name: props.name2, color: props.color2 }
                : { name: props.name1, color: props.color1 }
        );
    };

    useEffect(() => {
        if (undoSeconds === null) {
            return;
        }

        if (undoSeconds === 0) {
            setUndoSeconds(null);
            setLastMove(null);
            switchTurn();
            return;
        }

        const timerId = setTimeout(() => {
            setUndoSeconds(undoSeconds - 1);
        }, 1000);

        return () => clearTimeout(timerId);
    }, [undoSeconds]);

    const handelClick = (rowIndex, colIndex) => {
        if (winner !== null || board[0][colIndex].name !== "" || undoSeconds !== null) {
            return;
        }

        const previousBoard = board.map((row) => row.map((cell) => ({ ...cell })));
        setLastMove(previousBoard);

        const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));

        let targetRow = 0;
        for (let i = 1; i < props.height; i++) {
            if (newBoard[i][colIndex].name === "") {
                targetRow = i;
            }
        }

        newBoard[targetRow][colIndex].name = player.name;
        newBoard[targetRow][colIndex].color = player.color;

        setBoard(newBoard);

        if (checkWinner(newBoard)) {
            setWinner(player);
        } else if (!isBoardFull(newBoard)) {
            setUndoSeconds(5);
        }
    };

    const handleUndo = () => {
        if (lastMove === null || undoSeconds === null) {
            return;
        }
        setBoard(lastMove);
        setLastMove(null);
        setUndoSeconds(null);
    };

    const checkWinner = (newBoard) => {
        for (let r = 0; r <= props.height - 4; r++) {
            for (let c = 0; c <= props.width - 4; c++) {
                const name = newBoard[r][c].name;
                if (
                    name !== "" &&
                    name === newBoard[r + 1][c + 1].name &&
                    name === newBoard[r + 2][c + 2].name &&
                    name === newBoard[r + 3][c + 3].name
                ) {
                    newBoard[r][c].isWinning = true;
                    newBoard[r + 1][c + 1].isWinning = true;
                    newBoard[r + 2][c + 2].isWinning = true;
                    newBoard[r + 3][c + 3].isWinning = true;
                    return true;
                }
            }
        }

        for (let r = 0; r <= props.height - 4; r++) {
            for (let c = 3; c < props.width; c++) {
                const name = newBoard[r][c].name;
                if (
                    name !== "" &&
                    name === newBoard[r + 1][c - 1].name &&
                    name === newBoard[r + 2][c - 2].name &&
                    name === newBoard[r + 3][c - 3].name
                ) {
                    newBoard[r][c].isWinning = true;
                    newBoard[r + 1][c - 1].isWinning = true;
                    newBoard[r + 2][c - 2].isWinning = true;
                    newBoard[r + 3][c - 3].isWinning = true;
                    return true;
                }
            }
        }

        for (let i = 0; i < props.height; i++) {
            let count = 1;
            let startIndex = 0;
            for (let j = 0; j < props.width - 1; j++) {
                if (newBoard[i][j].name !== "" && newBoard[i][j].name === newBoard[i][j + 1].name) {
                    if (count === 1) {
                        startIndex = j;
                    }
                    count++;
                    if (count === 4) {
                        for (let k = startIndex; k < startIndex + 4; k++) {
                            newBoard[i][k].isWinning = true;
                        }
                        return true;
                    }
                } else {
                    count = 1;
                }
            }
        }

        for (let i = 0; i < props.width; i++) {
            let count = 1;
            let startIndex = 0;
            for (let j = 0; j < props.height - 1; j++) {
                if (newBoard[j][i].name !== "" && newBoard[j][i].name === newBoard[j + 1][i].name) {
                    if (count === 1) {
                        startIndex = j;
                    }
                    count++;
                    if (count === 4) {
                        for (let k = startIndex; k < startIndex + 4; k++) {
                            newBoard[k][i].isWinning = true;
                        }
                        return true;
                    }
                } else {
                    count = 1;
                }
            }
        }
        return false;
    };

    const newGame = () => {
        setBoard(createBoard);
        setWinner(null);
        setPlayer({ name: props.name1, color: props.color1 });
        setUndoSeconds(null);
        setLastMove(null);
    };

    const isBoardFull = (targetBoard) => {
        for (let i = 0; i < targetBoard.length; i++) {
            for (let j = 0; j < targetBoard[i].length; j++) {
                if (targetBoard[i][j].name === "") {
                    return false;
                }
            }
        }
        return true;
    };

    return (
        <main style={{ "--rows": props.height, "--cols": props.width }}>
            <h1>Four In A Row</h1>

            {winner === null ? (
                isBoardFull(board) ? (
                    <h2>!המשחק נגמר בתיקו</h2>
                ) : (
                    <div className="status-bar">
                        <h2 style={{ color: player.color }}>תורו של: {player.name}</h2>
                        {undoSeconds !== null && (
                            <button className="undo-btn" onClick={handleUndo}>
                                Undo ({undoSeconds}s)
                            </button>
                        )}
                    </div>
                )
            ) : (
                <h2 className="winner-banner" style={{ color: winner.color }}>
                    The winner is: {winner.name}
                </h2>
            )}

            <div className="board-wrapper" onMouseLeave={() => setHoverCol(null)}>
                <div className="preview-row">
                    {board[0].map((cell, colIndex) => (
                        <div key={colIndex} className="preview-cell">
                            {winner === null &&
                                undoSeconds === null &&
                                hoverCol === colIndex &&
                                cell.name === "" && (
                                    <span
                                        className="disc preview-disc"
                                        style={{ backgroundColor: player.color }}
                                    />
                                )}
                        </div>
                    ))}
                </div>

                <table>
                    <tbody>
                    {board.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {row.map((cell, colIndex) => (
                                <td key={colIndex} onMouseEnter={() => setHoverCol(colIndex)}>
                                    <button onClick={() => handelClick(rowIndex, colIndex)}>
                                        {cell.name !== "" && (
                                            <span
                                                className={`disc ${cell.isWinning ? "winning-disc" : ""}`}
                                                style={{ backgroundColor: cell.color }}
                                            />
                                        )}
                                    </button>
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <button onClick={newGame}>new game</button>
        </main>
    );
}

export default FourInARow;