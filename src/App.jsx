import { useState } from "react";
import FourInARow from "./components/FourInARow.jsx";
import "./App.css";

const COLOR_OPTIONS = [
    { label: "אדום", value: "#ff0000" },
    { label: "צהוב", value: "#ffff00" },
    { label: "ירוק", value: "#10b981" },
    { label: "סגול", value: "#a855f7" },
    { label: "כתום", value: "#f97316" },
    { label: "טורקיז", value: "#06b6d4" }
];

const SIZE_OPTIONS = [4, 5, 6, 7, 8, 9, 10, 11, 12];

function App() {
    const [color1, setColor1] = useState("#ff0000");
    const [color2, setColor2] = useState("#ffff00");
    const [width, setWidth] = useState(7);
    const [height, setHeight] = useState(6);
    const [name1, setName1] = useState("Player 1");
    const [name2, setName2] = useState("Player 2");
    const [isGameStarted, setIsGameStarted] = useState(false);

    const handleStartGame = (e) => {
        e.preventDefault();

        if (name1.trim() === name2.trim()) {
            alert("לשחקנים חייבים להיות שמות שונים");
            return;
        }

        setIsGameStarted(true);
    };

    return (
        <div className="app-wrapper">
            {!isGameStarted ? (
                <div className="setup-screen">
                    <div className="setup-card" dir="rtl">
                        <div className="setup-header">
                            <h3>הגדרות משחק חדש</h3>
                        </div>
                        <div className="setup-body">
                            <form onSubmit={handleStartGame}>
                                <div className="player-box">
                                    <label className="player-label p1">שחקן 1</label>
                                    <div className="input-row">
                                        <input
                                            type="text"
                                            className="text-input"
                                            placeholder="שם שחקן 1"
                                            value={name1}
                                            onChange={(e) => setName1(e.target.value)}
                                            required
                                        />
                                        <select
                                            className="select-input color-select"
                                            value={color1}
                                            onChange={(e) => setColor1(e.target.value)}
                                            style={{ borderRight: `12px solid ${color1}` }}
                                        >
                                            {COLOR_OPTIONS.map((opt) => (
                                                <option
                                                    key={opt.value}
                                                    value={opt.value}
                                                    disabled={opt.value === color2}
                                                >
                                                    {opt.label} {opt.value === color2 ? "(תפוס)" : ""}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="player-box">
                                    <label className="player-label p2">שחקן 2</label>
                                    <div className="input-row">
                                        <input
                                            type="text"
                                            className="text-input"
                                            placeholder="שם שחקן 2"
                                            value={name2}
                                            onChange={(e) => setName2(e.target.value)}
                                            required
                                        />
                                        <select
                                            className="select-input color-select"
                                            value={color2}
                                            onChange={(e) => setColor2(e.target.value)}
                                            style={{ borderRight: `12px solid ${color2}` }}
                                        >
                                            {COLOR_OPTIONS.map((opt) => (
                                                <option
                                                    key={opt.value}
                                                    value={opt.value}
                                                    disabled={opt.value === color1}
                                                >
                                                    {opt.label} {opt.value === color1 ? "(תפוס)" : ""}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="size-row">
                                    <div className="size-col">
                                        <label className="size-label">עמודות</label>
                                        <select
                                            className="select-input"
                                            value={width}
                                            onChange={(e) => setWidth(Number(e.target.value))}
                                        >
                                            {SIZE_OPTIONS.map((size) => (
                                                <option key={size} value={size}>
                                                    {size}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="size-col">
                                        <label className="size-label">שורות</label>
                                        <select
                                            className="select-input"
                                            value={height}
                                            onChange={(e) => setHeight(Number(e.target.value))}
                                        >
                                            {SIZE_OPTIONS.map((size) => (
                                                <option key={size} value={size}>
                                                    {size}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <button type="submit" className="start-btn">
                                    התחל משחק
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="game-screen">
                    <div className="top-bar">
                        <div className="players-info">
                            <span className="player-badge" style={{ backgroundColor: color1 }}>
                                {name1}
                            </span>
                            <span className="vs-text">VS</span>
                            <span className="player-badge" style={{ backgroundColor: color2 }}>
                                {name2}
                            </span>
                        </div>

                        <button
                            className="settings-btn"
                            onClick={() => setIsGameStarted(false)}
                        >
                            ⚙️ הגדרות משחק חדש
                        </button>
                    </div>

                    <FourInARow
                        width={width}
                        height={height}
                        name1={name1}
                        name2={name2}
                        color1={color1}
                        color2={color2}
                    />
                </div>
            )}
        </div>
    );
}

export default App;