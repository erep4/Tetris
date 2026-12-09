import type { Piece } from '../../types'
import { Cell } from '../Cell/Cell'
import './NextPiece.scss'

interface NextPieceProps {
    piece: Piece
}

export const NextPiece = ({ piece }: NextPieceProps) => (
    <div className="next-piece">
        <h3 className="next-piece__title">Next</h3>
        <div className="next-piece__grid">
            {piece.shape.map((row, y) => (
                <div className="next-piece__row" key={y}>
                    {row.map((value, x) => (
                        <Cell key={x} value={value ? piece.color : 0} />
                    ))}
                </div>
            ))}
        </div>
    </div>
)