import React from 'react';
import { RotateCcw, Flag, Users } from 'lucide-react';

interface GameControlsProps {
  onNewGame: () => void;
  onResign: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onNewGame,
  onResign,
  onUndo,
  canUndo,
}) => {
  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={onNewGame}
        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors shadow-md"
      >
        <Users className="w-4 h-4" />
        New Game
      </button>
      
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors shadow-md ${
          canUndo
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        <RotateCcw className="w-4 h-4" />
        Undo
      </button>
      
      <button
        onClick={onResign}
        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors shadow-md"
      >
        <Flag className="w-4 h-4" />
        Resign
      </button>
    </div>
  );
};
