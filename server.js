import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Store waiting players and active games
const waitingPlayers = [];
const activeGames = new Map();

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  // Handle player looking for a game
  socket.on('findGame', () => {
    console.log('Player looking for game:', socket.id);
    
    if (waitingPlayers.length > 0) {
      // Match with waiting player
      const opponent = waitingPlayers.shift();
      const gameId = `game_${Date.now()}`;
      
      // Randomly assign colors
      const isWhite = Math.random() < 0.5;
      const whitePlayer = isWhite ? socket.id : opponent.id;
      const blackPlayer = isWhite ? opponent.id : socket.id;
      
      const game = {
        id: gameId,
        white: whitePlayer,
        black: blackPlayer,
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        moves: [],
        turn: 'w'
      };
      
      activeGames.set(gameId, game);
      
      // Join both players to game room
      socket.join(gameId);
      opponent.socket.join(gameId);
      
      // Notify both players
      socket.emit('gameStart', {
        gameId,
        color: isWhite ? 'white' : 'black',
        opponentId: opponent.id
      });
      
      opponent.socket.emit('gameStart', {
        gameId,
        color: isWhite ? 'black' : 'white',
        opponentId: socket.id
      });
      
      console.log(`Game started: ${gameId} - White: ${whitePlayer}, Black: ${blackPlayer}`);
    } else {
      // Add to waiting queue
      waitingPlayers.push({ id: socket.id, socket });
      socket.emit('waiting', { position: waitingPlayers.length });
      console.log('Player added to queue. Queue size:', waitingPlayers.length);
    }
  });

  // Handle moves
  socket.on('makeMove', ({ gameId, move, fen }) => {
    const game = activeGames.get(gameId);
    if (!game) return;
    
    // Verify it's the player's turn
    const playerColor = game.white === socket.id ? 'w' : 'b';
    if (game.turn !== playerColor) {
      socket.emit('error', { message: 'Not your turn' });
      return;
    }
    
    // Update game state
    game.fen = fen;
    game.moves.push(move);
    game.turn = game.turn === 'w' ? 'b' : 'w';
    
    // Broadcast move to opponent
    socket.to(gameId).emit('opponentMove', { move, fen });
    console.log(`Move made in ${gameId}:`, move.san);
  });

  // Handle game over
  socket.on('gameOver', ({ gameId, result, reason }) => {
    const game = activeGames.get(gameId);
    if (!game) return;
    
    io.to(gameId).emit('gameEnded', { result, reason });
    activeGames.delete(gameId);
    console.log(`Game ended: ${gameId} - ${result} (${reason})`);
  });

  // Handle resign
  socket.on('resign', ({ gameId }) => {
    const game = activeGames.get(gameId);
    if (!game) return;
    
    const resigningColor = game.white === socket.id ? 'white' : 'black';
    const winner = resigningColor === 'white' ? 'black' : 'white';
    
    io.to(gameId).emit('gameEnded', {
      result: winner,
      reason: `${resigningColor} resigned`
    });
    
    activeGames.delete(gameId);
    console.log(`${resigningColor} resigned in ${gameId}`);
  });

  // Handle rematch request
  socket.on('requestRematch', ({ gameId }) => {
    socket.to(gameId).emit('rematchRequested');
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('Player disconnected:', socket.id);
    
    // Remove from waiting queue
    const waitingIndex = waitingPlayers.findIndex(p => p.id === socket.id);
    if (waitingIndex !== -1) {
      waitingPlayers.splice(waitingIndex, 1);
      console.log('Removed from queue. Queue size:', waitingPlayers.length);
    }
    
    // Handle active game disconnect
    for (const [gameId, game] of activeGames.entries()) {
      if (game.white === socket.id || game.black === socket.id) {
        const disconnectedColor = game.white === socket.id ? 'white' : 'black';
        socket.to(gameId).emit('opponentDisconnected', { color: disconnectedColor });
        activeGames.delete(gameId);
        console.log(`Game ${gameId} ended due to disconnect`);
      }
    }
  });
});

const PORT = 3001;
httpServer.listen(PORT, 'localhost', () => {
  console.log(`🎮 Chess multiplayer server running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket server ready for local connections`);
  console.log(`🖥️ Open multiple tabs to test multiplayer`);
});
