import { useState, useEffect, useRef } from 'react';
import { ChessBoard } from './components/ChessBoard';
import { PlayerInfo } from './components/PlayerInfo';
import { MoveHistory } from './components/MoveHistory';
import { GameControls } from './components/GameControls';
import { Lobby } from './components/Lobby';
import { ChessGame } from './utils/chessLogic';
import { Move, Piece } from './types/chess';
import { Trophy, AlertCircle, Wifi } from 'lucide-react';
import { useMultiplayer } from './hooks/useMultiplayer';
import './styles/chess-enhancements.css';

function AppMultiplayer() {
  const gameRef = useRef<ChessGame>(new ChessGame());
  const [, forceUpdate] = useState({});
  const [boardKey, setBoardKey] = useState(0);
  const [lastMoveHighlight, setLastMoveHighlight] = useState<{ from: string; to: string } | null>(null);
  const [moves, setMoves] = useState<Move[]>([]);
  const [capturedPieces, setCapturedPieces] = useState<{ white: Piece[]; black: Piece[] }>({
    white: [],
    black: [],
  });
  const [gameStatus, setGameStatus] = useState<string>('');
  const [showGameOver, setShowGameOver] = useState(false);

  const {
    isConnected,
    isWaiting,
    gameId,
    playerColor,
    opponentMove,
    gameEnded,
    opponentDisconnected,
    findGame,
    makeMove: sendMove,
    resign: sendResign,
    endGame,
    resetGame,
  } = useMultiplayer();

  // Handle opponent's move
  useEffect(() => {
    if (opponentMove) {
      const { move, fen } = opponentMove;
      gameRef.current.loadFen(fen);
      setMoves(prev => [...prev, move]);
      
      // Highlight opponent's last move
      setLastMoveHighlight({ from: move.from, to: move.to });
      
      // Update captured pieces
      if (move.captured) {
        const capturedPiece: Piece = {
          type: move.captured as any,
          color: playerColor === 'white' ? 'b' : 'w',
        };
        
        setCapturedPieces((prev) => ({
          ...prev,
          [capturedPiece.color === 'w' ? 'white' : 'black']: [
            ...prev[capturedPiece.color === 'w' ? 'white' : 'black'],
            capturedPiece,
          ],
        }));
      }
      
      // Force board to re-render with new position
      setBoardKey(prev => prev + 1);
      forceUpdate({});
      checkGameStatus();
    }
  }, [opponentMove]);

  // Handle game ended
  useEffect(() => {
    if (gameEnded) {
      setGameStatus(gameEnded.reason);
      setShowGameOver(true);
    }
  }, [gameEnded]);

  // Handle opponent disconnect
  useEffect(() => {
    if (opponentDisconnected) {
      setGameStatus('Opponent disconnected. You win!');
      setShowGameOver(true);
    }
  }, [opponentDisconnected]);

  const handleMove = (move: Move) => {
    setMoves([...moves, move]);
    
    // Highlight my last move
    setLastMoveHighlight({ from: move.from, to: move.to });
    
    // Send move to server
    const fen = gameRef.current.getFen();
    sendMove(move, fen);
    
    // Update captured pieces
    if (move.captured) {
      const capturedPiece: Piece = {
        type: move.captured as any,
        color: playerColor === 'white' ? 'b' : 'w',
      };
      
      setCapturedPieces((prev) => ({
        ...prev,
        [capturedPiece.color === 'w' ? 'white' : 'black']: [
          ...prev[capturedPiece.color === 'w' ? 'white' : 'black'],
          capturedPiece,
        ],
      }));
    }
    
    checkGameStatus();
  };

  const checkGameStatus = () => {
    const game = gameRef.current;
    
    if (game.isCheckmate()) {
      const winner = game.getTurn() === 'w' ? 'Black' : 'White';
      const result = winner.toLowerCase();
      setGameStatus(`Checkmate! ${winner} wins!`);
      setShowGameOver(true);
      endGame(result, `Checkmate! ${winner} wins!`);
    } else if (game.isStalemate()) {
      setGameStatus('Stalemate! Game is a draw.');
      setShowGameOver(true);
      endGame('draw', 'Stalemate');
    } else if (game.isDraw()) {
      setGameStatus('Draw by insufficient material or repetition.');
      setShowGameOver(true);
      endGame('draw', 'Draw by insufficient material');
    } else if (game.isCheck()) {
      setGameStatus('Check!');
    } else {
      setGameStatus('');
    }
  };

  const handleNewGame = () => {
    gameRef.current.reset();
    setMoves([]);
    setCapturedPieces({ white: [], black: [] });
    setGameStatus('');
    setShowGameOver(false);
    resetGame();
    forceUpdate({});
  };

  const handleResign = () => {
    const winner = playerColor === 'white' ? 'Black' : 'White';
    setGameStatus(`You resigned. ${winner} wins!`);
    setShowGameOver(true);
    sendResign();
  };

  const handleUndo = () => {
    // Undo not available in multiplayer
    alert('Undo is not available in multiplayer mode');
  };

  // Show lobby if not in a game
  if (!gameId) {
    return <Lobby isConnected={isConnected} isWaiting={isWaiting} onFindGame={findGame} />;
  }

  const currentTurn = gameRef.current.getTurn();
  const isMyTurn = (currentTurn === 'w' && playerColor === 'white') || 
                   (currentTurn === 'b' && playerColor === 'black');

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Multiplayer Chess
          </h1>
          <div className="flex items-center justify-center gap-4 text-white text-lg opacity-90">
            <div className="flex items-center gap-2">
              <Wifi className="w-5 h-5 text-green-400" />
              <span>Online</span>
            </div>
            <span>•</span>
            <span>You are playing as <strong className="capitalize">{playerColor}</strong></span>
            <span>•</span>
            <span className={isMyTurn ? 'text-green-400 font-bold' : ''}>
              {isMyTurn ? 'Your Turn' : "Opponent's Turn"}
            </span>
          </div>
        </div>

        {/* Game Over Modal */}
        {showGameOver && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md mx-4 shadow-2xl">
              <div className="text-center">
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Game Over</h2>
                <p className="text-xl text-gray-600 mb-6">{gameStatus}</p>
                <button
                  onClick={handleNewGame}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Find New Game
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status Bar */}
        {gameStatus && !showGameOver && (
          <div className="mb-6 bg-yellow-400 text-yellow-900 px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-bold shadow-lg">
            <AlertCircle className="w-5 h-5" />
            {gameStatus}
          </div>
        )}

        {/* Main Game Layout */}
        <div className="flex flex-col xl:flex-row gap-6 max-w-7xl mx-auto">
          {/* Left Sidebar - Player Info & Controls */}
          <div className="xl:w-80 space-y-6 order-2 xl:order-1">
            <PlayerInfo
              playerName={playerColor === 'black' ? 'You' : 'Opponent'}
              isActive={currentTurn === 'b'}
              capturedPieces={capturedPieces.black}
              color="black"
              timeInSeconds={600}
              isTimerActive={false}
            />
            
            <div className="hidden xl:block">
              <MoveHistory moves={moves} />
            </div>
          </div>

          {/* Center - Chess Board (Larger) */}
          <div className="flex-1 flex flex-col items-center gap-6 order-1 xl:order-2">
            <div className="w-full max-w-[700px] xl:max-w-[800px]">
              <ChessBoard
                game={gameRef.current}
                onMove={handleMove}
                onGameStateChange={checkGameStatus}
                boardKey={boardKey}
                externalLastMove={lastMoveHighlight}
                playerColor={playerColor}
                isMyTurn={isMyTurn}
              />
            </div>
            
            <div className="xl:hidden">
              <GameControls
                onNewGame={handleNewGame}
                onResign={handleResign}
                onUndo={handleUndo}
                canUndo={false}
              />
            </div>
          </div>

          {/* Right Sidebar - Player Info */}
          <div className="xl:w-80 space-y-6 order-3">
            <PlayerInfo
              playerName={playerColor === 'white' ? 'You' : 'Opponent'}
              isActive={currentTurn === 'w'}
              capturedPieces={capturedPieces.white}
              color="white"
              timeInSeconds={600}
              isTimerActive={false}
            />
            
            <div className="hidden xl:block">
              <GameControls
                onNewGame={handleNewGame}
                onResign={handleResign}
                onUndo={handleUndo}
                canUndo={false}
              />
            </div>
            
            <div className="xl:hidden">
              <MoveHistory moves={moves} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-white opacity-75">
          <p className="text-sm">
            Tab-based multiplayer • Game ID: {gameId} • Local play only
          </p>
        </div>
      </div>
    </div>
  );
}

export default AppMultiplayer;
