import type { Tetromino, TetrominoType } from '../types'

export const TETROMINOES: Record<TetrominoType, Tetromino> = {
    I: {
        shape: [
            [0,0,0,0],
            [1,1,1,1],
            [0,0,0,0],
            [0,0,0,0],
        ],
        color: 1
    },
    O: {
        shape: [
            [2,2],
            [2,2]
        ],
        color: 2
    },
    T: {
        shape: [
            [0,3,0],
            [3,3,3],
            [0,0,0]
        ],
        color: 3
    },
    S: {
        shape: [
            [0,4,4],
            [4,4,0],
            [0,0,0]
        ],
        color: 4
    },
    Z: {
        shape: [
            [5,5,0],
            [0,5,5],
            [0,0,0]
        ],
        color: 5
    },
    J: {
        shape: [
            [6,0,0],
            [6,6,6],
            [0,0,0]
        ],
        color: 6
    },
    L: {
        shape: [
            [0,0,7],
            [7,7,7],
            [0,0,0]
        ],
        color: 7
    }
}

export const getRandomTetromino = (): TetrominoType => {
    const types: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L']
    return types[Math.floor(Math.random() * types.length)]
}

export const rotateMatrix = (matrix: number[][]): number[][] => {
    const N = matrix.length
    const result: number[][] = matrix.map((row) => [...row])
    for (let y = 0; y < N; y++){
        for (let x = 0; x < N; x++){
            result[y][x] = matrix[N-1-x][y]
        }
    }
    return result
}