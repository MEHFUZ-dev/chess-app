import React from 'react';
import { Piece } from '../types/chess';
import { ChessPiece } from './ChessPiece';

interface ChessSquareProps {
  piece: Piece | null;
  isLight: boolean;
  isSelected: boolean;
  isPossibleMove: boolean;
  isLastMove: boolean;
  isCheck: boolean;
  position: string;
  onClick: () => void;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
}

export const ChessSquare: React.FC<ChessSquareProps> = ({
  piece,
  isLight,
  isSelected,
  isPossibleMove,
  isLastMove,
  isCheck,
  onClick,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const getSquareClasses = () => {
    let baseClasses = 'relative w-full h-full flex items-center justify-center transition-all duration-200 cursor-pointer';
    
    if (isCheck) {
      return `${baseClasses} bg-red-500 animate-check-pulse shadow-lg`;
    }
    
    if (isSelected) {
      return `${baseClasses} bg-gradient-to-br from-yellow-300 to-yellow-400 shadow-lg transform scale-95`;
    }
    
    if (isLastMove) {
      const moveColor = isLight 
        ? 'bg-gradient-to-br from-yellow-200 to-yellow-300' 
        : 'bg-gradient-to-br from-yellow-400 to-yellow-500';
      return `${baseClasses} ${moveColor} shadow-md`;
    }
    
    if (isPossibleMove) {
      const moveColor = isLight 
        ? 'bg-gradient-to-br from-green-200 to-green-300 hover:from-green-300 hover:to-green-400' 
        : 'bg-gradient-to-br from-green-500 to-green-600 hover:from-green-400 hover:to-green-500';
      return `${baseClasses} ${moveColor} shadow-md hover:shadow-lg transform hover:scale-95`;
    }
    
    const squareColor = isLight 
      ? 'bg-gradient-to-br from-chess-light to-chess-light-3d hover:from-chess-light-3d hover:to-chess-light' 
      : 'bg-gradient-to-br from-chess-dark to-chess-dark-3d hover:from-chess-dark-3d hover:to-chess-dark';
    
    return `${baseClasses} ${squareColor} hover:shadow-md`;
  };

  return (
    <div
      className={getSquareClasses()}
      onClick={onClick}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {/* Possible move indicators */}
      {isPossibleMove && !piece && (
        <div className="relative">
          <div className="w-6 h-6 rounded-full bg-gray-800 opacity-40 shadow-lg" />
          <div className="absolute inset-0 w-6 h-6 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 opacity-60 animate-pulse" />
        </div>
      )}
      {isPossibleMove && piece && (
        <div className="absolute inset-1 border-4 border-red-400 opacity-70 rounded-md shadow-lg animate-pulse" />
      )}
      
      {/* Selection glow effect */}
      {isSelected && (
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-yellow-400 opacity-20 rounded-sm" />
      )}

      {/* Chess piece */}
      {piece && (
        <div
          draggable
          onDragStart={onDragStart}
          className="relative z-10 transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <ChessPiece piece={piece} isSelected={isSelected} />
        </div>
      )}
    </div>
  );
};
