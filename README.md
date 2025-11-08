# Chess Game

A fully functional chess web application built with React, TypeScript, and modern UI design. Features complete chess rules validation, move history, captured pieces tracking, and an intuitive drag-and-drop interface.

## Features

- ✅ **Complete Chess Rules** - Full implementation of chess rules including castling, en passant, pawn promotion
- 🎯 **Move Validation** - All moves are validated according to official chess rules
- 🎨 **Modern UI** - Beautiful, responsive design inspired by chess.com
- 🖱️ **Drag & Drop** - Intuitive piece movement with drag-and-drop support
- 📝 **Move History** - Complete game notation in algebraic notation
- ⏱️ **Timer Display** - Game timer for each player (UI ready)
- 👑 **Check/Checkmate Detection** - Visual indicators for check and game-ending conditions
- 🔄 **Undo Moves** - Take back moves to review different strategies
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Chess.js** - Chess logic and move validation
- **Lucide React** - Beautiful icon library

## Installation

1. Clone or download this repository
2. Navigate to the chess-app directory:
   ```bash
   cd chess-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to `http://localhost:3000`

## How to Play

1. **Starting a Game** - Click "New Game" to start a fresh game
2. **Moving Pieces** - Click a piece to see valid moves (highlighted), then click the destination square. Or drag and drop pieces.
3. **Special Moves** - The game automatically handles castling, en passant, and pawn promotion
4. **Undo** - Click "Undo" to take back the last move
5. **Resign** - Click "Resign" to concede the game

## Game Controls

- **New Game** - Start a new game from the initial position
- **Undo** - Take back the last move
- **Resign** - Forfeit the current game

## Visual Indicators

- **Yellow Highlight** - Selected piece and possible moves
- **Green Dots** - Valid move destinations
- **Red Border** - Capture moves
- **Red Background** - King in check
- **Yellow Bar** - Last move made

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Project Structure

```
chess-app/
├── src/
│   ├── components/        # React components
│   │   ├── ChessBoard.tsx
│   │   ├── ChessSquare.tsx
│   │   ├── ChessPiece.tsx
│   │   ├── PlayerInfo.tsx
│   │   ├── MoveHistory.tsx
│   │   ├── GameControls.tsx
│   │   └── CapturedPieces.tsx
│   ├── types/            # TypeScript type definitions
│   │   └── chess.ts
│   ├── utils/            # Utility functions
│   │   └── chessLogic.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
└── tailwind.config.js   # Tailwind config
```

## Future Enhancements

- Online multiplayer with WebSockets
- AI opponent with adjustable difficulty
- Game analysis and move suggestions
- Opening book and endgame tablebase
- Player profiles and rating system
- Tournament mode
- Puzzle mode for training

## License

MIT License - Feel free to use this project for learning or personal use.

## Credits

Built with modern web technologies and chess logic powered by chess.js library.
