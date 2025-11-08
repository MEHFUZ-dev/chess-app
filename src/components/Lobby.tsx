import React from 'react';
import { Users, Wifi, WifiOff, Loader2 } from 'lucide-react';

interface LobbyProps {
  isConnected: boolean;
  isWaiting: boolean;
  onFindGame: () => void;
}

export const Lobby: React.FC<LobbyProps> = ({ isConnected, isWaiting, onFindGame }) => {
  const handleFindGame = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Find Game clicked!', { isConnected, isWaiting });
    if (isConnected && !isWaiting) {
      console.log('Calling onFindGame...');
      onFindGame();
    } else {
      console.log('Action blocked:', { isConnected, isWaiting });
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center py-4 px-4 sm:py-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-2 sm:mb-4 drop-shadow-lg">
            Multiplayer Chess
          </h1>
          <p className="text-white text-lg sm:text-xl opacity-90">
            Play against another player in a new tab
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8">
          {/* Connection Status */}
          <div className="flex items-center justify-center gap-3 mb-6">
            {isConnected ? (
              <>
                <Wifi className="w-6 h-6 text-green-600" />
                <span className="text-green-600 font-semibold">Connected to server</span>
              </>
            ) : (
              <>
                <WifiOff className="w-6 h-6 text-red-600" />
                <span className="text-red-600 font-semibold">Connecting to server...</span>
              </>
            )}
          </div>

          {/* Waiting State */}
          {isWaiting ? (
            <div className="text-center py-12">
              <Loader2 className="w-16 h-16 text-blue-600 mx-auto mb-4 animate-spin" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Looking for opponent...
              </h2>
              <p className="text-gray-600 mb-6">
                Please wait while we find you a match
              </p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-20 h-20 text-blue-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Ready to Play?
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                {isConnected ? 'Click below to find an opponent and start playing' : 'Connecting to server...'}
              </p>
              <div className="flex justify-center">
                <div
                  onClick={handleFindGame}
                  onTouchStart={(e) => {
                    console.log('Touch started');
                    e.currentTarget.style.transform = 'scale(0.95)';
                  }}
                  onTouchEnd={(e) => {
                    console.log('Touch ended');
                    e.currentTarget.style.transform = 'scale(1)';
                    handleFindGame(e);
                  }}
                  className={`
                    px-8 py-4 rounded-xl font-bold text-xl text-center
                    min-h-[64px] min-w-[200px] flex items-center justify-center
                    transition-all duration-150 select-none
                    ${isConnected && !isWaiting
                      ? 'bg-green-500 text-white shadow-lg cursor-pointer active:bg-green-600'
                      : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                    }
                  `}
                  style={{
                    WebkitTapHighlightColor: 'transparent',
                    WebkitTouchCallout: 'none',
                    WebkitUserSelect: 'none',
                    touchAction: 'manipulation',
                    userSelect: 'none'
                  }}
                >
                  {isWaiting ? 'Finding...' : 'Find Game'}
                </div>
              </div>
            </div>
          )}

          {/* How to Play */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3 text-center">How it works:</h3>
            <div className="space-y-2 text-gray-600 text-sm">
              <div className="flex items-start gap-2">
                <span className="font-bold text-blue-600">1.</span>
                <span>Click "Find Game" to join the matchmaking queue</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-blue-600">2.</span>
                <span>Open another tab with the same URL to play as second player</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-blue-600">3.</span>
                <span>You'll be randomly assigned white or black pieces</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-blue-600">4.</span>
                <span>Play in real-time between tabs!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white opacity-75">
          <p className="text-sm">
            Tab-based multiplayer • Real-time synchronization • Local play only
          </p>
        </div>
      </div>
    </div>
  );
};
