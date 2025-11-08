import { useState, useEffect, useRef } from 'react';
import { ChessBoard } from './components/ChessBoard';
import { PlayerInfo } from './components/PlayerInfo';
import { MoveHistory } from './components/MoveHistory';
import { GameControls } from './components/GameControls';
import { ChessGame } from './utils/chessLogic';
import { Move, Piece } from './types/chess';
import { Trophy, AlertCircle } from 'lucide-react';
import './styles/chess-enhancements.css';

function App() {
  const gameRef = useRef<ChessGame>(new ChessGame());
  const [, forceUpdate] = useState({});
  const [moves, setMoves] = useState<Move[]>([]);
  const [capturedPieces, setCapturedPieces] = useState<{ white: Piece[]; black: Piece[] }>({
    white: [],
    black: [],
  });
  const [gameStatus, setGameStatus] = useState<string>('');
  const [showGameOver, setShowGameOver] = useState(false);

  useEffect(() => {
    checkGameStatus();
  }, [moves]);

  const handleMove = (move: Move) => {
    setMoves([...moves, move]);
    
    // Update captured pieces
    if (move.captured) {
      const capturedPiece: Piece = {
        type: move.captured as any,
        color: gameRef.current.getTurn() === 'w' ? 'b' : 'w',
      };
      
      setCapturedPieces((prev) => ({
        ...prev,
        [capturedPiece.color === 'w' ? 'white' : 'black']: [
          ...prev[capturedPiece.color === 'w' ? 'white' : 'black'],
          capturedPiece,
        ],
      }));
    }
  };

  const checkGameStatus = () => {
    const game = gameRef.current;
    
    if (game.isCheckmate()) {
      const winner = game.getTurn() === 'w' ? 'Black' : 'White';
      setGameStatus(`Checkmate! ${winner} wins!`);
      setShowGameOver(true);
    } else if (game.isStalemate()) {
      setGameStatus('Stalemate! Game is a draw.');
      setShowGameOver(true);
    } else if (game.isDraw()) {
      setGameStatus('Draw by insufficient material or repetition.');
      setShowGameOver(true);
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
    forceUpdate({});
  };

  const handleResign = () => {
    const loser = gameRef.current.getTurn() === 'w' ? 'White' : 'Black';
    const winner = loser === 'White' ? 'Black' : 'White';
    setGameStatus(`${loser} resigned. ${winner} wins!`);
    setShowGameOver(true);
  };

  const handleUndo = () => {
    if (gameRef.current.undo()) {
      const newMoves = [...moves];
      const lastMove = newMoves.pop();
      
      // Remove captured piece if there was one
      if (lastMove?.captured) {
        const capturedColor = gameRef.current.getTurn() === 'w' ? 'black' : 'white';
        setCapturedPieces((prev) => ({
          ...prev,
          [capturedColor]: prev[capturedColor].slice(0, -1),
        }));
      }
      
      setMoves(newMoves);
      setGameStatus('');
      setShowGameOver(false);
      forceUpdate({});
    }
  };

  const currentTurn = gameRef.current.getTurn();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Chess Game
          </h1>
          <p className="text-white text-lg opacity-90">
            Play chess online with full move validation
          </p>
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
                  Play Again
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Player Info & Controls */}
          <div className="lg:col-span-1 space-y-6">
            <PlayerInfo
              playerName="Black Player"
              isActive={currentTurn === 'b'}
              capturedPieces={capturedPieces.black}
              color="black"
              timeInSeconds={600}
              isTimerActive={false}
            />
            
            <div className="hidden lg:block">
              <MoveHistory moves={moves} />
            </div>
          </div>

          {/* Center Column - Chess Board */}
          <div className="lg:col-span-1 flex flex-col items-center gap-6">
            <div className="w-full max-w-[600px]">
              <ChessBoard
                game={gameRef.current}
                onMove={handleMove}
                onGameStateChange={checkGameStatus}
              />
            </div>
            
            <GameControls
              onNewGame={handleNewGame}
              onResign={handleResign}
              onUndo={handleUndo}
              canUndo={moves.length > 0}
            />
          </div>

          {/* Right Column - Player Info & Move History (Mobile) */}
          <div className="lg:col-span-1 space-y-6">
            <PlayerInfo
              playerName="White Player"
              isActive={currentTurn === 'w'}
              capturedPieces={capturedPieces.white}
              color="white"
              timeInSeconds={600}
              isTimerActive={false}
            />
            
            <div className="lg:hidden">
              <MoveHistory moves={moves} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-white opacity-75">
          <p className="text-sm">
            Built with React, TypeScript, and Chess.js • Drag pieces or click to move
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
