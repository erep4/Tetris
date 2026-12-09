import './Cell.scss'
import type { CellValue } from '../../types'

interface CellProps {
    value: CellValue
}

export const Cell = ({value}: CellProps) => (
    <div className={`cell cell--${value}`} />
)