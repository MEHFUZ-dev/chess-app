export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export interface Square {
  piece: Piece | null;
  position: string;
}

export interface Move {
  from: string;
  to: string;
  piece: string;
  captured?: string;
  promotion?: PieceType;
  san: string;
  timestamp: number;
}

export interface GameState {
  board: (Piece | null)[][];
  turn: PieceColor;
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  moveHistory: Move[];
  capturedPieces: { white: Piece[]; black: Piece[] };
}
