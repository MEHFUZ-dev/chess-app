import { useEffect, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { Move } from '../types/chess';

interface GameStartData {
  gameId: string;
  color: 'white' | 'black';
  opponentId: string;
}

interface OpponentMoveData {
  move: Move;
  fen: string;
}

interface GameEndedData {
  result: string;
  reason: string;
}

export const useMultiplayer = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [gameId, setGameId] = useState<string | null>(null);
  const [playerColor, setPlayerColor] = useState<'white' | 'black' | null>(null);
  const [opponentId, setOpponentId] = useState<string | null>(null);
  const [opponentMove, setOpponentMove] = useState<OpponentMoveData | null>(null);
  const [gameEnded, setGameEnded] = useState<GameEndedData | null>(null);
  const [opponentDisconnected, setOpponentDisconnected] = useState(false);

  useEffect(() => {
    // Connect to local server for tab-based multiplayer
    const serverUrl = 'http://localhost:3001';
    const newSocket = io(serverUrl);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to multiplayer server');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from multiplayer server');
      setIsConnected(false);
    });

    newSocket.on('waiting', ({ position }) => {
      console.log('Waiting for opponent. Position in queue:', position);
      setIsWaiting(true);
    });

    newSocket.on('gameStart', (data: GameStartData) => {
      console.log('Game started:', data);
      setIsWaiting(false);
      setGameId(data.gameId);
      setPlayerColor(data.color);
      setOpponentId(data.opponentId);
    });

    newSocket.on('opponentMove', (data: OpponentMoveData) => {
      console.log('Opponent move received:', data);
      setOpponentMove(data);
    });

    newSocket.on('gameEnded', (data: GameEndedData) => {
      console.log('Game ended:', data);
      setGameEnded(data);
    });

    newSocket.on('opponentDisconnected', ({ color }) => {
      console.log('Opponent disconnected:', color);
      setOpponentDisconnected(true);
    });

    newSocket.on('rematchRequested', () => {
      console.log('Opponent requested rematch');
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const findGame = useCallback(() => {
    if (socket) {
      console.log('Finding game...');
      socket.emit('findGame');
    }
  }, [socket]);

  const makeMove = useCallback((move: Move, fen: string) => {
    if (socket && gameId) {
      socket.emit('makeMove', { gameId, move, fen });
    }
  }, [socket, gameId]);

  const resign = useCallback(() => {
    if (socket && gameId) {
      socket.emit('resign', { gameId });
    }
  }, [socket, gameId]);

  const endGame = useCallback((result: string, reason: string) => {
    if (socket && gameId) {
      socket.emit('gameOver', { gameId, result, reason });
    }
  }, [socket, gameId]);

  const requestRematch = useCallback(() => {
    if (socket && gameId) {
      socket.emit('requestRematch', { gameId });
    }
  }, [socket, gameId]);

  const resetGame = useCallback(() => {
    setGameId(null);
    setPlayerColor(null);
    setOpponentId(null);
    setOpponentMove(null);
    setGameEnded(null);
    setOpponentDisconnected(false);
    setIsWaiting(false);
  }, []);

  return {
    isConnected,
    isWaiting,
    gameId,
    playerColor,
    opponentId,
    opponentMove,
    gameEnded,
    opponentDisconnected,
    findGame,
    makeMove,
    resign,
    endGame,
    requestRematch,
    resetGame,
  };
};
