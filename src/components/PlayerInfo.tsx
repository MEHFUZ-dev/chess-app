import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { CapturedPieces } from './CapturedPieces';
import { Piece } from '../types/chess';

interface PlayerInfoProps {
  playerName: string;
  isActive: boolean;
  capturedPieces: Piece[];
  color: 'white' | 'black';
  timeInSeconds?: number;
  isTimerActive?: boolean;
}

export const PlayerInfo: React.FC<PlayerInfoProps> = ({
  playerName,
  isActive,
  capturedPieces,
  color,
  timeInSeconds = 600,
  isTimerActive = false,
}) => {
  const [time, setTime] = useState(timeInSeconds);

  useEffect(() => {
    setTime(timeInSeconds);
  }, [timeInSeconds]);

  useEffect(() => {
    if (isActive && isTimerActive && time > 0) {
      const interval = setInterval(() => {
        setTime((prev) => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isActive, isTimerActive, time]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`
        bg-white rounded-lg shadow-lg p-4 transition-all
        ${isActive ? 'ring-4 ring-green-500 ring-opacity-50' : ''}
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${
              color === 'white' ? 'bg-gray-200 text-gray-800' : 'bg-gray-800 text-white'
            }`}
          >
            {playerName[0].toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-800">{playerName}</h3>
            <p className="text-xs text-gray-500 capitalize">{color}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
          <Clock className="w-4 h-4 text-gray-600" />
          <span className={`font-mono font-bold ${time < 60 ? 'text-red-600' : 'text-gray-800'}`}>
            {formatTime(time)}
          </span>
        </div>
      </div>
      
      <CapturedPieces pieces={capturedPieces} color={color} />
    </div>
  );
};
