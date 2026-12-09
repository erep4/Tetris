export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7

export type Board = CellValue[][]

export type TetrominoShape = number[][]

export interface Tetromino {
    shape: TetrominoShape
    color: CellValue
}

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

export interface Piece {
    shape: TetrominoShape
    color: CellValue
    x: number
    y: number
    type: TetrominoType
}