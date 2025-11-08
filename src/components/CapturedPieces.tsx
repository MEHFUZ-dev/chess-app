import React from 'react';
import { Piece } from '../types/chess';

interface CapturedPiecesProps {
  pieces: Piece[];
  color: 'white' | 'black';
}

const pieceSymbols: Record<string, string> = {
  'wp': '♙', 'wn': '♘', 'wb': '♗', 'wr': '♖', 'wq': '♕', 'wk': '♔',
  'bp': '♟', 'bn': '♞', 'bb': '♝', 'br': '♜', 'bq': '♛', 'bk': '♚',
};

const pieceValues: Record<string, number> = {
  'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0
};

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({ pieces }) => {
  const sortedPieces = [...pieces].sort((a, b) => pieceValues[b.type] - pieceValues[a.type]);
  
  const totalValue = pieces.reduce((sum, piece) => sum + pieceValues[piece.type], 0);

  return (
    <div className="flex items-center gap-2 flex-wrap min-h-[40px]">
      {sortedPieces.map((piece, index) => (
        <span
          key={index}
          className={`text-2xl ${
            piece.color === 'w' 
              ? 'text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]' 
              : 'text-gray-900'
          }`}
        >
          {pieceSymbols[`${piece.color}${piece.type}`]}
        </span>
      ))}
      {totalValue > 0 && (
        <span className="text-sm font-bold text-gray-700 ml-2">+{totalValue}</span>
      )}
    </div>
  );
};
