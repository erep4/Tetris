import type { Board as BoardType, Piece } from '../../types'
import { BOARD_WIDTH } from '../../utils/board'
import { Cell } from '../Cell/Cell'
import './Board.scss'

interface BoardProps {
    board: BoardType
    currentPiece: Piece | null
}

export const Board = ({ board, currentPiece }: BoardProps) => {
    const display = board.map((row) => [...row])

    if (currentPiece) {
        currentPiece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value !== 0) {
                    const by = currentPiece.y + y
                    const bx = currentPiece.x + x
                    if (by >= 0 && by < display.length && bx >= 0 && bx < BOARD_WIDTH){
                        display[by][bx] = currentPiece.color
                    }
                }
            })
        })
    }
    return (
        <div className="board">
            {display.map((row, y) => (
                <div className="board__row" key={y}>
                    {row.map((cell, x) => (
                        <Cell key={x} value={cell}></Cell>
                    ))}
                </div>
            ))}
        </div>
    )
}