import type { Board, Piece, TetrominoShape } from "../types";

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export const createEmptyBoard = (): Board =>
  Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0));

export const isValidMove = (
  board: Board,
  shape: TetrominoShape,
  posX: number,
  posY: number,
): boolean => {
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x] !== 0) {
        const newX = posX + x;
        const newY = posY + y;
        if (
          newX < 0 ||
          newX >= BOARD_WIDTH ||
          newY >= BOARD_HEIGHT ||
          (newY >= 0 && board[newY][newX] !== 0)
        ) {
          return false;
        }
      }
    }
  }
  return true;
};

export const mergePieceToBoard = (board: Board, piece: Piece): Board => {
  const newBoard = board.map((row) => [...row]);
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0 && piece.y + y >= 0) {
        newBoard[piece.y + y][piece.x + x] = piece.color;
      }
    });
  });
  return newBoard;
};

export const clearFullRows = (board: Board): { board: Board; cleared: number } => {
    const remaining = board.filter((row) => row.some((cell) => cell === 0))
    const cleared = BOARD_HEIGHT - remaining.length
    const newRows = Array.from({ length: cleared }, ()=> 
    Array(BOARD_WIDTH).fill(0))
    return { board: [...newRows, ...remaining], cleared }
}