import { Board } from "./components/Board/Board";
import { NextPiece } from "./components/NextPiece/NextPiece";
import { useTetris } from "./hooks/useTetris";
import "./App.scss";

function App() {
  const {
    board,
    currentPiece,
    nextPiece,
    score,
    level,
    lines,
    gameOver,
    paused,
    resetGame,
    move,
    moveDown,
    rotate,
    hardDrop
  } = useTetris();


return (
  <div className="app">
    <div className="app__game">
      <Board board={board} currentPiece={currentPiece} />

      {(gameOver || paused) && (
        <div className="app__overlay">
          <h2>{gameOver ? 'Game Over' : 'Pause'}</h2>
          {gameOver && <button onClick={resetGame}>New Game</button>}
          {paused && <p className="app__hint">Press P to continue</p>}
        </div>
      )}
    </div>
    

    <aside className="app__sidebar">
      <div className="app__stats">
        <div className="app__stat">
          <span className="app__stat-lebel">Score: </span>
          <span className="app__stat-value">{score}</span>
        </div>
        <div className="app__stat">
          <span className="app__stat-label">Level: </span>
          <span className="app__stat-value">{level}</span>
        </div>
        <div className="app__stat">
          <span className="app__stat-label">Lines: </span>
          <span className="app__stat-value">{lines}</span>
        </div>
      </div>

      <NextPiece piece={nextPiece}/>

      <div className="app__controls">
        <p>← → — move</p>
        <p>↑ — rotate</p>
        <p>↓ — down</p>
        <p>space - drop</p>
        <p>P - pause</p>
      </div>
      <button className="app__restart" onClick={resetGame}>New Game</button>
    </aside>
    <div className="app__touch-controls">
        <button onClick={()=> move(-1,0)}>←</button>
        <button onClick={rotate}>↻</button>
        <button onClick={()=> move(1,0)}>→</button>
        <button onClick={moveDown}>↓</button>
        <button onClick={hardDrop}>⤓</button>
      </div>
  </div>
)
}

export default App