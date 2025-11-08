# Multiplayer Chess - Setup Guide

## 🎮 Real-Time Multiplayer Chess

This chess application now supports **real-time multiplayer** where players can compete against each other online!

## How It Works

1. **Matchmaking System**: Players join a queue and are automatically paired with opponents
2. **Real-Time Sync**: All moves are synchronized instantly using WebSockets
3. **Color Assignment**: Players are randomly assigned white or black pieces
4. **Turn-Based**: Only the player whose turn it is can make moves

## Running the Multiplayer Version

### Step 1: Start the Multiplayer Server

Open a terminal and run:

```bash
npm run server
```

You should see:
```
🎮 Chess multiplayer server running on port 3001
📡 WebSocket server ready for connections
```

**Keep this terminal running!**

### Step 2: Start the Frontend

Open a **second terminal** and run:

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Step 3: Test Multiplayer

1. Open `http://localhost:3000` in your browser
2. Click "Find Game" button
3. You'll see "Looking for opponent..."
4. Open a **new tab** or **new browser window**
5. Go to `http://localhost:3000` again
6. Click "Find Game" in the second tab
7. **Both tabs will be matched automatically!**
8. One player gets white pieces, the other gets black
9. Play in real-time!

## Features

✅ **Automatic Matchmaking** - First two players in queue are paired
✅ **Real-Time Moves** - See opponent's moves instantly
✅ **Turn Validation** - Can only move on your turn
✅ **Disconnect Handling** - Game ends if opponent disconnects
✅ **Check/Checkmate Detection** - Full chess rules enforced
✅ **Move History** - Complete game notation
✅ **Captured Pieces** - Track material advantage

## Testing with Multiple Tabs

To test the multiplayer functionality:

1. **Tab 1**: Open `http://localhost:3000` → Click "Find Game" → Wait
2. **Tab 2**: Open `http://localhost:3000` → Click "Find Game" → **MATCHED!**
3. **Tab 3**: Open `http://localhost:3000` → Click "Find Game" → Wait
4. **Tab 4**: Open `http://localhost:3000` → Click "Find Game" → **MATCHED!**

Each pair of tabs will play against each other!

## Architecture

```
┌─────────────────┐
│   Browser Tab 1 │ ←─┐
│  (White Player) │   │
└─────────────────┘   │
                      │
                      ├─→ WebSocket ←─→ ┌──────────────────┐
                      │                  │  Server (3001)   │
┌─────────────────┐   │                  │  - Matchmaking   │
│   Browser Tab 2 │ ←─┘                  │  - Game State    │
│  (Black Player) │                      │  - Move Sync     │
└─────────────────┘                      └──────────────────┘
```

## Port Configuration

- **Frontend (Vite)**: `http://localhost:3000`
- **Backend (Socket.IO)**: `http://localhost:3001`

## Troubleshooting

### Server won't start
- Make sure port 3001 is not in use
- Check that all dependencies are installed: `npm install`

### Players not matching
- Ensure the server is running (`npm run server`)
- Check browser console for connection errors
- Verify both tabs are connected (green "Connected to server" indicator)

### Moves not syncing
- Check that both players are in the same game
- Look at server logs for errors
- Refresh both tabs and try again

## Game Flow

1. **Lobby**: Player clicks "Find Game"
2. **Waiting**: Added to matchmaking queue
3. **Matched**: Paired with another player
4. **Playing**: Real-time chess game
5. **Game Over**: Winner declared, option to find new game

## Commands

```bash
# Start multiplayer server
npm run server

# Start frontend (in separate terminal)
npm run dev

# Build for production
npm run build
```

## Future Enhancements

- [ ] Player usernames and profiles
- [ ] ELO rating system
- [ ] Game history and replays
- [ ] Chat between players
- [ ] Spectator mode
- [ ] Tournament brackets
- [ ] Time controls (blitz, rapid, classical)
- [ ] Friend invites and private games

Enjoy playing chess with real opponents! ♟️
