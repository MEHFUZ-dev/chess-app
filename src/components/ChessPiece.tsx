import React from 'react';
import { Piece } from '../types/chess';

interface ChessPieceProps {
  piece: Piece;
  isDragging?: boolean;
  isSelected?: boolean;
}

const pieceSymbols: Record<string, string> = {
  'wp': '♙', 'wn': '♘', 'wb': '♗', 'wr': '♖', 'wq': '♕', 'wk': '♔',
  'bp': '♟', 'bn': '♞', 'bb': '♝', 'br': '♜', 'bq': '♛', 'bk': '♚',
};

export const ChessPiece: React.FC<ChessPieceProps> = ({ piece, isDragging, isSelected }) => {
  const symbol = pieceSymbols[`${piece.color}${piece.type}`];

  return (
    <div
      className={`
        text-6xl select-none cursor-grab active:cursor-grabbing
        transition-all duration-200
        ${isDragging ? 'opacity-50' : 'opacity-100'}
        ${isSelected ? 'drop-shadow-lg animate-piece-move' : ''}
        ${piece.color === 'w' 
          ? 'text-white filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]' 
          : 'text-gray-900 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)]'
        }
      `}
      style={{ 
        textShadow: piece.color === 'w' 
          ? '0 0 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.4)' 
          : '0 0 4px rgba(255,255,255,0.6), 0 0 8px rgba(255,255,255,0.2)'
      }}
    >
      {symbol}
    </div>
  );
};
