import React, { useState, useEffect } from 'react';
import { ChessSquare } from './ChessSquare';
import { ChessGame } from '../utils/chessLogic';
import { Piece, Move } from '../types/chess';

interface ChessBoardProps {
  game: ChessGame;
  onMove: (move: Move) => void;
  onGameStateChange: () => void;
  boardKey?: number;
  externalLastMove?: { from: string; to: string } | null;
  playerColor?: 'white' | 'black' | null;
  isMyTurn?: boolean;
}

export const ChessBoard: React.FC<ChessBoardProps> = ({ game, onMove, onGameStateChange, boardKey, externalLastMove, playerColor, isMyTurn }) => {
  const [board, setBoard] = useState<(Piece | null)[][]>(game.getBoard());
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [draggedPiece, setDraggedPiece] = useState<{ square: string; piece: Piece } | null>(null);

  useEffect(() => {
    setBoard(game.getBoard());
    if (externalLastMove) {
      setLastMove(externalLastMove);
    }
  }, [game, boardKey, externalLastMove]);

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  const getSquarePosition = (rank: string, file: string): string => {
    return `${file}${rank}`;
  };

  const canPlayerMove = (piece: Piece | null): boolean => {
    // In single player mode, allow all moves
    if (!playerColor || isMyTurn === undefined) {
      return true;
    }
    
    // In multiplayer mode, check if it's the player's turn and their piece
    if (!isMyTurn) {
      return false;
    }
    
    if (!piece) {
      return false;
    }
    
    // Check if the piece belongs to the current player
    const pieceColor = piece.color === 'w' ? 'white' : 'black';
    return pieceColor === playerColor;
  };

  const handleSquareClick = (position: string) => {
    const piece = getPieceAt(position);

    if (selectedSquare) {
      // Try to make a move
      if (possibleMoves.includes(position)) {
        makeMove(selectedSquare, position);
      } else if (piece && piece.color === game.getTurn() && canPlayerMove(piece)) {
        // Select a different piece
        selectSquare(position);
      } else {
        // Deselect
        setSelectedSquare(null);
        setPossibleMoves([]);
      }
    } else if (piece && piece.color === game.getTurn() && canPlayerMove(piece)) {
      // Select a piece
      selectSquare(position);
    }
  };

  const selectSquare = (position: string) => {
    setSelectedSquare(position);
    const moves = game.getPossibleMoves(position);
    setPossibleMoves(moves);
  };

  const makeMove = (from: string, to: string) => {
    const move = game.makeMove(from, to);
    if (move) {
      setLastMove({ from, to });
      setBoard(game.getBoard());
      onMove(move);
      onGameStateChange();
    }
    setSelectedSquare(null);
    setPossibleMoves([]);
  };

  const getPieceAt = (position: string): Piece | null => {
    const file = position.charCodeAt(0) - 97; // 'a' = 0
    const rank = 8 - parseInt(position[1]);
    return board[rank]?.[file] || null;
  };

  const handleDragStart = (e: React.DragEvent, position: string) => {
    const piece = getPieceAt(position);
    if (piece && piece.color === game.getTurn() && canPlayerMove(piece)) {
      setDraggedPiece({ square: position, piece });
      selectSquare(position);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', position);
    } else {
      e.preventDefault();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, position: string) => {
    e.preventDefault();
    if (draggedPiece && possibleMoves.includes(position)) {
      makeMove(draggedPiece.square, position);
    }
    setDraggedPiece(null);
  };

  const isKingInCheck = (position: string): boolean => {
    const piece = getPieceAt(position);
    return !!(piece && piece.type === 'k' && piece.color === game.getTurn() && game.isCheck());
  };

  return (
    <div className="relative flex items-center justify-center p-8">
      {/* Turn Message */}
      {playerColor && isMyTurn === false && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium">
            Opponent's Turn
          </div>
        </div>
      )}
      
      {/* Board Frame */}
      <div className="relative p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-board-frame to-amber-900 rounded-lg shadow-board">
        {/* Board Border */}
        <div className="relative p-2 sm:p-3 lg:p-4 bg-gradient-to-br from-amber-800 to-amber-900 rounded-md">
          {/* Coordinate Labels - Files (a-h) */}
          <div className="absolute -bottom-8 left-2 right-2 flex justify-between text-amber-200 font-bold text-sm lg:text-base">
            {files.map(file => (
              <span key={file} className="w-12 lg:w-16 text-center">{file}</span>
            ))}
          </div>
          
          {/* Coordinate Labels - Ranks (1-8) */}
          <div className="absolute -left-8 top-2 bottom-2 flex flex-col-reverse justify-between text-amber-200 font-bold text-sm lg:text-base">
            {ranks.map(rank => (
              <span key={rank} className="h-12 lg:h-16 flex items-center">{rank}</span>
            ))}
          </div>

          {/* Chess Board Grid */}
          <div className="grid grid-cols-8 gap-0 bg-chess-dark rounded-sm overflow-hidden shadow-3d aspect-square">
            {ranks.map((rank) =>
              files.map((file) => {
                const position = getSquarePosition(rank, file);
                const piece = getPieceAt(position);
                const isLight = (files.indexOf(file) + ranks.indexOf(rank)) % 2 === 0;
                const isSelected = selectedSquare === position;
                const isPossibleMove = possibleMoves.includes(position);
                const isLastMoveSquare = lastMove && (lastMove.from === position || lastMove.to === position);
                const isCheck = isKingInCheck(position);

                return (
                  <div key={position} className="aspect-square w-12 h-12 lg:w-16 lg:h-16">
                    <ChessSquare
                      piece={piece}
                      isLight={isLight}
                      isSelected={isSelected}
                      isPossibleMove={isPossibleMove}
                      isLastMove={!!isLastMoveSquare}
                      isCheck={isCheck}
                      position={position}
                      onClick={() => handleSquareClick(position)}
                      onDragStart={(e) => handleDragStart(e, position)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, position)}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
