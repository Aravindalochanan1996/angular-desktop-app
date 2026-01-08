import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'tic-tac-toe',
  standalone: true,
  imports: [NgFor],
  template: `
    <section class="ttt">
      <h2>Tic‑Tac‑Toe (You: X — Computer: O)</h2>
      <div class="board">
        <button *ngFor="let cell of board; let i = index" (click)="humanMove(i)" [disabled]="!!cell || gameOver" class="cell">
          {{ cell || '' }}
        </button>
      </div>
      <div class="info">
        <div class="status">{{ status }}</div>
        <button (click)="reset()" class="restart">Restart</button>
      </div>
    </section>
  `,
  styles: [
    `
      .ttt { text-align: center; font-family: Inter, system-ui, Arial; }
      .board { display: grid; grid-template-columns: repeat(3, 4.2rem); gap: 8px; justify-content: center; margin: 1rem auto; }
      .cell { width: 4.2rem; height: 4.2rem; font-size: 1.6rem; font-weight: 600; border-radius: 8px; border: 1px solid #ccc; background: #fff; cursor: pointer; }
      .cell:disabled { cursor: default; background: #f3f3f3; }
      .info { display: flex; gap: 1rem; justify-content: center; align-items: center; }
      .status { font-weight: 600; }
      .restart { padding: 0.4rem 0.75rem; border-radius: 6px; border: none; background: #2563eb; color: white; cursor: pointer; }
    `
  ]
})
export class TicTacToeComponent {
  board: (string | null)[] = Array(9).fill(null);
  status = 'Your turn';
  gameOver = false;

  humanMove(index: number) {
    if (this.gameOver || this.board[index]) return;
    this.board[index] = 'X';
    if (this.checkWin('X')) { this.status = 'You win!'; this.gameOver = true; return; }
    if (this.isDraw()) { this.status = 'Draw'; this.gameOver = true; return; }
    this.status = 'Computer thinking...';
    setTimeout(() => this.computerMove(), 250);
  }

  computerMove() {
    const move = this.findBestMove();
    if (move != null) this.board[move] = 'O';
    if (this.checkWin('O')) { this.status = 'Computer wins'; this.gameOver = true; return; }
    if (this.isDraw()) { this.status = 'Draw'; this.gameOver = true; return; }
    this.status = 'Your turn';
  }

  findBestMove(): number | null {
    const lines = this.winningLines();
    // 1) Win if possible
    for (const i of this.emptyCells()) {
      const copy = [...this.board]; copy[i] = 'O';
      if (this.checkWinOnBoard('O', copy)) return i;
    }
    // 2) Block opponent
    for (const i of this.emptyCells()) {
      const copy = [...this.board]; copy[i] = 'X';
      if (this.checkWinOnBoard('X', copy)) return i;
    }
    // 3) Center
    if (!this.board[4]) return 4;
    // 4) Corners
    const corners = [0,2,6,8].filter(i => !this.board[i]);
    if (corners.length) return corners[Math.floor(Math.random()*corners.length)];
    // 5) Any
    const empties = this.emptyCells();
    return empties.length ? empties[Math.floor(Math.random()*empties.length)] : null;
  }

  emptyCells() { return this.board.map((v,i) => v ? -1 : i).filter(i => i >= 0); }

  winningLines() { return [ [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6] ]; }

  checkWin(player: string) { return this.checkWinOnBoard(player, this.board); }

  checkWinOnBoard(player: string, b: (string|null)[]) {
    return this.winningLines().some(line => line.every(i => b[i] === player));
  }

  isDraw() { return this.board.every(c => c) && !this.checkWin('X') && !this.checkWin('O'); }

  reset() { this.board = Array(9).fill(null); this.status = 'Your turn'; this.gameOver = false; }
}
