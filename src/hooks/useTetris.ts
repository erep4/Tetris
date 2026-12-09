import { useCallback, useEffect, useState } from 'react';
import type { Board, Piece } from '../types';
import {
  BOARD_WIDTH,
  clearFullRows,
  createEmptyBoard,
  isValidMove,
  mergePieceToBoard,
} from '../utils/board';
import { getRandomTetromino, rotateMatrix, TETROMINOES } from '../utils/tetrominoes';

const createPiece = (): Piece => {
  const type = getRandomTetromino();
  const { shape, color } = TETROMINOES[type];
  return {
    shape,
    color,
    type,
    x: Math.floor((BOARD_WIDTH - shape[0].length) / 2),
    y: 0,
  };
};

const SCORE_TABLE = [0, 100, 300, 500, 800];

export const useTetris = () => {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentPiece, setCurrentPiece] = useState<Piece | null>(createPiece());
  const [nextPiece, setNextPiece] = useState<Piece>(createPiece());
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);

  const spawnNewPiece = useCallback(() => {
    const newPiece = { ...nextPiece };
    setNextPiece(createPiece());

    if (!isValidMove(board, newPiece.shape, newPiece.x, newPiece.y)) {
      setGameOver(true);
      return;
    }
    setCurrentPiece(newPiece);
  }, [board, nextPiece]);

  const lockPiece = useCallback(() => {
    if (!currentPiece) return;

    const merged = mergePieceToBoard(board, currentPiece);
    const { board: clearedBoard, cleared } = clearFullRows(merged);

    setBoard(clearedBoard);
    setLines((prev) => prev + cleared);
    setScore((prev) => prev + SCORE_TABLE[cleared] * level);
    setCurrentPiece(null);
  }, [board, currentPiece, level]);

  // Спавн новой фигуры после фиксации
  useEffect(() => {
    if (!currentPiece && !gameOver) {
      spawnNewPiece();
    }
  }, [currentPiece, gameOver, spawnNewPiece]);

  const move = useCallback(
    (dx: number, dy: number): boolean => {
      if (!currentPiece) return false;
      const newX = currentPiece.x + dx;
      const newY = currentPiece.y + dy;

      if (isValidMove(board, currentPiece.shape, newX, newY)) {
        setCurrentPiece({ ...currentPiece, x: newX, y: newY });
        return true;
      }
      return false;
    },
    [board, currentPiece]
  );

  const moveDown = useCallback(() => {
    if (!move(0, 1)) {
      lockPiece();
    }
  }, [move, lockPiece]);

  const hardDrop = useCallback(() => {
    if (!currentPiece) return;
    let dropped = { ...currentPiece };
    while (isValidMove(board, dropped.shape, dropped.x, dropped.y + 1)) {
      dropped = { ...dropped, y: dropped.y + 1 };
    }
    setCurrentPiece(dropped);
  }, [board, currentPiece]);

  const rotate = useCallback(() => {
    if (!currentPiece) return;
    const rotated = rotateMatrix(currentPiece.shape);

    // Wall kick: пробуем сдвиги
    const kicks = [0, -1, 1, -2, 2];
    for (const offset of kicks) {
      if (isValidMove(board, rotated, currentPiece.x + offset, currentPiece.y)) {
        setCurrentPiece({
          ...currentPiece,
          shape: rotated,
          x: currentPiece.x + offset,
        });
        return;
      }
    }
  }, [board, currentPiece]);

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrentPiece(createPiece());
    setNextPiece(createPiece());
    setScore(0);
    setLevel(1);
    setLines(0);
    setGameOver(false);
    setPaused(false);
  }, []);

  // Управление клавиатурой
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (gameOver) return;
      if (e.key === 'p' || e.key === 'P') {
        setPaused((p) => !p);
        return;
      }
      if (paused) return;

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          move(-1, 0);
          break;
        case 'ArrowRight':
          e.preventDefault();
          move(1, 0);
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveDown();
          break;
        case 'ArrowUp':
          e.preventDefault();
          rotate();
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameOver, paused, move, moveDown, rotate, hardDrop]);

  useEffect(()=>{
    if (gameOver || paused || !currentPiece) return
    const speed = Math.max(100, 800 - (level - 1) * 70)
    const interval = setInterval(moveDown, speed)
    return () => clearInterval(interval)
  }, [gameOver, paused, currentPiece, level, moveDown])

  useEffect(() => {
    setLevel(Math.floor(lines / 10) + 1)
  }, [lines])

  return {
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
  }
}