import React from 'react';
import { Move } from '../types/chess';
import { ScrollText } from 'lucide-react';

interface MoveHistoryProps {
  moves: Move[];
}

export const MoveHistory: React.FC<MoveHistoryProps> = ({ moves }) => {
  const movePairs: [Move | null, Move | null][] = [];
  
  for (let i = 0; i < moves.length; i += 2) {
    movePairs.push([moves[i], moves[i + 1] || null]);
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b">
        <ScrollText className="w-5 h-5 text-gray-700" />
        <h3 className="text-lg font-bold text-gray-800">Move History</h3>
      </div>
      
      <div className="overflow-y-auto max-h-96 space-y-1">
        {movePairs.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-4">No moves yet</p>
        ) : (
          movePairs.map((pair, index) => (
            <div key={index} className="flex items-center gap-2 text-sm hover:bg-gray-100 p-2 rounded">
              <span className="text-gray-600 font-semibold w-8">{index + 1}.</span>
              <span className="font-mono bg-gray-100 px-2 py-1 rounded flex-1">
                {pair[0]?.san || ''}
              </span>
              {pair[1] && (
                <span className="font-mono bg-gray-100 px-2 py-1 rounded flex-1">
                  {pair[1].san}
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
