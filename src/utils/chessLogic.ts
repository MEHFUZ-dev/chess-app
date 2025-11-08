import { Chess } from 'chess.js';
import { Piece, PieceColor, Move } from '../types/chess';

export class ChessGame {
  private game: Chess;

  constructor() {
    this.game = new Chess();
  }

  getBoard(): (Piece | null)[][] {
    const board: (Piece | null)[][] = [];
    const chessBoard = this.game.board();
    
    for (let i = 0; i < 8; i++) {
      board[i] = [];
      for (let j = 0; j < 8; j++) {
        const square = chessBoard[i][j];
        if (square) {
          board[i][j] = {
            type: square.type,
            color: square.color,
          };
        } else {
          board[i][j] = null;
        }
      }
    }
    return board;
  }

  getPossibleMoves(square: string): string[] {
    const moves = this.game.moves({ square: square as any, verbose: true }) as any[];
    return moves.map(move => move.to);
  }

  makeMove(from: string, to: string, promotion?: string): Move | null {
    try {
      const move = this.game.move({
        from,
        to,
        promotion: promotion as any,
      });

      if (move) {
        return {
          from: move.from,
          to: move.to,
          piece: move.piece,
          captured: move.captured,
          promotion: move.promotion,
          san: move.san,
          timestamp: Date.now(),
        };
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  isGameOver(): boolean {
    return this.game.isGameOver();
  }

  isCheck(): boolean {
    return this.game.isCheck();
  }

  isCheckmate(): boolean {
    return this.game.isCheckmate();
  }

  isStalemate(): boolean {
    return this.game.isStalemate();
  }

  isDraw(): boolean {
    return this.game.isDraw();
  }

  getTurn(): PieceColor {
    return this.game.turn();
  }

  getHistory(): string[] {
    return this.game.history();
  }

  undo(): boolean {
    const move = this.game.undo();
    return move !== null;
  }

  reset(): void {
    this.game.reset();
  }

  getFen(): string {
    return this.game.fen();
  }

  loadFen(fen: string): boolean {
    try {
      this.game.load(fen);
      return true;
    } catch (e) {
      return false;
    }
  }
}
